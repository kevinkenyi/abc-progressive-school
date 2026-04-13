const express = require('express');
const router = express.Router();
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const { body, validationResult } = require('express-validator');
const { query } = require('../config/database');

// Login endpoint
router.post('/login',
  [
    body('username').trim().notEmpty().withMessage('Username is required'),
    body('password').notEmpty().withMessage('Password is required')
  ],
  async (req, res) => {
    try {
      const errors = validationResult(req);
      if (!errors.isEmpty()) {
        return res.status(400).json({ errors: errors.array() });
      }

      const { username, password } = req.body;

      // Query Gibbon user table
      const users = await query(
        `SELECT gibbonPersonID, username, password, gibbonRoleIDPrimary, 
                surname, firstName, email, status
         FROM gibbonPerson 
         WHERE username = ? AND status = 'Full'`,
        [username]
      );

      if (users.length === 0) {
        return res.status(401).json({ error: 'Invalid credentials' });
      }

      const user = users[0];

      // Verify password (Gibbon uses bcrypt)
      const validPassword = await bcrypt.compare(password, user.password);
      if (!validPassword) {
        return res.status(401).json({ error: 'Invalid credentials' });
      }

      // Get role name
      const roles = await query(
        `SELECT name FROM gibbonRole WHERE gibbonRoleID = ?`,
        [user.gibbonRoleIDPrimary]
      );

      const roleName = roles[0]?.name || 'Unknown';

      // Generate JWT token
      const token = jwt.sign(
        {
          userId: user.gibbonPersonID,
          username: user.username,
          role: roleName,
          email: user.email
        },
        process.env.JWT_SECRET,
        { expiresIn: '24h' }
      );

      res.json({
        success: true,
        token,
        user: {
          id: user.gibbonPersonID,
          username: user.username,
          name: `${user.firstName} ${user.surname}`,
          email: user.email,
          role: roleName
        }
      });

    } catch (error) {
      console.error('Login error:', error);
      res.status(500).json({ error: 'Login failed' });
    }
  }
);

// Verify token endpoint
router.get('/verify', async (req, res) => {
  const authHeader = req.headers['authorization'];
  const token = authHeader && authHeader.split(' ')[1];

  if (!token) {
    return res.status(401).json({ error: 'No token provided' });
  }

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    res.json({ valid: true, user: decoded });
  } catch (error) {
    res.status(403).json({ valid: false, error: 'Invalid token' });
  }
});

module.exports = router;
