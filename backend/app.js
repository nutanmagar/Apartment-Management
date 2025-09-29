const express = require('express');
const cors = require('cors');
const morgan = require('morgan');
const noticesRouter = require('./routes/notices');

const reminderRoutes = require('./routes/reminders');
const userRoutes = require('./routes/users');
const visitorsRoutes = require('./routes/visitors');
const registerRoute = require('./routes/register');
const loginRoute = require('./routes/login');
const visitorsRoute = require('./routes/visitors-log');
const app = express(); // ✅ Define app BEFORE using it
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(express.json());
app.use(morgan('dev'));

// Routes

app.use('/api/notices', noticesRouter);

app.use('/api/reminders', reminderRoutes);
app.use('/api/visitors', visitorsRoutes);
app.use('/api/register', registerRoute);
app.use('/api/login', loginRoute);
app.use('/api/users', userRoutes);
app.use('/api/visitors-log', visitorsRoute);
// Test route
app.get('/', (req, res) => {
  res.send('API is working!');
});

// Error Handling
app.use((err, req, res, next) => {
  console.error('Unhandled error:', err.stack);
  res.status(500).json({ error: 'Something went wrong!', details: err.message });
});


// Start server
app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
