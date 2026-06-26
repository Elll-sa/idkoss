# 🏠 idKos - Platform Pencari Kos Online

> Referensi: [idkos.com](https://idkos.com) | Framework: React.js + Node.js/Express

## 📋 Deskripsi Proyek

**idKos** adalah platform pencari kos online berbasis web yang menghubungkan pemilik kos dengan pencari kos di seluruh Indonesia. Dibuat sebagai tugas pemrograman menggunakan framework **React.js** (frontend) dan **Node.js + Express** (backend).

---

## ✅ Fitur yang Diimplementasikan

### Wajib
| Fitur | Keterangan |
|-------|-----------|
| **Login & Register** | Autentikasi JWT dengan 3 role: admin, pemilik, pencari |
| **CRUD Data Kos** | Create, Read, Update, Delete data kos lengkap |
| **CRUD Booking** | Sistem pemesanan kamar kos dengan status tracking |
| **Main Function** | Pencarian & filter kos berdasarkan tipe, kota, harga, kampus |

### Bonus
| Fitur | Keterangan |
|-------|-----------|
| **Upload Foto** | Upload gambar kos menggunakan Multer (maks 5MB) |
| **Admin Panel** | Dashboard admin untuk kelola user, kos, dan booking |

---

## 🛠️ Teknologi

| Layer | Teknologi |
|-------|-----------|
| Frontend | React.js 18, React Router DOM v6, Axios |
| Backend | Node.js, Express.js |
| Auth | JWT (jsonwebtoken) + bcryptjs |
| Upload | Multer |
| Storage | In-memory (bisa diganti PostgreSQL/MongoDB) |

---

## 📁 Struktur Folder

```
idkos-app/
├── backend/
│   ├── middleware/
│   │   └── auth.js          # JWT middleware
│   ├── routes/
│   │   ├── auth.js          # Login, Register, Profile
│   │   ├── kos.js           # CRUD Kos
│   │   ├── booking.js       # CRUD Booking
│   │   └── upload.js        # Upload gambar
│   ├── uploads/             # Folder penyimpanan gambar
│   ├── database.js          # In-memory database + seed data
│   └── server.js            # Entry point Express
│
└── frontend/
    ├── public/
    │   └── index.html
    └── src/
        ├── components/
        │   ├── Navbar.js    # Navigasi
        │   ├── KosCard.js   # Card tampilan kos
        │   └── KosForm.js   # Form CRUD kos + upload
        ├── context/
        │   └── AuthContext.js  # Global auth state
        ├── pages/
        │   ├── Home.js        # Landing page
        │   ├── Login.js       # Halaman login
        │   ├── Register.js    # Halaman daftar
        │   ├── KosList.js     # Daftar & pencarian kos
        │   ├── KosDetail.js   # Detail kos + booking
        │   ├── Dashboard.js   # Dashboard user
        │   ├── ManageKos.js   # Kelola kos (CRUD)
        │   ├── MyBookings.js  # Riwayat booking
        │   ├── Profile.js     # Edit profil
        │   └── AdminPanel.js  # Panel admin
        ├── api.js             # API service helper
        ├── App.js             # Router utama
        └── App.css            # Global styles
```

---

## 🚀 Cara Menjalankan

### Prasyarat
- Node.js v18+ 
- npm v9+

### 1. Clone / Download Project

```bash
cd idkos-app
```

### 2. Jalankan Backend

```bash
cd backend
npm install
npm run dev
# Server berjalan di http://localhost:5000
```

### 3. Jalankan Frontend (terminal baru)

```bash
cd frontend
npm install
npm start
# Buka http://localhost:3000
```

---

## 🔐 Akun Demo

| Role | Email | Password |
|------|-------|----------|
| Admin | admin@idkos.com | admin123 |
| User | Daftar sendiri | - |

---

## 🌐 API Endpoints

### Auth
| Method | Endpoint | Deskripsi |
|--------|----------|-----------|
| POST | `/api/auth/register` | Daftar akun baru |
| POST | `/api/auth/login` | Login |
| GET | `/api/auth/profile` | Lihat profil (auth) |
| PUT | `/api/auth/profile` | Update profil (auth) |
| GET | `/api/auth/users` | Semua user (admin) |

### Kos
| Method | Endpoint | Deskripsi |
|--------|----------|-----------|
| GET | `/api/kos` | Daftar kos + filter |
| GET | `/api/kos/:id` | Detail kos |
| POST | `/api/kos` | Tambah kos (auth) |
| PUT | `/api/kos/:id` | Edit kos (auth) |
| DELETE | `/api/kos/:id` | Hapus kos (auth) |

### Booking
| Method | Endpoint | Deskripsi |
|--------|----------|-----------|
| POST | `/api/booking` | Buat booking (auth) |
| GET | `/api/booking/my` | Booking saya (auth) |
| GET | `/api/booking` | Semua booking (admin) |
| PUT | `/api/booking/:id/status` | Update status |
| DELETE | `/api/booking/:id` | Hapus booking |

### Upload (Bonus)
| Method | Endpoint | Deskripsi |
|--------|----------|-----------|
| POST | `/api/upload/image` | Upload foto kos (auth) |

---

## 🌍 Deployment (Bonus Hosting)

### Frontend → Vercel
```bash
cd frontend
npm run build
# Deploy folder build ke Vercel / Netlify
```

### Backend → Railway / Render
```bash
# Set environment variable:
# JWT_SECRET=your_secret_key
# PORT=5000

# Push ke GitHub → connect ke Railway/Render
```

### Environment Variables (.env)
```
# Backend
PORT=5000
JWT_SECRET=idkos_super_secret_2024

# Frontend
REACT_APP_API_URL=https://your-backend-url.railway.app/api
```

---

## 👥 Tim Pengembang

| Nama | NIM | Tugas |
|------|-----|-------|
| [Nama Anda] | [NIM] | Full Stack Development |

---

## 📸 Screenshot

- Landing Page dengan hero search
- Daftar kos dengan filter
- Detail kos dan form booking  
- Dashboard user
- Admin panel

---

*Dibuat untuk memenuhi tugas mata kuliah Pemrograman Web*
