const express = require('express');
const db = require('../db');
const router = express.Router();

// GET all notices
router.get('/', async (req, res) => {
  try {
    const [notices] = await db.query(`
      SELECT id, title, message, 
             DATE_FORMAT(created_at, '%Y-%m-%d %H:%i:%s') as created_at 
      FROM notices 
      ORDER BY created_at DESC
    `);
    res.json(notices);
  } catch (err) {
    console.error(err);
    res.status(500).json({ 
      error: "Failed to fetch notices",
      details: err.message 
    });
  }});
  router.post('/', async (req, res) => {
    console.log('Received POST request with body:', req.body);
    
    try {
      const { title, message } = req.body;
      
      if (!title || !message) {
        console.error('Validation failed: Title or message missing');
        return res.status(400).json({ error: 'Title and message are required' });
      }
  
      const [result] = await db.query(
        `INSERT INTO notices (title, message) VALUES (?, ?)`,
        [title, message]
      );
      
      console.log('Database insert result:', result);
      
      const [newNotice] = await db.query(
        `SELECT * FROM notices WHERE id = ?`,
        [result.insertId]
      );
      
      res.status(201).json(newNotice[0]);
    } catch (err) {
      console.error('Database error:', err);
      res.status(500).json({ 
        error: "Database operation failed",
        details: err.message 
      });
    }
  
});

module.exports = router;