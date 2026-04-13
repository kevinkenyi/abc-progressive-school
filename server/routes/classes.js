import express from 'express';
import { authenticate } from '../middleware/auth.js';
import db from '../config/database.js';

const router = express.Router();

router.get('/', authenticate, async (req, res) => {
  try {
    const [classes] = await db.query(`
      SELECT c.*, u.first_name as teacher_first_name, u.last_name as teacher_last_name,
      (SELECT COUNT(*) FROM students WHERE class_id = c.id AND is_active = true) as student_count
      FROM classes c
      LEFT JOIN users u ON c.teacher_id = u.id
      ORDER BY c.year_group, c.name
    `);
    res.json({ classes });
  } catch (error) {
    res.status(500).json({ error: { message: 'Failed to fetch classes' } });
  }
});

export default router;
