import express from 'express';
import { authenticate } from '../middleware/auth.js';
import db from '../config/database.js';

const router = express.Router();

router.get('/', authenticate, async (req, res) => {
  try {
    const [subjects] = await db.query('SELECT * FROM subjects ORDER BY name');
    res.json({ subjects });
  } catch (error) {
    res.status(500).json({ error: { message: 'Failed to fetch subjects' } });
  }
});

export default router;
