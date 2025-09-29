// routes/users.js
const express = require('express');
const router = express.Router();
const db = require('../db'); // adjust path to your DB connection

// Get user name by email
router.get('/:email', async (req, res) => {
  const email = req.params.email;
  try {
    const [rows] = await db.query('SELECT name FROM users WHERE email = ?', [email]);
    if (rows.length === 0) {
      return res.status(404).json({ message: 'User not found' });
    }
    res.json(rows[0]); // returns { name: "Aman" }
  } catch (error) {
    console.error('Error fetching user by email:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

module.exports = router;
