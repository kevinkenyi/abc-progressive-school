const express = require('express');
const router = express.Router();
const { authenticateToken, requireRole } = require('../middleware/auth');
const { query } = require('../config/database');

// Get grades for a student
router.get('/student/:studentId',
  authenticateToken,
  requireRole('Administrator', 'Teacher', 'Support'),
  async (req, res) => {
    try {
      const { studentId } = req.params;
      const { academicYear, term } = req.query;
      
      let sql = `
        SELECT 
          mc.name as courseName,
          mcc.name as columnName,
          mce.attainmentValue,
          mce.attainmentDescriptor,
          mce.comment,
          mce.dateModified
        FROM gibbonMarkbookEntry mce
        JOIN gibbonMarkbookColumn mcc ON mce.gibbonMarkbookColumnID = mcc.gibbonMarkbookColumnID
        JOIN gibbonCourseClass gcc ON mcc.gibbonCourseClassID = gcc.gibbonCourseClassID
        JOIN gibbonCourse mc ON gcc.gibbonCourseID = mc.gibbonCourseID
        WHERE mce.gibbonPersonIDStudent = ?
      `;
      
      const params = [studentId];
      
      if (academicYear) {
        sql += ` AND mc.gibbonSchoolYearID = ?`;
        params.push(academicYear);
      }
      
      sql += ` ORDER BY mc.name, mcc.date DESC`;
      
      const grades = await query(sql, params);
      
      res.json({ success: true, grades });
      
    } catch (error) {
      console.error('Get grades error:', error);
      res.status(500).json({ error: 'Failed to fetch grades' });
    }
  }
);

// Get grades for a class
router.get('/class/:classId',
  authenticateToken,
  requireRole('Administrator', 'Teacher'),
  async (req, res) => {
    try {
      const { classId } = req.params;
      
      const grades = await query(`
        SELECT 
          s.gibbonPersonID,
          s.surname,
          s.firstName,
          mcc.name as columnName,
          mce.attainmentValue,
          mce.attainmentDescriptor
        FROM gibbonCourseClassPerson ccp
        JOIN gibbonPerson s ON ccp.gibbonPersonID = s.gibbonPersonID
        LEFT JOIN gibbonMarkbookEntry mce ON s.gibbonPersonID = mce.gibbonPersonIDStudent
        LEFT JOIN gibbonMarkbookColumn mcc ON mce.gibbonMarkbookColumnID = mcc.gibbonMarkbookColumnID
          AND mcc.gibbonCourseClassID = ?
        WHERE ccp.gibbonCourseClassID = ?
          AND ccp.role = 'Student'
          AND s.status = 'Full'
        ORDER BY s.surname, s.firstName, mcc.date
      `, [classId, classId]);
      
      res.json({ success: true, grades });
      
    } catch (error) {
      console.error('Get class grades error:', error);
      res.status(500).json({ error: 'Failed to fetch class grades' });
    }
  }
);

module.exports = router;
