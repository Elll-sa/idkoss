import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export default function Register() {
  const [form, setForm] = useState({ name: '', email: '', password: '', confirmPassword: '', phone: '', role: 'pencari' });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const { register } = useAuth();
  const navigate = useNavigate();

  const handleChange = e => setForm(prev => ({ ...prev, [e.target.name]: e.target.value }));

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    if (form.password !== form.confirmPassword) {
      return setError('Password dan konfirmasi password tidak cocok.');
    }
    setLoading(true);
    try {
      await register({ name: form.name, email: form.email, password: form.password, phone: form.phone, role: form.role });
      setSuccess('Registrasi berhasil! Silakan masuk.');
      setTimeout(() => navigate('/login'), 1500);
    } catch (err) {
      setError(err.response?.data?.message || 'Registrasi gagal.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={styles.wrapper}>
      <div style={styles.card}>
        <div style={styles.header}>
          <div style={styles.logo}>🏠 <strong>id</strong>Kos</div>
          <h1 style={styles.title}>Buat Akun Baru</h1>
          <p style={styles.sub}>Bergabung dengan idKos sekarang — Gratis!</p>
        </div>

        {error && <div className="alert alert-error">{error}</div>}
        {success && <div className="alert alert-success">{success}</div>}

        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label>Nama Lengkap *</label>
            <input name="name" value={form.name} onChange={handleChange} className="form-control" placeholder="John Doe" required />
          </div>
          <div className="form-group">
            <label>Email *</label>
            <input name="email" type="email" value={form.email} onChange={handleChange} className="form-control" placeholder="email@contoh.com" required />
          </div>
          <div className="form-group">
            <label>Nomor HP</label>
            <input name="phone" value={form.phone} onChange={handleChange} className="form-control" placeholder="08xxxxxxxxxx" />
          </div>
          <div className="form-group">
            <label>Daftar sebagai *</label>
            <select name="role" value={form.role} onChange={handleChange} className="form-control">
              <option value="pencari">🔍 Pencari Kos</option>
              <option value="pemilik">🏠 Pemilik Kos</option>
            </select>
          </div>
          <div className="form-group">
            <label>Password *</label>
            <input name="password" type="password" value={form.password} onChange={handleChange} className="form-control" placeholder="Minimal 6 karakter" required minLength={6} />
          </div>
          <div className="form-group">
            <label>Konfirmasi Password *</label>
            <input name="confirmPassword" type="password" value={form.confirmPassword} onChange={handleChange} className="form-control" placeholder="Ulangi password" required />
          </div>
          <button type="submit" className="btn btn-primary btn-lg" style={{ width: '100%' }} disabled={loading}>
            {loading ? '⏳ Mendaftarkan...' : '✅ Daftar Sekarang'}
          </button>
        </form>

        <p style={styles.footer}>
          Sudah punya akun? <Link to="/login" style={{ color: '#1B6CA8', fontWeight: 600 }}>Masuk di sini</Link>
        </p>
      </div>
    </div>
  );
}

const styles = {
  wrapper: { display: 'flex', alignItems: 'center', justifyContent: 'center', minHeight: 'calc(100vh - 68px)', padding: 20, background: '#F9FAFB' },
  card: { background: 'white', borderRadius: 16, padding: '40px', width: '100%', maxWidth: 460, boxShadow: '0 10px 25px rgba(0,0,0,0.1)' },
  header: { textAlign: 'center', marginBottom: 28 },
  logo: { fontSize: 26, color: '#1B6CA8', fontFamily: 'Plus Jakarta Sans', marginBottom: 12 },
  title: { fontSize: 24, fontWeight: 800, color: '#111827', fontFamily: 'Plus Jakarta Sans' },
  sub: { fontSize: 14, color: '#6B7280', marginTop: 4 },
  footer: { textAlign: 'center', marginTop: 20, fontSize: 14, color: '#6B7280' }
};
