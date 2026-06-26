import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { api, formatRupiah, formatDate } from '../api';
import { useAuth } from '../context/AuthContext';

export default function KosDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { user } = useAuth();
  const [kos, setKos] = useState(null);
  const [loading, setLoading] = useState(true);
  const [booking, setBooking] = useState({ checkIn: '', duration: 1, notes: '' });
  const [bookingLoading, setBookingLoading] = useState(false);
  const [message, setMessage] = useState({ type: '', text: '' });

  useEffect(() => {
    api.getKosById(id)
      .then(res => setKos(res.data.kos))
      .catch(() => navigate('/kos'))
      .finally(() => setLoading(false));
  }, [id]);

  const handleBook = async (e) => {
    e.preventDefault();
    if (!user) return navigate('/login');
    setBookingLoading(true);
    setMessage({ type: '', text: '' });
    try {
      await api.createBooking({ kosId: id, ...booking });
      setMessage({ type: 'success', text: '✅ Pemesanan berhasil! Cek halaman "Booking Saya".' });
      setBooking({ checkIn: '', duration: 1, notes: '' });
    } catch (err) {
      setMessage({ type: 'error', text: err.response?.data?.message || 'Pemesanan gagal.' });
    } finally {
      setBookingLoading(false);
    }
  };

  const totalPrice = kos ? kos.price * Number(booking.duration) : 0;

  if (loading) return <div className="loading-screen"><div className="spinner"></div></div>;
  if (!kos) return null;

  const TYPE_LABELS = { putra: '👨 Putra', putri: '👩 Putri', campur: '👫 Campur' };

  const hasGPS = kos.latitude && kos.longitude;
  const mapsUrl = hasGPS ? `https://www.google.com/maps?q=${kos.latitude},${kos.longitude}` : null;
  const mapsEmbedUrl = hasGPS
    ? `https://maps.google.com/maps?q=${kos.latitude},${kos.longitude}&output=embed`
    : null;

  return (
    <div className="page">
      <div className="container">
        <button onClick={() => navigate('/kos')} className="btn btn-outline btn-sm" style={{ marginBottom: 20 }}>
          ← Kembali ke Daftar Kos
        </button>

        <div style={styles.layout}>
          {/* Left: Kos Info */}
          <div style={styles.main}>
            {/* Image */}
            <div style={styles.imageBox}>
              {kos.image ? (
                <img src={`http://localhost:5000${kos.image}`} alt={kos.name} style={styles.image} />
              ) : (
                <div style={styles.imagePlaceholder}>🏠</div>
              )}
            </div>

            <div style={styles.infoCard}>
              <div style={{ display: 'flex', justifyContent: 'space-between', flexWrap: 'wrap', gap: 10, marginBottom: 16 }}>
                <div>
                  <span className={`badge ${kos.type === 'putra' ? 'badge-blue' : kos.type === 'putri' ? 'badge-orange' : 'badge-green'}`}>
                    {TYPE_LABELS[kos.type]}
                  </span>
                </div>
                <div style={{ textAlign: 'right' }}>
                  <p style={styles.price}>{formatRupiah(kos.price)}<span style={{ fontSize: 14, fontWeight: 400, color: '#6B7280' }}>/bulan</span></p>
                  <p style={{ fontSize: 13, color: kos.availableRooms > 0 ? '#16A34A' : '#DC2626' }}>
                    {kos.availableRooms > 0 ? `✅ ${kos.availableRooms} kamar tersedia dari ${kos.totalRooms}` : '❌ Semua kamar penuh'}
                  </p>
                </div>
              </div>

              <h1 style={styles.name}>{kos.name}</h1>
              <p style={styles.address}>📍 {kos.address}, {kos.city}</p>
              {kos.nearCampus && <p style={styles.campus}>🎓 Dekat: {kos.nearCampus}</p>}
              <p style={styles.rating}>⭐ {kos.rating} · Ditambahkan {formatDate(kos.createdAt)}</p>

              <hr style={{ margin: '20px 0', border: 'none', borderTop: '1px solid #E5E7EB' }} />

              <h3 style={styles.sectionTitle}>Deskripsi</h3>
              <p style={styles.desc}>{kos.description || 'Tidak ada deskripsi.'}</p>

              <hr style={{ margin: '20px 0', border: 'none', borderTop: '1px solid #E5E7EB' }} />

              <h3 style={styles.sectionTitle}>Fasilitas</h3>
              <div style={styles.facilities}>
                {(kos.facilities || []).map(f => (
                  <span key={f} className="badge badge-blue" style={{ fontSize: 13 }}>✔️ {f}</span>
                ))}
                {(!kos.facilities || kos.facilities.length === 0) && <p style={{ color: '#6B7280' }}>Tidak ada fasilitas yang tercantum.</p>}
              </div>

              {/* GPS / Maps Section */}
              {hasGPS && (
                <>
                  <hr style={{ margin: '20px 0', border: 'none', borderTop: '1px solid #E5E7EB' }} />
                  <h3 style={styles.sectionTitle}>📍 Lokasi di Peta</h3>
                  <div style={styles.mapContainer}>
                    <iframe
                      title="Lokasi Kos"
                      src={mapsEmbedUrl}
                      style={styles.mapIframe}
                      frameBorder="0"
                      allowFullScreen
                      loading="lazy"
                    />
                  </div>
                  <a
                    href={mapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn btn-outline btn-sm"
                    style={{ marginTop: 10, display: 'inline-flex', alignItems: 'center', gap: 6 }}
                  >
                    🗺️ Buka di Google Maps
                  </a>
                </>
              )}
            </div>
          </div>

          {/* Right: Booking Form */}
          <div style={styles.sidebar}>
            <div style={styles.bookingCard}>
              <h3 style={{ fontFamily: 'Plus Jakarta Sans', marginBottom: 16, color: '#111827' }}>📋 Pesan Kamar Ini</h3>

              {message.text && (
                <div className={`alert ${message.type === 'success' ? 'alert-success' : 'alert-error'}`}>
                  {message.text}
                </div>
              )}

              {!kos.available || kos.availableRooms < 1 ? (
                <div className="alert alert-error">Maaf, kos ini sudah penuh.</div>
              ) : (
                <form onSubmit={handleBook}>
                  <div className="form-group">
                    <label>Tanggal Masuk</label>
                    <input type="date" value={booking.checkIn}
                      min={new Date().toISOString().split('T')[0]}
                      onChange={e => setBooking(p => ({ ...p, checkIn: e.target.value }))}
                      className="form-control" required />
                  </div>
                  <div className="form-group">
                    <label>Durasi (Bulan)</label>
                    <select value={booking.duration} onChange={e => setBooking(p => ({ ...p, duration: e.target.value }))} className="form-control">
                      {[1,2,3,6,12].map(d => <option key={d} value={d}>{d} bulan</option>)}
                    </select>
                  </div>
                  <div className="form-group">
                    <label>Catatan (Opsional)</label>
                    <textarea value={booking.notes} onChange={e => setBooking(p => ({ ...p, notes: e.target.value }))}
                      className="form-control" placeholder="Pesan atau pertanyaan untuk pemilik..." rows={3} />
                  </div>

                  {/* Price summary */}
                  <div style={styles.priceSummary}>
                    <div style={styles.priceRow}><span>Harga/bulan</span><span>{formatRupiah(kos.price)}</span></div>
                    <div style={styles.priceRow}><span>Durasi</span><span>{booking.duration} bulan</span></div>
                    <hr style={{ margin: '8px 0', border: 'none', borderTop: '1px dashed #D1D5DB' }} />
                    <div style={{ ...styles.priceRow, fontWeight: 700, color: '#1B6CA8', fontSize: 16 }}>
                      <span>Total</span><span>{formatRupiah(totalPrice)}</span>
                    </div>
                  </div>

                  <button type="submit" className="btn btn-primary btn-lg" style={{ width: '100%' }} disabled={bookingLoading}>
                    {!user ? '🔐 Login untuk Memesan' : bookingLoading ? '⏳ Memproses...' : '✅ Pesan Sekarang'}
                  </button>
                  {!user && <p style={{ fontSize: 12, color: '#6B7280', marginTop: 8, textAlign: 'center' }}>Anda perlu masuk terlebih dahulu</p>}
                </form>
              )}
            </div>

            {/* GPS Quick Link di sidebar */}
            {hasGPS && (
              <div style={styles.gpsCard}>
                <p style={{ fontSize: 13, fontWeight: 600, color: '#374151', marginBottom: 8 }}>📍 Koordinat GPS</p>
                <p style={{ fontSize: 12, color: '#6B7280', marginBottom: 10 }}>
                  {Number(kos.latitude).toFixed(6)}, {Number(kos.longitude).toFixed(6)}
                </p>
                <a
                  href={mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-outline btn-sm"
                  style={{ width: '100%', textAlign: 'center', display: 'block' }}
                >
                  🗺️ Navigasi ke Kos Ini
                </a>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

const styles = {
  layout: { display: 'grid', gridTemplateColumns: '1fr 360px', gap: 28, alignItems: 'start' },
  main: {},
  sidebar: { position: 'sticky', top: 88, display: 'flex', flexDirection: 'column', gap: 16 },
  imageBox: { height: 340, background: '#EFF6FF', borderRadius: 12, overflow: 'hidden', marginBottom: 20 },
  image: { width: '100%', height: '100%', objectFit: 'cover' },
  imagePlaceholder: { display: 'flex', alignItems: 'center', justifyContent: 'center', height: '100%', fontSize: 80 },
  infoCard: { background: 'white', borderRadius: 12, padding: 24, border: '1px solid #E5E7EB' },
  name: { fontSize: 26, fontWeight: 800, fontFamily: 'Plus Jakarta Sans', color: '#111827', marginBottom: 8 },
  address: { fontSize: 14, color: '#6B7280', marginBottom: 4 },
  campus: { fontSize: 14, color: '#1B6CA8', fontWeight: 600, marginBottom: 4 },
  rating: { fontSize: 14, color: '#D97706', marginBottom: 0 },
  price: { fontSize: 28, fontWeight: 800, color: '#1B6CA8', fontFamily: 'Plus Jakarta Sans' },
  sectionTitle: { fontSize: 16, fontWeight: 700, marginBottom: 12, color: '#374151' },
  desc: { fontSize: 14, color: '#6B7280', lineHeight: 1.8 },
  facilities: { display: 'flex', flexWrap: 'wrap', gap: 8 },
  bookingCard: { background: 'white', borderRadius: 12, padding: 24, border: '2px solid #E5E7EB', boxShadow: '0 4px 20px rgba(0,0,0,0.08)' },
  gpsCard: { background: '#EFF6FF', borderRadius: 12, padding: 16, border: '1px solid #BFDBFE' },
  priceSummary: { background: '#F9FAFB', borderRadius: 8, padding: '14px 16px', marginBottom: 16 },
  priceRow: { display: 'flex', justifyContent: 'space-between', fontSize: 14, padding: '3px 0', color: '#374151' },
  mapContainer: { borderRadius: 10, overflow: 'hidden', border: '1px solid #E5E7EB' },
  mapIframe: { width: '100%', height: 280, display: 'block' },
};
