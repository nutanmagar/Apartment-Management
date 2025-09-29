const express = require('express');
//const bcrypt = require('bcryptjs');
const router = express.Router();
const db = require('../db'); // Make sure this is a working MySQL connection

router.post('/', async (req, res) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res.status(400).json({ message: 'Missing email or password' });
    }

    const [users] = await db.query('SELECT * FROM users WHERE email = ?', [email]);

    if (users.length === 0) {
      return res.status(400).json({ message: 'User not found' });
    }

    const user = users[0];

    // Use bcrypt.compare if passwords are hashed
    // const isMatch = await bcrypt.compare(password, user.password);
    const isMatch = password === user.password; // only for plain text (unsafe, use bcrypt in real apps)

    if (!isMatch) {
      return res.status(400).json({ message: 'Incorrect password' });
    }

    res.json({ message: 'Login successful', user });

  } catch (err) {
    console.error('Login error:', err);
    res.status(500).json({ message: 'Server error during login' });
  }
});

module.exports = router;
