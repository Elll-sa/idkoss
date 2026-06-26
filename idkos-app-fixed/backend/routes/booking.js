const express = require('express');
const { v4: uuidv4 } = require('uuid');
const db = require('../database');
const { authMiddleware } = require('../middleware/auth');

const router = express.Router();

// CREATE BOOKING (main function)
router.post('/', authMiddleware, (req, res) => {
  const { kosId, checkIn, duration, notes } = req.body;

  if (!kosId || !checkIn || !duration) {
    return res.status(400).json({ message: 'Kos, tanggal masuk, dan durasi wajib diisi.' });
  }

  const kos = db.kos.find(k => k.id === kosId);
  if (!kos) return res.status(404).json({ message: 'Kos tidak ditemukan.' });
  if (!kos.available || kos.availableRooms < 1) {
    return res.status(400).json({ message: 'Kos tidak tersedia saat ini.' });
  }

  // Check duplicate active booking
  const existingBooking = db.bookings.find(
    b => b.userId === req.user.id && b.kosId === kosId && b.status === 'pending'
  );
  if (existingBooking) {
    return res.status(400).json({ message: 'Anda sudah memiliki pemesanan aktif untuk kos ini.' });
  }

  const totalPrice = kos.price * Number(duration);
  const checkInDate = new Date(checkIn);
  const checkOutDate = new Date(checkIn);
  checkOutDate.setMonth(checkOutDate.getMonth() + Number(duration));

  const newBooking = {
    id: uuidv4(),
    userId: req.user.id,
    kosId,
    kosName: kos.name,
    kosAddress: kos.address,
    checkIn: checkInDate.toISOString(),
    checkOut: checkOutDate.toISOString(),
    duration: Number(duration),
    pricePerMonth: kos.price,
    totalPrice,
    notes: notes || '',
    status: 'pending', // pending | confirmed | cancelled | completed
    paymentStatus: 'unpaid', // unpaid | paid
    createdAt: new Date().toISOString()
  };

  db.bookings.push(newBooking);
  // Reduce available rooms
  const kosIndex = db.kos.findIndex(k => k.id === kosId);
  db.kos[kosIndex].availableRooms -= 1;

  res.status(201).json({ message: 'Pemesanan berhasil dibuat!', booking: newBooking });
});

// GET MY BOOKINGS
router.get('/my', authMiddleware, (req, res) => {
  const bookings = db.bookings.filter(b => b.userId === req.user.id);
  res.json({ bookings });
});

// GET ALL BOOKINGS (admin)
router.get('/', authMiddleware, (req, res) => {
  if (req.user.role !== 'admin') {
    return res.status(403).json({ message: 'Akses ditolak.' });
  }
  res.json({ bookings: db.bookings, total: db.bookings.length });
});

// UPDATE BOOKING STATUS
router.put('/:id/status', authMiddleware, (req, res) => {
  const { status, paymentStatus } = req.body;
  const bookingIndex = db.bookings.findIndex(b => b.id === req.params.id);
  
  if (bookingIndex === -1) return res.status(404).json({ message: 'Booking tidak ditemukan.' });

  const booking = db.bookings[bookingIndex];
  
  // User can only cancel their own booking
  if (req.user.role !== 'admin' && booking.userId !== req.user.id) {
    return res.status(403).json({ message: 'Akses ditolak.' });
  }

  if (status) db.bookings[bookingIndex].status = status;
  if (paymentStatus) db.bookings[bookingIndex].paymentStatus = paymentStatus;

  // If cancelled, return room
  if (status === 'cancelled') {
    const kosIndex = db.kos.findIndex(k => k.id === booking.kosId);
    if (kosIndex !== -1) db.kos[kosIndex].availableRooms += 1;
  }

  res.json({ message: 'Status booking diperbarui.', booking: db.bookings[bookingIndex] });
});

// DELETE BOOKING
router.delete('/:id', authMiddleware, (req, res) => {
  const bookingIndex = db.bookings.findIndex(b => b.id === req.params.id);
  if (bookingIndex === -1) return res.status(404).json({ message: 'Booking tidak ditemukan.' });
  
  if (req.user.role !== 'admin' && db.bookings[bookingIndex].userId !== req.user.id) {
    return res.status(403).json({ message: 'Akses ditolak.' });
  }

  db.bookings.splice(bookingIndex, 1);
  res.json({ message: 'Booking berhasil dihapus.' });
});

module.exports = router;
