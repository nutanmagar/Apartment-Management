const db = require('./db'); // Make sure db.js is in the same folder

exports.createReminder = async (req, res) => {
  const { receiver_id, message } = req.body;
  if (!receiver_id || !message) {
    return res.status(400).json({ error: 'receiver_id and message are required' });
  }

  try {
    const result = await db.query(
      'INSERT INTO reminders (receiver_id, message) VALUES (?, ?)',
      [receiver_id, message]
    );
    res.status(200).json({ id: result.insertId, receiver_id, message });
  } catch (error) {
    console.error('Error saving reminder:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
};

exports.getRemindersByReceiver = async (req, res) => {
  const { receiver_id } = req.params;

  try {
    const [rows] = await db.query(
      'SELECT * FROM reminders WHERE receiver_id = ? ORDER BY created_at DESC',
      [receiver_id]
    );
    res.status(200).json(rows);
  } catch (error) {
    console.error('Error fetching reminders:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
};
