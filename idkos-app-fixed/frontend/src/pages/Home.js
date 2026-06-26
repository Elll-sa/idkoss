import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';

export default function Home() {
  const navigate = useNavigate();
  const [search, setSearch] = useState('');
  const [type, setType] = useState('semua');

  const handleSearch = (e) => {
    e.preventDefault();
    navigate(`/kos?search=${search}&type=${type}`);
  };

  return (
    <div>
      {/* Hero */}
      <section style={styles.hero}>
        <div className="container" style={styles.heroContent}>
          <h1 style={styles.heroTitle}>
            Temukan Kos Impianmu<br />
            <span style={{ color: '#F97316' }}>di Seluruh Indonesia</span>
          </h1>
          <p style={styles.heroSub}>
            Lebih dari 2.000 listing kos terverifikasi. Cari berdasarkan kampus, kota, atau area perkantoran.
          </p>

          {/* Search bar */}
          <form onSubmit={handleSearch} style={styles.searchForm}>
            <select value={type} onChange={e => setType(e.target.value)} style={styles.select}>
              <option value="semua">Semua Tipe</option>
              <option value="putra">👨 Putra</option>
              <option value="putri">👩 Putri</option>
              <option value="campur">👫 Campur</option>
            </select>
            <input
              value={search}
              onChange={e => setSearch(e.target.value)}
              placeholder="Cari kos, kota, kampus, atau area..."
              style={styles.searchInput}
            />
            <button type="submit" className="btn btn-secondary btn-lg">🔍 Cari Kos</button>
          </form>

          {/* Quick filters */}
          <div style={styles.quickLinks}>
            {['Universitas Indonesia', 'ITB', 'UGM', 'Jakarta Selatan', 'Bandung'].map(q => (
              <button key={q} onClick={() => navigate(`/kos?search=${q}`)} style={styles.quickBtn}>
                {q}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Stats */}
      <section style={styles.statsBar}>
        <div className="container">
          <div style={styles.statsGrid}>
            {[
              { icon: '🏠', num: '2.000+', label: 'Kos Terverifikasi' },
              { icon: '🌆', num: '50+', label: 'Kota di Indonesia' },
              { icon: '👥', num: '10.000+', label: 'Pengguna Aktif' },
              { icon: '⭐', num: '4.8/5', label: 'Rating Platform' },
            ].map(s => (
              <div key={s.label} style={styles.statItem}>
                <span style={{ fontSize: 28 }}>{s.icon}</span>
                <span style={styles.statNum}>{s.num}</span>
                <span style={styles.statLabel}>{s.label}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features */}
      <section style={{ padding: '60px 0', background: 'white' }}>
        <div className="container">
          <h2 style={styles.sectionTitle}>Kenapa Pilih idKos?</h2>
          <div className="grid grid-3" style={{ marginTop: 36 }}>
            {[
              { icon: '✅', title: 'Kos Terverifikasi', desc: 'Setiap kos sudah diverifikasi tim kami. Foto dan deskripsi dijamin akurat.' },
              { icon: '🔍', title: 'Pencarian Mudah', desc: 'Filter berdasarkan harga, fasilitas, tipe, kampus, dan lokasi.' },
              { icon: '📱', title: 'Booking Online', desc: 'Pesan kos langsung dari website tanpa perlu survei dulu.' },
              { icon: '💬', title: 'Chat Pemilik', desc: 'Hubungi pemilik kos langsung untuk tanya-tanya.' },
              { icon: '🏷️', title: 'Iklan Gratis', desc: 'Pemilik kos bisa pasang iklan tanpa biaya apapun.' },
              { icon: '🔒', title: 'Aman & Terpercaya', desc: 'Data pengguna aman dan transaksi terjamin.' },
            ].map(f => (
              <div key={f.title} className="card" style={styles.featureCard}>
                <div style={styles.featureIcon}>{f.icon}</div>
                <h3 style={styles.featureTitle}>{f.title}</h3>
                <p style={styles.featureDesc}>{f.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section style={styles.cta}>
        <div className="container" style={{ textAlign: 'center' }}>
          <h2 style={{ fontSize: 32, color: 'white', marginBottom: 12, fontFamily: 'Plus Jakarta Sans' }}>
            Punya Kos untuk Disewakan?
          </h2>
          <p style={{ color: 'rgba(255,255,255,0.85)', marginBottom: 28, fontSize: 16 }}>
            Daftarkan kos Anda secara gratis dan jangkau ribuan calon penyewa setiap harinya.
          </p>
          <Link to="/register" className="btn btn-lg" style={{ background: 'white', color: '#1B6CA8', fontWeight: 700 }}>
            Daftar Sekarang — Gratis!
          </Link>
        </div>
      </section>
    </div>
  );
}

const styles = {
  hero: { background: 'linear-gradient(135deg, #1B6CA8 0%, #0D4F82 100%)', padding: '70px 0 80px', minHeight: 480 },
  heroContent: { textAlign: 'center' },
  heroTitle: { fontSize: 46, fontWeight: 800, color: 'white', lineHeight: 1.2, marginBottom: 16, fontFamily: 'Plus Jakarta Sans' },
  heroSub: { fontSize: 17, color: 'rgba(255,255,255,0.85)', marginBottom: 36, maxWidth: 540, margin: '0 auto 36px' },
  searchForm: { display: 'flex', gap: 10, maxWidth: 700, margin: '0 auto 20px', flexWrap: 'wrap', justifyContent: 'center' },
  select: { padding: '13px 16px', borderRadius: 8, border: 'none', fontSize: 14, fontWeight: 600, fontFamily: 'Inter', cursor: 'pointer', minWidth: 130 },
  searchInput: { flex: 1, padding: '13px 16px', borderRadius: 8, border: 'none', fontSize: 14, fontFamily: 'Inter', minWidth: 220 },
  quickLinks: { display: 'flex', gap: 8, justifyContent: 'center', flexWrap: 'wrap', marginTop: 16 },
  quickBtn: { padding: '6px 14px', background: 'rgba(255,255,255,0.15)', color: 'white', border: '1px solid rgba(255,255,255,0.3)', borderRadius: 99, fontSize: 13, cursor: 'pointer', fontFamily: 'Inter', transition: 'background 0.2s' },
  statsBar: { background: '#F9FAFB', padding: '36px 0', borderBottom: '1px solid #E5E7EB' },
  statsGrid: { display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 20 },
  statItem: { display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 4 },
  statNum: { fontSize: 28, fontWeight: 800, color: '#1B6CA8', fontFamily: 'Plus Jakarta Sans' },
  statLabel: { fontSize: 13, color: '#6B7280', textAlign: 'center' },
  sectionTitle: { fontSize: 30, textAlign: 'center', fontWeight: 800, color: '#111827' },
  featureCard: { padding: 28, textAlign: 'center' },
  featureIcon: { fontSize: 36, marginBottom: 12 },
  featureTitle: { fontSize: 17, fontWeight: 700, marginBottom: 8, color: '#111827' },
  featureDesc: { fontSize: 14, color: '#6B7280', lineHeight: 1.6 },
  cta: { background: 'linear-gradient(135deg, #F97316 0%, #EA6008 100%)', padding: '70px 0' }
};
