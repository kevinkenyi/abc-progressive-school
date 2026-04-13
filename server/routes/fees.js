const express = require('express');
const router = express.Router();
const { authenticateToken, requireRole } = require('../middleware/auth');
const { query } = require('../config/database');

// Get fee status for a student
router.get('/student/:studentId',
  authenticateToken,
  requireRole('Administrator', 'Support'),
  async (req, res) => {
    try {
      const { studentId } = req.params;
      
      const fees = await query(`
        SELECT 
          fi.gibbonFinanceInvoiceID,
          fi.invoiceTo,
          fi.status,
          fi.invoiceIssueDate,
          fi.invoiceDueDate,
          fi.paidDate,
          fi.paidAmount,
          SUM(fie.fee) as totalFee,
          (SUM(fie.fee) - COALESCE(fi.paidAmount, 0)) as balance
        FROM gibbonFinanceInvoice fi
        JOIN gibbonFinanceInvoicee fie ON fi.gibbonFinanceInvoiceID = fie.gibbonFinanceInvoiceID
        WHERE fie.gibbonPersonID = ?
        GROUP BY fi.gibbonFinanceInvoiceID
        ORDER BY fi.invoiceIssueDate DESC
      `, [studentId]);
      
      const summary = {
        totalOwed: fees.reduce((sum, f) => sum + (f.balance || 0), 0),
        totalPaid: fees.reduce((sum, f) => sum + (f.paidAmount || 0), 0),
        invoices: fees
      };
      
      res.json({ success: true, fees: summary });
      
    } catch (error) {
      console.error('Get fees error:', error);
      res.status(500).json({ error: 'Failed to fetch fees' });
    }
  }
);

// Get all outstanding fees
router.get('/outstanding',
  authenticateToken,
  requireRole('Administrator', 'Support'),
  async (req, res) => {
    try {
      const outstanding = await query(`
        SELECT 
          s.gibbonPersonID,
          s.surname,
          s.firstName,
          fg.name as formGroup,
          fi.gibbonFinanceInvoiceID,
          fi.invoiceDueDate,
          SUM(fie.fee) as totalFee,
          COALESCE(fi.paidAmount, 0) as paidAmount,
          (SUM(fie.fee) - COALESCE(fi.paidAmount, 0)) as balance,
          p.phone1 as parentPhone
        FROM gibbonFinanceInvoice fi
        JOIN gibbonFinanceInvoicee fie ON fi.gibbonFinanceInvoiceID = fie.gibbonFinanceInvoiceID
        JOIN gibbonPerson s ON fie.gibbonPersonID = s.gibbonPersonID
        JOIN gibbonStudentEnrolment se ON s.gibbonPersonID = se.gibbonPersonID
        JOIN gibbonFormGroup fg ON se.gibbonFormGroupID = fg.gibbonFormGroupID
        LEFT JOIN gibbonFamilyChild fc ON s.gibbonPersonID = fc.gibbonPersonID
        LEFT JOIN gibbonFamilyAdult fa ON fc.gibbonFamilyID = fa.gibbonFamilyID
        LEFT JOIN gibbonPerson p ON fa.gibbonPersonID = p.gibbonPersonID
        WHERE fi.status != 'Paid'
        GROUP BY s.gibbonPersonID, fi.gibbonFinanceInvoiceID
        HAVING balance > 0
        ORDER BY fi.invoiceDueDate, s.surname
      `);
      
      res.json({ success: true, outstanding });
      
    } catch (error) {
      console.error('Get outstanding fees error:', error);
      res.status(500).json({ error: 'Failed to fetch outstanding fees' });
    }
  }
);

module.exports = router;
