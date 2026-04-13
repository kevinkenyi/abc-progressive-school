const express = require('express');
const router = express.Router();
const { authenticateToken, requireRole } = require('../middleware/auth');
const { query } = require('../config/database');

// Get attendance for a form group on a specific date
router.get('/form-group/:formGroupId',
  authenticateToken,
  requireRole('Administrator', 'Teacher'),
  async (req, res) => {
    try {
      const { formGroupId } = req.params;
      const { date } = req.query;
      
      const attendanceDate = date || new Date().toISOString().split('T')[0];
      
      const attendance = await query(`
        SELECT 
          s.gibbonPersonID,
          s.surname,
          s.firstName,
          s.preferredName,
          al.type,
          al.reason,
          al.comment,
          al.timestampTaken
        FROM gibbonPerson s
        JOIN gibbonStudentEnrolment se ON s.gibbonPersonID = se.gibbonPersonID
        LEFT JOIN gibbonAttendanceLogPerson al ON s.gibbonPersonID = al.gibbonPersonID 
          AND al.date = ?
        WHERE se.gibbonFormGroupID = ?
          AND s.status = 'Full'
        ORDER BY s.surname, s.firstName
      `, [attendanceDate, formGroupId]);
      
      res.json({ success: true, date: attendanceDate, attendance });
      
    } catch (error) {
      console.error('Get attendance error:', error);
      res.status(500).json({ error: 'Failed to fetch attendance' });
    }
  }
);

// Mark attendance
router.post('/mark',
  authenticateToken,
  requireRole('Administrator', 'Teacher'),
  async (req, res) => {
    try {
      const { studentId, date, type, reason, comment } = req.body;
      
      if (!studentId || !date || !type) {
        return res.status(400).json({ error: 'Missing required fields' });
      }
      
      // Check if attendance already exists
      const existing = await query(`
        SELECT gibbonAttendanceLogPersonID 
        FROM gibbonAttendanceLogPerson 
        WHERE gibbonPersonID = ? AND date = ?
      `, [studentId, date]);
      
      if (existing.length > 0) {
        // Update existing
        await query(`
          UPDATE gibbonAttendanceLogPerson 
          SET type = ?, reason = ?, comment = ?, timestampTaken = NOW()
          WHERE gibbonPersonID = ? AND date = ?
        `, [type, reason || '', comment || '', studentId, date]);
      } else {
        // Insert new
        await query(`
          INSERT INTO gibbonAttendanceLogPerson 
          (gibbonPersonID, date, type, reason, comment, timestampTaken, gibbonPersonIDTaker)
          VALUES (?, ?, ?, ?, ?, NOW(), ?)
        `, [studentId, date, type, reason || '', comment || '', req.user.userId]);
      }
      
      res.json({ success: true, message: 'Attendance marked successfully' });
      
    } catch (error) {
      console.error('Mark attendance error:', error);
      res.status(500).json({ error: 'Failed to mark attendance' });
    }
  }
);

// Get attendance summary for a student
router.get('/student/:studentId/summary',
  authenticateToken,
  requireRole('Administrator', 'Teacher', 'Support'),
  async (req, res) => {
    try {
      const { studentId } = req.params;
      const { startDate, endDate } = req.query;
      
      let sql = `
        SELECT 
          date,
          type,
          reason,
          comment
        FROM gibbonAttendanceLogPerson
        WHERE gibbonPersonID = ?
      `;
      
      const params = [studentId];
      
      if (startDate) {
        sql += ` AND date >= ?`;
        params.push(startDate);
      }
      
      if (endDate) {
        sql += ` AND date <= ?`;
        params.push(endDate);
      }
      
      sql += ` ORDER BY date DESC`;
      
      const records = await query(sql, params);
      
      // Calculate summary
      const summary = {
        total: records.length,
        present: records.filter(r => r.type === 'Present').length,
        absent: records.filter(r => r.type === 'Absent').length,
        late: records.filter(r => r.type === 'Late').length,
        records
      };
      
      res.json({ success: true, summary });
      
    } catch (error) {
      console.error('Get attendance summary error:', error);
      res.status(500).json({ error: 'Failed to fetch attendance summary' });
    }
  }
);

module.exports = router;
