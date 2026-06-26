import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export default function Login() {
  const [form, setForm] = useState({ email: '', password: '' });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleChange = e => setForm(prev => ({ ...prev, [e.target.name]: e.target.value }));

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      await login(form.email, form.password);
      navigate('/dashboard');
    } catch (err) {
      setError(err.response?.data?.message || 'Login gagal. Periksa email dan password.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={styles.wrapper}>
      <div style={styles.card}>
        <div style={styles.header}>
          <div style={styles.logo}>🏠 <strong>id</strong>Kos</div>
          <h1 style={styles.title}>Selamat Datang!</h1>
          <p style={styles.sub}>Masuk ke akun idKos Anda</p>
        </div>

        {error && <div className="alert alert-error">{error}</div>}

        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label>Email</label>
            <input name="email" type="email" value={form.email} onChange={handleChange}
              className="form-control" placeholder="email@contoh.com" required />
          </div>
          <div className="form-group">
            <label>Password</label>
            <input name="password" type="password" value={form.password} onChange={handleChange}
              className="form-control" placeholder="Masukkan password" required />
          </div>
          <button type="submit" className="btn btn-primary btn-lg" style={{ width: '100%' }} disabled={loading}>
            {loading ? '⏳ Memproses...' : '🔐 Masuk'}
          </button>
        </form>

        <p style={styles.footer}>
          Belum punya akun? <Link to="/register" style={{ color: '#1B6CA8', fontWeight: 600 }}>Daftar sekarang</Link>
        </p>
      </div>
    </div>
  );
}

const styles = {
  wrapper: { display: 'flex', alignItems: 'center', justifyContent: 'center', minHeight: 'calc(100vh - 68px)', padding: 20, background: '#F9FAFB' },
  card: { background: 'white', borderRadius: 16, padding: '40px', width: '100%', maxWidth: 420, boxShadow: '0 10px 25px rgba(0,0,0,0.1)' },
  header: { textAlign: 'center', marginBottom: 28 },
  logo: { fontSize: 26, color: '#1B6CA8', fontFamily: 'Plus Jakarta Sans', marginBottom: 12 },
  title: { fontSize: 24, fontWeight: 800, color: '#111827', fontFamily: 'Plus Jakarta Sans' },
  sub: { fontSize: 14, color: '#6B7280', marginTop: 4 },
  footer: { textAlign: 'center', marginTop: 20, fontSize: 14, color: '#6B7280' }
};
