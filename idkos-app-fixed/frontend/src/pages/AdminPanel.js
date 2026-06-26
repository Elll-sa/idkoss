import React, { useState, useEffect } from 'react';
import { api, formatDate } from '../api';
import KosForm from '../components/KosForm';

export default function AdminPanel() {
  const [tab, setTab] = useState('users');
  const [users, setUsers] = useState([]);
  const [bookings, setBookings] = useState([]);
  const [kosList, setKosList] = useState([]);
  const [loading, setLoading] = useState(true);
  const [message, setMessage] = useState('');
  const [editKos, setEditKos] = useState(null); // kos yang sedang diedit

  const loadData = () => {
    setLoading(true);
    Promise.all([api.getUsers(), api.getAllBookings(), api.getKos()])
      .then(([u, b, k]) => {
        setUsers(u.data.users);
        setBookings(b.data.bookings);
        setKosList(k.data.kos);
      })
      .finally(() => setLoading(false));
  };

  useEffect(() => { loadData(); }, []);

  const handleDeleteKos = async (id) => {
    if (!window.confirm('Hapus kos ini?')) return;
    try {
      await api.deleteKos(id);
      setKosList(prev => prev.filter(k => k.id !== id));
      setMessage('✅ Kos dihapus.');
    } catch { setMessage('❌ Gagal menghapus kos.'); }
    setTimeout(() => setMessage(''), 3000);
  };

  const handleDeleteBooking = async (id) => {
    if (!window.confirm('Hapus booking ini?')) return;
    try {
      await api.deleteBooking(id);
      setBookings(prev => prev.filter(b => b.id !== id));
      setMessage('✅ Booking dihapus.');
    } catch { setMessage('❌ Gagal.'); }
    setTimeout(() => setMessage(''), 3000);
  };

  const handleEditSave = () => {
    setEditKos(null);
    setMessage('✅ Kos berhasil diperbarui!');
    loadData();
    setTimeout(() => setMessage(''), 3000);
  };

  const tabs = [
    { key: 'users', label: `👥 Pengguna (${users.length})` },
    { key: 'kos', label: `🏠 Kos (${kosList.length})` },
    { key: 'bookings', label: `📦 Booking (${bookings.length})` },
  ];

  return (
    <div className="page">
      <div className="container">
        <div className="page-header">
          <h1>👑 Admin Panel</h1>
          <p>Kelola semua data platform idKos</p>
        </div>

        {/* Summary */}
        <div className="grid grid-3" style={{ marginBottom: 28 }}>
          {[
            { icon: '👥', label: 'Total Pengguna', value: users.length, color: '#1B6CA8' },
            { icon: '🏠', label: 'Total Kos', value: kosList.length, color: '#16A34A' },
            { icon: '📦', label: 'Total Booking', value: bookings.length, color: '#D97706' },
          ].map(s => (
            <div key={s.label} className="card" style={{ padding: 20, textAlign: 'center' }}>
              <div style={{ fontSize: 28 }}>{s.icon}</div>
              <div style={{ fontSize: 32, fontWeight: 800, color: s.color, fontFamily: 'Plus Jakarta Sans' }}>{s.value}</div>
              <div style={{ fontSize: 13, color: '#6B7280' }}>{s.label}</div>
            </div>
          ))}
        </div>

        {message && <div className={`alert ${message.startsWith('✅') ? 'alert-success' : 'alert-error'}`}>{message}</div>}

        {/* Tabs */}
        <div style={styles.tabs}>
          {tabs.map(t => (
            <button key={t.key} onClick={() => setTab(t.key)}
              style={{ ...styles.tab, ...(tab === t.key ? styles.tabActive : {}) }}>
              {t.label}
            </button>
          ))}
        </div>

        {loading ? (
          <div style={{ display: 'flex', justifyContent: 'center', padding: 60 }}><div className="spinner"></div></div>
        ) : (
          <div className="table-wrapper">
            {tab === 'users' && (
              <table>
                <thead><tr>
                  <th>Nama</th><th>Email</th><th>Role</th><th>HP</th><th>Bergabung</th>
                </tr></thead>
                <tbody>
                  {users.map(u => (
                    <tr key={u.id}>
                      <td style={{ fontWeight: 600 }}>{u.name}</td>
                      <td>{u.email}</td>
                      <td><span className={`badge ${u.role === 'admin' ? 'badge-red' : u.role === 'pemilik' ? 'badge-blue' : 'badge-green'}`}>{u.role}</span></td>
                      <td>{u.phone || '-'}</td>
                      <td>{formatDate(u.createdAt)}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            )}

            {tab === 'kos' && (
              <table>
                <thead><tr>
                  <th>Foto</th><th>Nama Kos</th><th>Tipe</th><th>Kota</th><th>Harga</th><th>Kamar</th><th>GPS</th><th>Aksi</th>
                </tr></thead>
                <tbody>
                  {kosList.map(k => (
                    <tr key={k.id}>
                      <td>
                        {k.image ? (
                          <img
                            src={`http://localhost:5000${k.image}`}
                            alt={k.name}
                            style={{ width: 52, height: 40, objectFit: 'cover', borderRadius: 6 }}
                          />
                        ) : (
                          <div style={{ width: 52, height: 40, background: '#F3F4F6', borderRadius: 6, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 18 }}>🏠</div>
                        )}
                      </td>
                      <td style={{ fontWeight: 600 }}>{k.name}</td>
                      <td><span className={`badge ${k.type === 'putra' ? 'badge-blue' : k.type === 'putri' ? 'badge-orange' : 'badge-green'}`}>{k.type}</span></td>
                      <td>{k.city}</td>
                      <td>Rp {k.price.toLocaleString('id-ID')}</td>
                      <td>{k.availableRooms}/{k.totalRooms}</td>
                      <td>
                        {k.latitude && k.longitude ? (
                          <a
                            href={`https://www.google.com/maps?q=${k.latitude},${k.longitude}`}
                            target="_blank"
                            rel="noopener noreferrer"
                            style={{ color: '#1B6CA8', fontSize: 13, fontWeight: 600, textDecoration: 'none' }}
                          >
                            📍 Lihat
                          </a>
                        ) : (
                          <span style={{ color: '#9CA3AF', fontSize: 12 }}>–</span>
                        )}
                      </td>
                      <td>
                        <div style={{ display: 'flex', gap: 6 }}>
                          <button
                            onClick={() => setEditKos(k)}
                            className="btn btn-outline btn-sm"
                          >✏️ Edit</button>
                          <button
                            onClick={() => handleDeleteKos(k.id)}
                            className="btn btn-danger btn-sm"
                          >Hapus</button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            )}

            {tab === 'bookings' && (
              <table>
                <thead><tr>
                  <th>Nama Kos</th><th>Check In</th><th>Durasi</th><th>Total</th><th>Status</th><th>Aksi</th>
                </tr></thead>
                <tbody>
                  {bookings.map(b => (
                    <tr key={b.id}>
                      <td style={{ fontWeight: 600 }}>{b.kosName}</td>
                      <td>{new Date(b.checkIn).toLocaleDateString('id-ID')}</td>
                      <td>{b.duration} bln</td>
                      <td>Rp {b.totalPrice.toLocaleString('id-ID')}</td>
                      <td><span className={`badge badge-${b.status === 'confirmed' ? 'green' : b.status === 'pending' ? 'orange' : 'red'}`}>{b.status}</span></td>
                      <td>
                        <button onClick={() => handleDeleteBooking(b.id)} className="btn btn-danger btn-sm">Hapus</button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            )}
          </div>
        )}
      </div>

      {/* Modal Edit Kos */}
      {editKos && (
        <KosForm
          kos={editKos}
          onClose={() => setEditKos(null)}
          onSave={handleEditSave}
        />
      )}
    </div>
  );
}

const styles = {
  tabs: { display: 'flex', gap: 4, marginBottom: 20, borderBottom: '2px solid #E5E7EB', paddingBottom: 0 },
  tab: { padding: '10px 20px', background: 'none', border: 'none', cursor: 'pointer', fontSize: 14, fontWeight: 600, color: '#6B7280', borderBottom: '2px solid transparent', marginBottom: -2, fontFamily: 'Plus Jakarta Sans', transition: 'all 0.2s' },
  tabActive: { color: '#1B6CA8', borderBottomColor: '#1B6CA8' }
};
