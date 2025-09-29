const express = require('express');
const router = express.Router();
const reminderController = require('../reminderController');

// POST /api/reminders
router.post('/', reminderController.createReminder);

// GET /api/reminders/:receiver_id
router.get('/:receiver_id', reminderController.getRemindersByReceiver);

module.exports = router;
