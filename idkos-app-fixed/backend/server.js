const express = require('express');
const cors = require('cors');
const path = require('path');
const fs = require('fs');

const authRoutes = require('./routes/auth');
const kosRoutes = require('./routes/kos');
const bookingRoutes = require('./routes/booking');
const uploadRoutes = require('./routes/upload');

const app = express();
const PORT = process.env.PORT || 5000;

// ✅ Auto-buat folder uploads kalau belum ada
const uploadsDir = path.join(__dirname, 'uploads');
if (!fs.existsSync(uploadsDir)) {
  fs.mkdirSync(uploadsDir, { recursive: true });
  console.log('📁 Folder uploads dibuat otomatis.');
}

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Static files for uploads
app.use('/uploads', express.static(uploadsDir));

// Routes
app.use('/api/auth', authRoutes);
app.use('/api/kos', kosRoutes);
app.use('/api/booking', bookingRoutes);
app.use('/api/upload', uploadRoutes);

// Health check
app.get('/', (req, res) => {
  res.json({ message: 'idKos API Server is running!', version: '1.0.0' });
});

app.listen(PORT, () => {
  console.log(`✅ idKos Server berjalan di port ${PORT}`);
});

module.exports = app;
