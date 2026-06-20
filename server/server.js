const express = require('express');
const dotenv = require('dotenv');
const cors = require('cors');
const path = require('path');
const connectDB = require('./config/db');

dotenv.config();
connectDB();

const app = express();

app.use(cors({ origin: process.env.CLIENT_URL || 'http://localhost:5173', credentials: true }));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Routes
app.use('/api/auth', require('./routes/authRoutes'));
app.use('/api/leads', require('./routes/leadRoutes'));
app.use('/api/reports', require('./routes/reportRoutes'));

// Seed default admin on startup
const User = require('./models/User');
const seedAdmin = async () => {
  try {
    const exists = await User.findOne({ email: 'admin@gmail.com' });
    if (!exists) {
      await User.create({ name: 'Admin', email: 'admin@gmail.com', password: 'Admin@123' });
      console.log('✅ Default admin created: admin@gmail.com / Admin@123');
    }
  } catch (e) {
    console.error('Seed error:', e.message);
  }
};
seedAdmin();

app.get('/', (req, res) => res.send('Mini CRM API is running...'));

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`🚀 Server running on port ${PORT}`));
