import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext';

export default function Profile() {
  const { user, updateProfile } = useAuth();
  const [form, setForm] = useState({ name: user.name, phone: user.phone || '', password: '', confirmPassword: '' });
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState({ type: '', text: '' });

  const handleChange = e => setForm(prev => ({ ...prev, [e.target.name]: e.target.value }));

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (form.password && form.password !== form.confirmPassword) {
      return setMessage({ type: 'error', text: 'Konfirmasi password tidak cocok.' });
    }
    setLoading(true);
    setMessage({ type: '', text: '' });
    try {
      const data = { name: form.name, phone: form.phone };
      if (form.password) data.password = form.password;
      await updateProfile(data);
      setMessage({ type: 'success', text: '✅ Profil berhasil diperbarui!' });
      setForm(prev => ({ ...prev, password: '', confirmPassword: '' }));
    } catch (err) {
      setMessage({ type: 'error', text: err.response?.data?.message || 'Gagal memperbarui profil.' });
    } finally {
      setLoading(false);
    }
  };

  const ROLE_LABEL = { admin: '👑 Admin', pemilik: '🏠 Pemilik Kos', pencari: '🔍 Pencari Kos' };

  return (
    <div className="page">
      <div className="container" style={{ maxWidth: 600 }}>
        <div className="page-header">
          <h1>👤 Profil Saya</h1>
          <p>Perbarui informasi akun Anda</p>
        </div>

        {/* Profile Card */}
        <div className="card" style={styles.profileCard}>
          <div style={styles.avatar}>
            <span style={{ fontSize: 48 }}>👤</span>
          </div>
          <div style={styles.profileInfo}>
            <h2 style={{ fontFamily: 'Plus Jakarta Sans', fontSize: 22 }}>{user.name}</h2>
            <p style={{ color: '#6B7280' }}>{user.email}</p>
            <span className={`badge ${user.role === 'admin' ? 'badge-red' : user.role === 'pemilik' ? 'badge-blue' : 'badge-green'}`}>
              {ROLE_LABEL[user.role]}
            </span>
          </div>
        </div>

        {/* Edit Form */}
        <div className="card" style={{ padding: 28, marginTop: 20 }}>
          <h3 style={{ fontFamily: 'Plus Jakarta Sans', marginBottom: 20 }}>✏️ Edit Profil</h3>

          {message.text && (
            <div className={`alert ${message.type === 'success' ? 'alert-success' : 'alert-error'}`}>
              {message.text}
            </div>
          )}

          <form onSubmit={handleSubmit}>
            <div className="form-group">
              <label>Nama Lengkap</label>
              <input name="name" value={form.name} onChange={handleChange} className="form-control" required />
            </div>
            <div className="form-group">
              <label>Email</label>
              <input value={user.email} className="form-control" disabled style={{ background: '#F3F4F6', cursor: 'not-allowed' }} />
              <p style={{ fontSize: 12, color: '#9CA3AF', marginTop: 4 }}>Email tidak dapat diubah</p>
            </div>
            <div className="form-group">
              <label>Nomor HP</label>
              <input name="phone" value={form.phone} onChange={handleChange} className="form-control" placeholder="08xxxxxxxxxx" />
            </div>

            <hr style={{ margin: '20px 0', border: 'none', borderTop: '1px solid #E5E7EB' }} />
            <h4 style={{ marginBottom: 16, color: '#374151', fontSize: 15 }}>🔐 Ganti Password (Opsional)</h4>

            <div className="form-group">
              <label>Password Baru</label>
              <input name="password" type="password" value={form.password} onChange={handleChange} className="form-control" placeholder="Minimal 6 karakter" minLength={6} />
            </div>
            <div className="form-group">
              <label>Konfirmasi Password Baru</label>
              <input name="confirmPassword" type="password" value={form.confirmPassword} onChange={handleChange} className="form-control" placeholder="Ulangi password baru" />
            </div>

            <button type="submit" className="btn btn-primary" style={{ width: '100%' }} disabled={loading}>
              {loading ? '⏳ Menyimpan...' : '💾 Simpan Perubahan'}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}

const styles = {
  profileCard: { padding: 24, display: 'flex', alignItems: 'center', gap: 20 },
  avatar: { width: 80, height: 80, background: '#EFF6FF', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 },
  profileInfo: { display: 'flex', flexDirection: 'column', gap: 6 }
};
