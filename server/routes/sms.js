const express = require('express');
const router = express.Router();
const { authenticateToken, requireRole } = require('../middleware/auth');
const { query } = require('../config/database');
const AfricasTalking = require('africastalking');

// Initialize Africa's Talking
const africastalking = AfricasTalking({
  apiKey: process.env.AT_API_KEY,
  username: process.env.AT_USERNAME
});

const sms = africastalking.SMS;

// Send SMS to individual
router.post('/send',
  authenticateToken,
  requireRole('Administrator', 'Teacher', 'Support'),
  async (req, res) => {
    try {
      const { to, message } = req.body;
      
      if (!to || !message) {
        return res.status(400).json({ error: 'Phone number and message are required' });
      }
      
      // Send SMS
      const result = await sms.send({
        to: [to],
        message,
        from: process.env.AT_SENDER_ID
      });
      
      // Log SMS in database
      await query(`
        INSERT INTO sms_log (recipient, message, status, sent_by, sent_at)
        VALUES (?, ?, ?, ?, NOW())
      `, [to, message, 'sent', req.user.userId]);
      
      res.json({ 
        success: true, 
        message: 'SMS sent successfully',
        result 
      });
      
    } catch (error) {
      console.error('Send SMS error:', error);
      res.status(500).json({ error: 'Failed to send SMS' });
    }
  }
);

// Send bulk SMS
router.post('/send-bulk',
  authenticateToken,
  requireRole('Administrator', 'Support'),
  async (req, res) => {
    try {
      const { recipients, message } = req.body;
      
      if (!recipients || !Array.isArray(recipients) || recipients.length === 0) {
        return res.status(400).json({ error: 'Recipients array is required' });
      }
      
      if (!message) {
        return res.status(400).json({ error: 'Message is required' });
      }
      
      // Send SMS
      const result = await sms.send({
        to: recipients,
        message,
        from: process.env.AT_SENDER_ID
      });
      
      // Log each SMS
      for (const recipient of recipients) {
        await query(`
          INSERT INTO sms_log (recipient, message, status, sent_by, sent_at)
          VALUES (?, ?, ?, ?, NOW())
        `, [recipient, message, 'sent', req.user.userId]);
      }
      
      res.json({ 
        success: true, 
        message: `SMS sent to ${recipients.length} recipients`,
        result 
      });
      
    } catch (error) {
      console.error('Send bulk SMS error:', error);
      res.status(500).json({ error: 'Failed to send bulk SMS' });
    }
  }
);

// Send fee reminder SMS
router.post('/fee-reminder',
  authenticateToken,
  requireRole('Administrator', 'Support'),
  async (req, res) => {
    try {
      const { studentIds } = req.body;
      
      if (!studentIds || !Array.isArray(studentIds)) {
        return res.status(400).json({ error: 'Student IDs array is required' });
      }
      
      const results = [];
      
      for (const studentId of studentIds) {
        // Get student and parent info
        const info = await query(`
          SELECT 
            s.firstName,
            s.surname,
            p.phone1,
            SUM(fie.fee) - COALESCE(fi.paidAmount, 0) as balance
          FROM gibbonPerson s
          JOIN gibbonFamilyChild fc ON s.gibbonPersonID = fc.gibbonPersonID
          JOIN gibbonFamilyAdult fa ON fc.gibbonFamilyID = fa.gibbonFamilyID
          JOIN gibbonPerson p ON fa.gibbonPersonID = p.gibbonPersonID
          LEFT JOIN gibbonFinanceInvoicee fie ON s.gibbonPersonID = fie.gibbonPersonID
          LEFT JOIN gibbonFinanceInvoice fi ON fie.gibbonFinanceInvoiceID = fi.gibbonFinanceInvoiceID
          WHERE s.gibbonPersonID = ?
            AND p.phone1 IS NOT NULL
            AND fi.status != 'Paid'
          GROUP BY s.gibbonPersonID, p.gibbonPersonID
          HAVING balance > 0
          LIMIT 1
        `, [studentId]);
        
        if (info.length > 0) {
          const { firstName, surname, phone1, balance } = info[0];
          const message = `Dear parent, your child ${firstName} ${surname} has an outstanding fee balance of ${balance} SSP. Please visit ABC Progressive School office to settle. Thank you.`;
          
          try {
            await sms.send({
              to: [phone1],
              message,
              from: process.env.AT_SENDER_ID
            });
            
            await query(`
              INSERT INTO sms_log (recipient, message, status, sent_by, sent_at)
              VALUES (?, ?, ?, ?, NOW())
            `, [phone1, message, 'sent', req.user.userId]);
            
            results.push({ studentId, status: 'sent', phone: phone1 });
          } catch (error) {
            results.push({ studentId, status: 'failed', error: error.message });
          }
        } else {
          results.push({ studentId, status: 'skipped', reason: 'No phone or no balance' });
        }
      }
      
      res.json({ 
        success: true, 
        message: 'Fee reminders processed',
        results 
      });
      
    } catch (error) {
      console.error('Send fee reminder error:', error);
      res.status(500).json({ error: 'Failed to send fee reminders' });
    }
  }
);

// Get SMS log
router.get('/log',
  authenticateToken,
  requireRole('Administrator', 'Support'),
  async (req, res) => {
    try {
      const { limit = 100, offset = 0 } = req.query;
      
      const logs = await query(`
        SELECT 
          sl.*,
          p.surname,
          p.firstName
        FROM sms_log sl
        LEFT JOIN gibbonPerson p ON sl.sent_by = p.gibbonPersonID
        ORDER BY sl.sent_at DESC
        LIMIT ? OFFSET ?
      `, [parseInt(limit), parseInt(offset)]);
      
      res.json({ success: true, logs });
      
    } catch (error) {
      console.error('Get SMS log error:', error);
      res.status(500).json({ error: 'Failed to fetch SMS log' });
    }
  }
);

module.exports = router;
