import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { api, formatRupiah } from '../api';

export default function Dashboard() {
  const { user } = useAuth();
  const [stats, setStats] = useState({ totalKos: 0, myKos: 0, bookings: 0, pendingBookings: 0 });
  const [recentBookings, setRecentBookings] = useState([]);

  useEffect(() => {
    Promise.all([api.getKos(), api.getMyBookings()]).then(([kosRes, bookRes]) => {
      const allKos = kosRes.data.kos;
      const myKos = allKos.filter(k => k.ownerId === user.id);
      const bookings = bookRes.data.bookings;
      setStats({
        totalKos: allKos.length,
        myKos: myKos.length,
        bookings: bookings.length,
        pendingBookings: bookings.filter(b => b.status === 'pending').length
      });
      setRecentBookings(bookings.slice(0, 5));
    }).catch(() => {});
  }, [user.id]);

  const STATUS_BADGE = {
    pending: 'badge-orange',
    confirmed: 'badge-green',
    cancelled: 'badge-red',
    completed: 'badge-blue'
  };

  return (
    <div className="page">
      <div className="container">
        <div className="page-header">
          <h1>👋 Selamat datang, {user.name}!</h1>
          <p>Kelola kos dan pemesanan Anda dari sini</p>
        </div>

        {/* Role badge */}
        <div style={{ marginBottom: 24 }}>
          <span className={`badge ${user.role === 'admin' ? 'badge-red' : user.role === 'pemilik' ? 'badge-blue' : 'badge-green'}`} style={{ fontSize: 13 }}>
            {user.role === 'admin' ? '👑 Admin' : user.role === 'pemilik' ? '🏠 Pemilik Kos' : '🔍 Pencari Kos'}
          </span>
          <span style={{ fontSize: 13, color: '#6B7280', marginLeft: 10 }}>{user.email}</span>
        </div>

        {/* Stats */}
        <div className="grid grid-4" style={{ marginBottom: 32 }}>
          {[
            { icon: '🏠', label: 'Total Kos', value: stats.totalKos, color: '#1B6CA8', link: '/kos' },
            { icon: '📋', label: 'Kos Saya', value: stats.myKos, color: '#16A34A', link: '/manage-kos' },
            { icon: '📦', label: 'Booking Saya', value: stats.bookings, color: '#D97706', link: '/my-bookings' },
            { icon: '⏳', label: 'Menunggu', value: stats.pendingBookings, color: '#DC2626', link: '/my-bookings' },
          ].map(s => (
            <Link to={s.link} key={s.label} className="card" style={styles.statCard}>
              <div style={{ fontSize: 32, marginBottom: 8 }}>{s.icon}</div>
              <div style={{ ...styles.statNum, color: s.color }}>{s.value}</div>
              <div style={styles.statLabel}>{s.label}</div>
            </Link>
          ))}
        </div>

        {/* Quick Actions */}
        <div className="card" style={{ marginBottom: 28, padding: 24 }}>
          <h3 style={styles.sectionTitle}>⚡ Aksi Cepat</h3>
          <div style={styles.quickActions}>
            <Link to="/kos" className="btn btn-primary">🔍 Cari Kos</Link>
            <Link to="/manage-kos" className="btn btn-outline">➕ Tambah Kos</Link>
            <Link to="/my-bookings" className="btn btn-outline">📋 Booking Saya</Link>
            <Link to="/profile" className="btn btn-outline">👤 Edit Profil</Link>
            {user.role === 'admin' && <Link to="/admin" className="btn btn-secondary">👑 Admin Panel</Link>}
          </div>
        </div>

        {/* Recent Bookings */}
        <div className="card">
          <div style={{ padding: '20px 24px', borderBottom: '1px solid #E5E7EB', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <h3 style={{ fontFamily: 'Plus Jakarta Sans', fontSize: 17 }}>📦 Booking Terbaru</h3>
            <Link to="/my-bookings" style={{ fontSize: 13, color: '#1B6CA8', fontWeight: 600 }}>Lihat semua →</Link>
          </div>
          {recentBookings.length === 0 ? (
            <div style={{ padding: '40px', textAlign: 'center', color: '#6B7280' }}>
              <p>Belum ada booking. <Link to="/kos" style={{ color: '#1B6CA8' }}>Cari kos sekarang →</Link></p>
            </div>
          ) : (
            <div className="table-wrapper">
              <table>
                <thead><tr>
                  <th>Nama Kos</th>
                  <th>Check In</th>
                  <th>Durasi</th>
                  <th>Total</th>
                  <th>Status</th>
                </tr></thead>
                <tbody>
                  {recentBookings.map(b => (
                    <tr key={b.id}>
                      <td style={{ fontWeight: 600 }}>{b.kosName}</td>
                      <td>{new Date(b.checkIn).toLocaleDateString('id-ID')}</td>
                      <td>{b.duration} bln</td>
                      <td style={{ color: '#1B6CA8', fontWeight: 700 }}>{formatRupiah(b.totalPrice)}</td>
                      <td><span className={`badge ${STATUS_BADGE[b.status] || 'badge-gray'}`}>{b.status}</span></td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

const styles = {
  statCard: { padding: '24px 20px', textAlign: 'center', display: 'block', textDecoration: 'none' },
  statNum: { fontSize: 32, fontWeight: 800, fontFamily: 'Plus Jakarta Sans' },
  statLabel: { fontSize: 13, color: '#6B7280', marginTop: 4 },
  sectionTitle: { fontFamily: 'Plus Jakarta Sans', fontSize: 17, marginBottom: 16 },
  quickActions: { display: 'flex', gap: 10, flexWrap: 'wrap' }
};
