const express = require('express');
const router = express.Router();
const { authenticateToken, requireRole } = require('../middleware/auth');
const { query } = require('../config/database');

// Get report card data for a student
router.get('/student/:studentId',
  authenticateToken,
  requireRole('Administrator', 'Teacher', 'Support'),
  async (req, res) => {
    try {
      const { studentId } = req.params;
      const { academicYear, term } = req.query;
      
      // Get student info
      const studentInfo = await query(`
        SELECT 
          s.*,
          yg.name as yearGroup,
          fg.name as formGroup
        FROM gibbonPerson s
        JOIN gibbonStudentEnrolment se ON s.gibbonPersonID = se.gibbonPersonID
        JOIN gibbonYearGroup yg ON se.gibbonYearGroupID = yg.gibbonYearGroupID
        JOIN gibbonFormGroup fg ON se.gibbonFormGroupID = fg.gibbonFormGroupID
        WHERE s.gibbonPersonID = ?
      `, [studentId]);
      
      if (studentInfo.length === 0) {
        return res.status(404).json({ error: 'Student not found' });
      }
      
      // Get grades
      const grades = await query(`
        SELECT 
          mc.name as subject,
          mce.attainmentValue as mark,
          mce.attainmentDescriptor as grade,
          mce.comment
        FROM gibbonMarkbookEntry mce
        JOIN gibbonMarkbookColumn mcc ON mce.gibbonMarkbookColumnID = mcc.gibbonMarkbookColumnID
        JOIN gibbonCourseClass gcc ON mcc.gibbonCourseClassID = gcc.gibbonCourseClassID
        JOIN gibbonCourse mc ON gcc.gibbonCourseID = mc.gibbonCourseID
        WHERE mce.gibbonPersonIDStudent = ?
        ORDER BY mc.name
      `, [studentId]);
      
      // Get attendance summary
      const attendance = await query(`
        SELECT 
          COUNT(*) as totalDays,
          SUM(CASE WHEN type = 'Present' THEN 1 ELSE 0 END) as present,
          SUM(CASE WHEN type = 'Absent' THEN 1 ELSE 0 END) as absent,
          SUM(CASE WHEN type = 'Late' THEN 1 ELSE 0 END) as late
        FROM gibbonAttendanceLogPerson
        WHERE gibbonPersonID = ?
      `, [studentId]);
      
      // Calculate average
      const validGrades = grades.filter(g => g.mark !== null);
      const average = validGrades.length > 0
        ? validGrades.reduce((sum, g) => sum + parseFloat(g.mark), 0) / validGrades.length
        : 0;
      
      res.json({
        success: true,
        report: {
          student: studentInfo[0],
          grades,
          attendance: attendance[0],
          average: average.toFixed(2)
        }
      });
      
    } catch (error) {
      console.error('Get report error:', error);
      res.status(500).json({ error: 'Failed to generate report' });
    }
  }
);

// Get class report summary
router.get('/class/:classId',
  authenticateToken,
  requireRole('Administrator', 'Teacher'),
  async (req, res) => {
    try {
      const { classId } = req.params;
      
      const summary = await query(`
        SELECT 
          s.gibbonPersonID,
          s.surname,
          s.firstName,
          AVG(mce.attainmentValue) as average,
          COUNT(DISTINCT mcc.gibbonMarkbookColumnID) as assessments
        FROM gibbonCourseClassPerson ccp
        JOIN gibbonPerson s ON ccp.gibbonPersonID = s.gibbonPersonID
        LEFT JOIN gibbonMarkbookEntry mce ON s.gibbonPersonID = mce.gibbonPersonIDStudent
        LEFT JOIN gibbonMarkbookColumn mcc ON mce.gibbonMarkbookColumnID = mcc.gibbonMarkbookColumnID
          AND mcc.gibbonCourseClassID = ?
        WHERE ccp.gibbonCourseClassID = ?
          AND ccp.role = 'Student'
          AND s.status = 'Full'
        GROUP BY s.gibbonPersonID
        ORDER BY average DESC
      `, [classId, classId]);
      
      res.json({ success: true, summary });
      
    } catch (error) {
      console.error('Get class report error:', error);
      res.status(500).json({ error: 'Failed to generate class report' });
    }
  }
);

module.exports = router;
