import React, { useState, useEffect } from 'react';
import { api, formatRupiah, formatDate } from '../api';
import { useAuth } from '../context/AuthContext';

const STATUS_BADGE = { pending: 'badge-orange', confirmed: 'badge-green', cancelled: 'badge-red', completed: 'badge-blue' };
const STATUS_LABEL = { pending: '⏳ Menunggu', confirmed: '✅ Dikonfirmasi', cancelled: '❌ Dibatalkan', completed: '🏁 Selesai' };

export default function MyBookings() {
  const { user } = useAuth();
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [message, setMessage] = useState('');

  useEffect(() => { fetchBookings(); }, []);

  const fetchBookings = async () => {
    setLoading(true);
    try {
      const res = user.role === 'admin' ? await api.getAllBookings() : await api.getMyBookings();
      setBookings(res.data.bookings);
    } finally {
      setLoading(false);
    }
  };

  const handleCancel = async (id) => {
    if (!window.confirm('Yakin ingin membatalkan booking ini?')) return;
    try {
      await api.updateBookingStatus(id, { status: 'cancelled' });
      setMessage('✅ Booking berhasil dibatalkan.');
      fetchBookings();
    } catch (err) {
      setMessage('❌ ' + (err.response?.data?.message || 'Gagal membatalkan.'));
    }
    setTimeout(() => setMessage(''), 3000);
  };

  const handleUpdateStatus = async (id, status) => {
    try {
      await api.updateBookingStatus(id, { status });
      setMessage('✅ Status berhasil diperbarui.');
      fetchBookings();
    } catch (err) {
      setMessage('❌ Gagal memperbarui status.');
    }
    setTimeout(() => setMessage(''), 3000);
  };

  return (
    <div className="page">
      <div className="container">
        <div className="page-header">
          <h1>📦 {user.role === 'admin' ? 'Semua Booking' : 'Booking Saya'}</h1>
          <p>Riwayat dan status pemesanan kos Anda</p>
        </div>

        {message && <div className={`alert ${message.startsWith('✅') ? 'alert-success' : 'alert-error'}`}>{message}</div>}

        {loading ? (
          <div style={{ display: 'flex', justifyContent: 'center', padding: 60 }}><div className="spinner"></div></div>
        ) : bookings.length === 0 ? (
          <div style={{ textAlign: 'center', padding: '80px 20px', color: '#6B7280' }}>
            <span style={{ fontSize: 64 }}>📭</span>
            <h3>Belum ada booking</h3>
            <p>Mulai cari dan pesan kos impian Anda!</p>
          </div>
        ) : (
          <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
            {bookings.map(b => (
              <div key={b.id} className="card" style={styles.bookingCard}>
                <div style={styles.bookingHeader}>
                  <div>
                    <h3 style={styles.kosName}>{b.kosName}</h3>
                    <p style={styles.kosAddr}>📍 {b.kosAddress}</p>
                  </div>
                  <span className={`badge ${STATUS_BADGE[b.status] || 'badge-gray'}`} style={{ fontSize: 13 }}>
                    {STATUS_LABEL[b.status] || b.status}
                  </span>
                </div>

                <div style={styles.bookingDetails}>
                  <div style={styles.detailItem}>
                    <span style={styles.detailLabel}>Check In</span>
                    <span style={styles.detailValue}>{formatDate(b.checkIn)}</span>
                  </div>
                  <div style={styles.detailItem}>
                    <span style={styles.detailLabel}>Check Out</span>
                    <span style={styles.detailValue}>{formatDate(b.checkOut)}</span>
                  </div>
                  <div style={styles.detailItem}>
                    <span style={styles.detailLabel}>Durasi</span>
                    <span style={styles.detailValue}>{b.duration} bulan</span>
                  </div>
                  <div style={styles.detailItem}>
                    <span style={styles.detailLabel}>Total Biaya</span>
                    <span style={{ ...styles.detailValue, color: '#1B6CA8', fontWeight: 800, fontSize: 18 }}>{formatRupiah(b.totalPrice)}</span>
                  </div>
                  <div style={styles.detailItem}>
                    <span style={styles.detailLabel}>Pembayaran</span>
                    <span className={`badge ${b.paymentStatus === 'paid' ? 'badge-green' : 'badge-orange'}`}>
                      {b.paymentStatus === 'paid' ? '✅ Lunas' : '⏳ Belum Bayar'}
                    </span>
                  </div>
                </div>

                {b.notes && (
                  <div style={styles.notes}>
                    <span style={styles.detailLabel}>Catatan:</span> {b.notes}
                  </div>
                )}

                <div style={styles.bookingActions}>
                  {b.status === 'pending' && b.userId === user.id && (
                    <button onClick={() => handleCancel(b.id)} className="btn btn-danger btn-sm">❌ Batalkan</button>
                  )}
                  {user.role === 'admin' && (
                    <>
                      {b.status === 'pending' && (
                        <button onClick={() => handleUpdateStatus(b.id, 'confirmed')} className="btn btn-primary btn-sm">✅ Konfirmasi</button>
                      )}
                      {b.status !== 'cancelled' && (
                        <button onClick={() => handleUpdateStatus(b.id, 'cancelled')} className="btn btn-danger btn-sm">❌ Batalkan</button>
                      )}
                      {b.status === 'confirmed' && (
                        <button onClick={() => handleUpdateStatus(b.id, 'completed')} className="btn btn-outline btn-sm">🏁 Selesai</button>
                      )}
                      <button onClick={() => handleUpdateStatus(b.id, 'paid')} className="btn btn-outline btn-sm">💰 Mark Paid</button>
                    </>
                  )}
                  <span style={{ fontSize: 12, color: '#9CA3AF', marginLeft: 'auto' }}>
                    Dipesan: {formatDate(b.createdAt)}
                  </span>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

const styles = {
  bookingCard: { padding: 0, overflow: 'hidden' },
  bookingHeader: { display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', padding: '20px 24px', borderBottom: '1px solid #F3F4F6', flexWrap: 'wrap', gap: 10 },
  kosName: { fontSize: 17, fontWeight: 700, fontFamily: 'Plus Jakarta Sans', color: '#111827' },
  kosAddr: { fontSize: 13, color: '#6B7280', marginTop: 4 },
  bookingDetails: { display: 'flex', flexWrap: 'wrap', gap: 20, padding: '16px 24px', background: '#F9FAFB' },
  detailItem: { display: 'flex', flexDirection: 'column', gap: 3 },
  detailLabel: { fontSize: 11, fontWeight: 700, color: '#9CA3AF', textTransform: 'uppercase', letterSpacing: '0.05em' },
  detailValue: { fontSize: 14, fontWeight: 600, color: '#111827' },
  notes: { padding: '12px 24px', fontSize: 13, color: '#6B7280', background: '#FFFBEB', borderTop: '1px solid #FDE68A' },
  bookingActions: { display: 'flex', gap: 8, padding: '14px 24px', alignItems: 'center', borderTop: '1px solid #F3F4F6', flexWrap: 'wrap' }
};
