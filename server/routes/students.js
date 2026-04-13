const express = require('express');
const router = express.Router();
const { authenticateToken, requireRole } = require('../middleware/auth');
const { query } = require('../config/database');

// Get all students (Admin, Teacher)
router.get('/', 
  authenticateToken,
  requireRole('Administrator', 'Teacher', 'Support'),
  async (req, res) => {
    try {
      const { yearGroup, formGroup, search } = req.query;
      
      let sql = `
        SELECT 
          s.gibbonPersonID,
          s.surname,
          s.firstName,
          s.preferredName,
          s.dob,
          s.gender,
          yg.name as yearGroup,
          fg.name as formGroup
        FROM gibbonPerson s
        LEFT JOIN gibbonStudentEnrolment se ON s.gibbonPersonID = se.gibbonPersonID
        LEFT JOIN gibbonYearGroup yg ON se.gibbonYearGroupID = yg.gibbonYearGroupID
        LEFT JOIN gibbonFormGroup fg ON se.gibbonFormGroupID = fg.gibbonFormGroupID
        WHERE s.status = 'Full' AND s.gibbonRoleIDPrimary = 3
      `;
      
      const params = [];
      
      if (yearGroup) {
        sql += ` AND yg.name = ?`;
        params.push(yearGroup);
      }
      
      if (formGroup) {
        sql += ` AND fg.name = ?`;
        params.push(formGroup);
      }
      
      if (search) {
        sql += ` AND (s.surname LIKE ? OR s.firstName LIKE ? OR s.preferredName LIKE ?)`;
        const searchTerm = `%${search}%`;
        params.push(searchTerm, searchTerm, searchTerm);
      }
      
      sql += ` ORDER BY yg.sequenceNumber, fg.name, s.surname, s.firstName`;
      
      const students = await query(sql, params);
      
      res.json({ success: true, students });
      
    } catch (error) {
      console.error('Get students error:', error);
      res.status(500).json({ error: 'Failed to fetch students' });
    }
  }
);

// Get student by ID
router.get('/:id',
  authenticateToken,
  requireRole('Administrator', 'Teacher', 'Support'),
  async (req, res) => {
    try {
      const { id } = req.params;
      
      const students = await query(`
        SELECT 
          s.*,
          yg.name as yearGroup,
          fg.name as formGroup,
          fg.gibbonFormGroupID
        FROM gibbonPerson s
        LEFT JOIN gibbonStudentEnrolment se ON s.gibbonPersonID = se.gibbonPersonID
        LEFT JOIN gibbonYearGroup yg ON se.gibbonYearGroupID = yg.gibbonYearGroupID
        LEFT JOIN gibbonFormGroup fg ON se.gibbonFormGroupID = fg.gibbonFormGroupID
        WHERE s.gibbonPersonID = ?
      `, [id]);
      
      if (students.length === 0) {
        return res.status(404).json({ error: 'Student not found' });
      }
      
      // Get parent/guardian info
      const parents = await query(`
        SELECT 
          p.gibbonPersonID,
          p.surname,
          p.firstName,
          p.email,
          p.phone1,
          p.phone2,
          fr.relationship
        FROM gibbonFamilyChild fc
        JOIN gibbonFamilyAdult fa ON fc.gibbonFamilyID = fa.gibbonFamilyID
        JOIN gibbonPerson p ON fa.gibbonPersonID = p.gibbonPersonID
        LEFT JOIN gibbonFamilyRelationship fr ON fr.gibbonPersonID1 = p.gibbonPersonID 
          AND fr.gibbonPersonID2 = fc.gibbonPersonID
        WHERE fc.gibbonPersonID = ?
      `, [id]);
      
      res.json({
        success: true,
        student: students[0],
        parents
      });
      
    } catch (error) {
      console.error('Get student error:', error);
      res.status(500).json({ error: 'Failed to fetch student' });
    }
  }
);

module.exports = router;
