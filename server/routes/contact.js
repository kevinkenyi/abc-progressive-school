const express = require('express');
const router = express.Router();
const { body, validationResult } = require('express-validator');
const nodemailer = require('nodemailer');
const { query } = require('../config/database');

// Email transporter configuration
const transporter = nodemailer.createTransport({
  host: process.env.SMTP_HOST,
  port: process.env.SMTP_PORT,
  secure: false,
  auth: {
    user: process.env.SMTP_USER,
    pass: process.env.SMTP_PASSWORD
  }
});

// Contact form submission
router.post('/submit',
  [
    body('name').trim().notEmpty().withMessage('Name is required'),
    body('email').isEmail().withMessage('Valid email is required'),
    body('message').trim().notEmpty().withMessage('Message is required')
  ],
  async (req, res) => {
    try {
      // Validate input
      const errors = validationResult(req);
      if (!errors.isEmpty()) {
        return res.status(400).json({ errors: errors.array() });
      }

      const { name, email, message } = req.body;

      // Store in database
      await query(
        `INSERT INTO contact_submissions (name, email, message, submitted_at) 
         VALUES (?, ?, ?, NOW())`,
        [name, email, message]
      );

      // Send email to admin
      await transporter.sendMail({
        from: process.env.SMTP_FROM,
        to: process.env.ADMIN_EMAIL,
        subject: `New Contact Form Submission from ${name}`,
        html: `
          <h2>New Contact Form Submission</h2>
          <p><strong>Name:</strong> ${name}</p>
          <p><strong>Email:</strong> ${email}</p>
          <p><strong>Message:</strong></p>
          <p>${message.replace(/\n/g, '<br>')}</p>
          <hr>
          <p><small>Submitted at: ${new Date().toLocaleString()}</small></p>
        `
      });

      // Send confirmation email to user
      await transporter.sendMail({
        from: process.env.SMTP_FROM,
        to: email,
        subject: 'Thank you for contacting ABC Progressive School',
        html: `
          <h2>Thank you for your message</h2>
          <p>Dear ${name},</p>
          <p>We have received your message and will respond within 1-2 business days.</p>
          <p><strong>Your message:</strong></p>
          <p>${message.replace(/\n/g, '<br>')}</p>
          <br>
          <p>Best regards,<br>ABC Progressive School</p>
          <p><small>Thongpiny, Juba, South Sudan</small></p>
        `
      });

      res.json({ 
        success: true, 
        message: 'Thank you for your message. We will respond within 1-2 business days.' 
      });

    } catch (error) {
      console.error('Contact form error:', error);
      res.status(500).json({ 
        error: 'Failed to submit contact form. Please try again later.' 
      });
    }
  }
);

// Admissions enquiry submission
router.post('/enquiry',
  [
    body('parentName').trim().notEmpty().withMessage('Parent name is required'),
    body('childName').trim().notEmpty().withMessage('Child name is required'),
    body('classLevel').trim().notEmpty().withMessage('Class level is required'),
    body('phone').trim().notEmpty().withMessage('Phone number is required')
  ],
  async (req, res) => {
    try {
      // Validate input
      const errors = validationResult(req);
      if (!errors.isEmpty()) {
        return res.status(400).json({ errors: errors.array() });
      }

      const { parentName, childName, classLevel, phone } = req.body;

      // Store in database
      await query(
        `INSERT INTO admissions_enquiries 
         (parent_name, child_name, class_level, phone, submitted_at, status) 
         VALUES (?, ?, ?, ?, NOW(), 'pending')`,
        [parentName, childName, classLevel, phone]
      );

      // Send email to admin
      await transporter.sendMail({
        from: process.env.SMTP_FROM,
        to: process.env.ADMIN_EMAIL,
        subject: `New Admissions Enquiry - ${childName} (${classLevel})`,
        html: `
          <h2>New Admissions Enquiry</h2>
          <p><strong>Parent/Guardian:</strong> ${parentName}</p>
          <p><strong>Child's Name:</strong> ${childName}</p>
          <p><strong>Class Applying For:</strong> ${classLevel}</p>
          <p><strong>Phone:</strong> ${phone}</p>
          <hr>
          <p><small>Submitted at: ${new Date().toLocaleString()}</small></p>
          <p><em>Please contact within 2 business days.</em></p>
        `
      });

      res.json({ 
        success: true, 
        message: 'Thank you for your enquiry. We will contact you within 2 business days.' 
      });

    } catch (error) {
      console.error('Enquiry form error:', error);
      res.status(500).json({ 
        error: 'Failed to submit enquiry. Please try again later.' 
      });
    }
  }
);

module.exports = router;
