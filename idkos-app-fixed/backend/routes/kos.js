const express = require('express');
const { v4: uuidv4 } = require('uuid');
const db = require('../database');
const { authMiddleware } = require('../middleware/auth');

const router = express.Router();

// GET ALL KOS (with search & filter)
router.get('/', (req, res) => {
  const { search, type, city, minPrice, maxPrice, campus } = req.query;
  let results = [...db.kos];

  if (search) {
    const q = search.toLowerCase();
    results = results.filter(k =>
      k.name.toLowerCase().includes(q) ||
      k.description.toLowerCase().includes(q) ||
      k.address.toLowerCase().includes(q)
    );
  }
  if (type && type !== 'semua') results = results.filter(k => k.type === type);
  if (city) results = results.filter(k => k.city.toLowerCase().includes(city.toLowerCase()));
  if (campus) results = results.filter(k => k.nearCampus?.toLowerCase().includes(campus.toLowerCase()));
  if (minPrice) results = results.filter(k => k.price >= Number(minPrice));
  if (maxPrice) results = results.filter(k => k.price <= Number(maxPrice));

  res.json({ kos: results, total: results.length });
});

// GET KOS BY ID
router.get('/:id', (req, res) => {
  const kos = db.kos.find(k => k.id === req.params.id);
  if (!kos) return res.status(404).json({ message: 'Kos tidak ditemukan.' });
  res.json({ kos });
});

// CREATE KOS
router.post('/', authMiddleware, (req, res) => {
  const { name, description, type, price, city, address, nearCampus, facilities, totalRooms, latitude, longitude } = req.body;

  if (!name || !price || !city || !address || !type) {
    return res.status(400).json({ message: 'Nama, harga, kota, alamat, dan tipe wajib diisi.' });
  }

  const newKos = {
    id: uuidv4(),
    name,
    description: description || '',
    type,
    price: Number(price),
    city,
    address,
    nearCampus: nearCampus || null,
    facilities: facilities || [],
    available: true,
    totalRooms: Number(totalRooms) || 1,
    availableRooms: Number(totalRooms) || 1,
    image: req.body.image || null,
    latitude: latitude ? Number(latitude) : null,
    longitude: longitude ? Number(longitude) : null,
    ownerId: req.user.id,
    rating: 0,
    createdAt: new Date().toISOString()
  };

  db.kos.push(newKos);
  res.status(201).json({ message: 'Kos berhasil ditambahkan!', kos: newKos });
});

// UPDATE KOS
router.put('/:id', authMiddleware, (req, res) => {
  const kosIndex = db.kos.findIndex(k => k.id === req.params.id);
  if (kosIndex === -1) return res.status(404).json({ message: 'Kos tidak ditemukan.' });

  const kos = db.kos[kosIndex];
  if (kos.ownerId !== req.user.id && req.user.role !== 'admin') {
    return res.status(403).json({ message: 'Anda tidak berhak mengubah kos ini.' });
  }

  const updatable = ['name', 'description', 'type', 'price', 'city', 'address', 'nearCampus',
    'facilities', 'totalRooms', 'availableRooms', 'available', 'image', 'latitude', 'longitude'];

  updatable.forEach(field => {
    if (req.body[field] !== undefined) db.kos[kosIndex][field] = req.body[field];
  });
  db.kos[kosIndex].updatedAt = new Date().toISOString();

  res.json({ message: 'Kos berhasil diperbarui.', kos: db.kos[kosIndex] });
});

// DELETE KOS
router.delete('/:id', authMiddleware, (req, res) => {
  const kosIndex = db.kos.findIndex(k => k.id === req.params.id);
  if (kosIndex === -1) return res.status(404).json({ message: 'Kos tidak ditemukan.' });

  const kos = db.kos[kosIndex];
  if (kos.ownerId !== req.user.id && req.user.role !== 'admin') {
    return res.status(403).json({ message: 'Anda tidak berhak menghapus kos ini.' });
  }

  db.kos.splice(kosIndex, 1);
  res.json({ message: 'Kos berhasil dihapus.' });
});

module.exports = router;
