const express = require('express');
const router = express.Router();
const { authenticateToken, requireRole } = require('../middleware/auth');
const { query } = require('../config/database');

// Get current user profile
router.get('/me', authenticateToken, async (req, res) => {
  try {
    const users = await query(`
      SELECT 
        p.gibbonPersonID,
        p.username,
        p.surname,
        p.firstName,
        p.preferredName,
        p.email,
        p.phone1,
        r.name as role
      FROM gibbonPerson p
      JOIN gibbonRole r ON p.gibbonRoleIDPrimary = r.gibbonRoleID
      WHERE p.gibbonPersonID = ?
    `, [req.user.userId]);
    
    if (users.length === 0) {
      return res.status(404).json({ error: 'User not found' });
    }
    
    res.json({ success: true, user: users[0] });
    
  } catch (error) {
    console.error('Get user profile error:', error);
    res.status(500).json({ error: 'Failed to fetch user profile' });
  }
});

// Get all users (Admin only)
router.get('/',
  authenticateToken,
  requireRole('Administrator'),
  async (req, res) => {
    try {
      const { role, status = 'Full' } = req.query;
      
      let sql = `
        SELECT 
          p.gibbonPersonID,
          p.username,
          p.surname,
          p.firstName,
          p.email,
          p.status,
          r.name as role
        FROM gibbonPerson p
        JOIN gibbonRole r ON p.gibbonRoleIDPrimary = r.gibbonRoleID
        WHERE p.status = ?
      `;
      
      const params = [status];
      
      if (role) {
        sql += ` AND r.name = ?`;
        params.push(role);
      }
      
      sql += ` ORDER BY r.name, p.surname, p.firstName`;
      
      const users = await query(sql, params);
      
      res.json({ success: true, users });
      
    } catch (error) {
      console.error('Get users error:', error);
      res.status(500).json({ error: 'Failed to fetch users' });
    }
  }
);

module.exports = router;
