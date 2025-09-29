const express = require('express');
const router = express.Router();
const db = require('../db'); // your database connection file

// Fetch visitor logs without approval info
router.get('/visitors-log', async (req, res) => {
  try {
    const query = `
      SELECT id, visitor_name AS name, visitor_contact AS contact, visiting, entry_time AS entryTime, exit_time AS exitTime, status
      FROM visitors_log
      ORDER BY entry_time DESC
    `;

    // Use promise-based query (await)
    const [results] = await db.promise().query(query); // Note the use of `await` and destructuring `results`

    res.json(results); // Send the results as response
  } catch (err) {
    console.error('Error fetching visitor logs:', err);
    res.status(500).json({ error: 'Internal Server Error' });
  }
});

module.exports = router;
