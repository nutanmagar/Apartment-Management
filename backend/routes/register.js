const express = require('express');
const router = express.Router();
const db = require('../db'); // adjust as needed

router.post('/', async (req, res) => {
    console.log('Registration request received:', req.body); // Add this line
  
    const { name, email, phone, apartment, password } = req.body;
  
    try {
      const [existing] = await db.query('SELECT * FROM users WHERE email = ?', [email]);
      if (existing.length > 0) {
        return res.status(400).json({ message: 'Email already registered.' });
      }
  
      await db.query(
        'INSERT INTO users (name, email, phone_number, apartment_number, password) VALUES (?, ?, ?, ?, ?)',
        [name, email, phone, apartment, password]
      );
  
      res.status(201).json({ message: 'User registered successfully!' });
    } catch (error) {
      console.error('Registration error:', error.message, error.stack);
      res.status(500).json({ message: 'Server error during registration.' });
    }
  });
  
module.exports = router;
