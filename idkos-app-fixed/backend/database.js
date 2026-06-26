const { v4: uuidv4 } = require('uuid');
const bcrypt = require('bcryptjs');

// ============================================================
// IN-MEMORY DATABASE (replace with real DB in production)
// ============================================================

const db = {
  users: [],
  kos: [],
  bookings: []
};

// Seed admin user
(async () => {
  const hashedPassword = await bcrypt.hash('admin123', 10);
  db.users.push({
    id: uuidv4(),
    name: 'Admin idKos',
    email: 'admin@idkos.com',
    password: hashedPassword,
    role: 'admin',
    phone: '081234567890',
    avatar: null,
    createdAt: new Date().toISOString()
  });

  // Seed sample kos data
  const sampleKos = [
    {
      id: uuidv4(),
      name: 'Kos Mawar Indah',
      description: 'Kos nyaman dekat kampus UI dengan fasilitas lengkap AC, WiFi, dan kamar mandi dalam.',
      type: 'putri',
      price: 1500000,
      city: 'Depok',
      address: 'Jl. Margonda Raya No. 45, Depok',
      nearCampus: 'Universitas Indonesia',
      facilities: ['AC', 'WiFi', 'Kamar Mandi Dalam', 'Dapur Bersama', 'Parkir Motor'],
      available: true,
      totalRooms: 10,
      availableRooms: 5,
      image: null,
      ownerId: null,
      rating: 4.5,
      createdAt: new Date().toISOString()
    },
    {
      id: uuidv4(),
      name: 'Kos Melati Jaya',
      description: 'Kos putra strategis dekat kampus ITB, akses mudah ke transportasi umum.',
      type: 'putra',
      price: 1200000,
      city: 'Bandung',
      address: 'Jl. Ganesha No. 10, Bandung',
      nearCampus: 'Institut Teknologi Bandung',
      facilities: ['WiFi', 'Kamar Mandi Luar', 'Parkir Motor', 'Security 24 Jam'],
      available: true,
      totalRooms: 15,
      availableRooms: 8,
      image: null,
      ownerId: null,
      rating: 4.2,
      createdAt: new Date().toISOString()
    },
    {
      id: uuidv4(),
      name: 'Kos Anggrek Premium',
      description: 'Kos campur premium dengan fasilitas bintang 3. Dekat perkantoran Sudirman.',
      type: 'campur',
      price: 2500000,
      city: 'Jakarta Selatan',
      address: 'Jl. Sudirman No. 88, Jakarta Selatan',
      nearCampus: null,
      facilities: ['AC', 'WiFi', 'Kamar Mandi Dalam', 'Gym', 'Kolam Renang', 'Parkir Mobil'],
      available: true,
      totalRooms: 20,
      availableRooms: 3,
      image: null,
      ownerId: null,
      rating: 4.8,
      createdAt: new Date().toISOString()
    }
  ];

  const maduraKos = [
    {
      id: uuidv4(),
      name: 'Kos Barokah UTM',
      description: 'Kos putri nyaman dan aman dekat Universitas Trunojoyo Madura. Lingkungan bersih, akses mudah ke kampus hanya 5 menit jalan kaki.',
      type: 'putri',
      price: 500000,
      city: 'Bangkalan',
      address: 'Jl. Raya Telang No. 12, Kamal, Bangkalan, Madura',
      nearCampus: 'Universitas Trunojoyo Madura',
      facilities: ['WiFi', 'Kamar Mandi Luar', 'Dapur Bersama', 'Parkir Motor'],
      available: true,
      totalRooms: 12,
      availableRooms: 6,
      image: null,
      ownerId: null,
      rating: 4.3,
      createdAt: new Date().toISOString()
    },
    {
      id: uuidv4(),
      name: 'Kos Sejahtera Telang',
      description: 'Kos putra strategis sangat dekat UTM. Kamar luas, ventilasi bagus, harga terjangkau untuk mahasiswa.',
      type: 'putra',
      price: 450000,
      city: 'Bangkalan',
      address: 'Jl. Telang Permai No. 8, Kamal, Bangkalan, Madura',
      nearCampus: 'Universitas Trunojoyo Madura',
      facilities: ['WiFi', 'Kamar Mandi Luar', 'Parkir Motor', 'Security 24 Jam'],
      available: true,
      totalRooms: 15,
      availableRooms: 9,
      image: null,
      ownerId: null,
      rating: 4.1,
      createdAt: new Date().toISOString()
    },
    {
      id: uuidv4(),
      name: 'Kos Griya Madura Indah',
      description: 'Kos campur modern dekat UTM dengan fasilitas lengkap. Cocok untuk mahasiswa yang butuh kenyamanan lebih.',
      type: 'campur',
      price: 700000,
      city: 'Bangkalan',
      address: 'Jl. Raya Kamal No. 22, Bangkalan, Madura',
      nearCampus: 'Universitas Trunojoyo Madura',
      facilities: ['AC', 'WiFi', 'Kamar Mandi Dalam', 'Dapur Bersama', 'Parkir Motor', 'CCTV'],
      available: true,
      totalRooms: 10,
      availableRooms: 4,
      image: null,
      ownerId: null,
      rating: 4.6,
      createdAt: new Date().toISOString()
    },
    {
      id: uuidv4(),
      name: 'Kos Putri Melati UTM',
      description: 'Kos khusus putri dekat UTM, suasana kekeluargaan, ibu kos ramah. Lokasi sangat strategis.',
      type: 'putri',
      price: 550000,
      city: 'Bangkalan',
      address: 'Jl. Socah No. 5, Bangkalan, Madura',
      nearCampus: 'Universitas Trunojoyo Madura',
      facilities: ['WiFi', 'Kamar Mandi Dalam', 'Dapur Bersama', 'Laundry'],
      available: true,
      totalRooms: 8,
      availableRooms: 3,
      image: null,
      ownerId: null,
      rating: 4.4,
      createdAt: new Date().toISOString()
    },
    {
      id: uuidv4(),
      name: 'Kos Mahasiswa UTM Budget',
      description: 'Kos paling terjangkau dekat Universitas Trunojoyo. Bersih, aman, dan dekat warung makan mahasiswa.',
      type: 'putra',
      price: 350000,
      city: 'Bangkalan',
      address: 'Jl. Veteran No. 3, Kamal, Bangkalan, Madura',
      nearCampus: 'Universitas Trunojoyo Madura',
      facilities: ['Kamar Mandi Luar', 'Parkir Motor'],
      available: true,
      totalRooms: 20,
      availableRooms: 12,
      image: null,
      ownerId: null,
      rating: 3.9,
      createdAt: new Date().toISOString()
    }
  ];

  db.kos.push(...sampleKos, ...maduraKos);
})();

module.exports = db;
