// visitors.js (Final Cleaned Version)

const express = require('express');
const router = express.Router();
const db = require('../db');

// Request approval
router.post('/request-approval', async (req, res) => {
  const { visitor_name, visitor_contact, resident_id, entry_time, logged_by } = req.body;

  try {
    const [result] = await db.execute(`
      INSERT INTO visitors_log 
      (visitor_name, visitor_contact, resident_id, entry_time, logged_by, approval_requested, approval_status)
      VALUES (?, ?, ?, ?, ?, 1, 'pending')
    `, [visitor_name, visitor_contact, resident_id, entry_time, logged_by]);

    res.json({ success: true, message: 'Approval request sent' });
  } catch (err) {
    console.error('DB Insert Error:', err);
    res.status(500).json({ success: false, message: 'Database error' });
  }
});

// Get visitor requests
router.get('/get-requests/:resident_id', async (req, res) => {
  const { resident_id } = req.params;

  try {
    const [rows] = await db.query(
      'SELECT * FROM visitors_log WHERE resident_id = ? ORDER BY entry_time DESC',
      [resident_id]
    );

    res.json(rows);
  } catch (err) {
    console.error('Error fetching visitor requests:', err);
    res.status(500).json({ error: 'Internal server error' });
  }
});

// Update approval status
// Update approval status
router.post('/update-status', async (req, res) => {
  const { log_id, status } = req.body;

  if (!log_id || !status) {
    console.error('Missing log_id or status:', { log_id, status });
    return res.status(400).json({ error: 'Missing log_id or status' });
  }

  try {
    const [result] = await db.execute(
      'UPDATE visitors_log SET approval_status = ?, response_time = NOW() WHERE log_id = ?',
      [status, log_id]
    );

    console.log('Update result:', result);

    if (result.affectedRows === 0) {
      return res.status(404).json({ error: 'Visitor log not found' });
    }

    res.json({ success: true });
  } catch (err) {
    console.error('Error while updating approval status:', err); // <-- important
    res.status(500).json({ error: 'Database error', details: err.message });
  }
});




// Fetch responses
router.get('/responses/:resident_id', async (req, res) => {
  const { resident_id } = req.params;

  try {
    const [rows] = await db.query(
      `SELECT log_id, visitor_name, approval_status, response_time 
       FROM visitors_log 
       WHERE resident_id = ? AND approval_status IS NOT NULL 
       ORDER BY response_time DESC`,
      [resident_id]
    );
    res.json({ success: true, data: rows });
  } catch (err) {
    console.error(err);
    res.status(500).json({ success: false, message: 'Error fetching responses' });
  }
});

module.exports = router;
