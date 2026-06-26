import React, { useState, useEffect } from 'react';
import { api } from '../api';
import { useAuth } from '../context/AuthContext';
import KosCard from '../components/KosCard';
import KosForm from '../components/KosForm';

export default function ManageKos() {
  const { user } = useAuth();
  const [kosList, setKosList] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [editKos, setEditKos] = useState(null);
  const [message, setMessage] = useState('');

  useEffect(() => { fetchMyKos(); }, []);

  const fetchMyKos = async () => {
    setLoading(true);
    try {
      const res = await api.getKos();
      // Show all kos for admin, only own for others
      const list = user.role === 'admin'
        ? res.data.kos
        : res.data.kos.filter(k => k.ownerId === user.id);
      setKosList(list);
    } finally {
      setLoading(false);
    }
  };

  const handleAdd = () => { setEditKos({}); setShowForm(true); };
  const handleEdit = (kos) => { setEditKos(kos); setShowForm(true); };

  const handleDelete = async (id) => {
    if (!window.confirm('Yakin ingin menghapus kos ini?')) return;
    try {
      await api.deleteKos(id);
      setMessage('✅ Kos berhasil dihapus.');
      fetchMyKos();
    } catch (err) {
      setMessage('❌ ' + (err.response?.data?.message || 'Gagal menghapus.'));
    }
    setTimeout(() => setMessage(''), 3000);
  };

  const handleSave = () => {
    setShowForm(false);
    setEditKos(null);
    setMessage('✅ Data kos berhasil disimpan!');
    fetchMyKos();
    setTimeout(() => setMessage(''), 3000);
  };

  return (
    <div className="page">
      <div className="container">
        <div style={styles.header}>
          <div className="page-header" style={{ marginBottom: 0 }}>
            <h1>🏠 Kelola Kos</h1>
            <p>Tambah, edit, atau hapus listing kos Anda</p>
          </div>
          <button onClick={handleAdd} className="btn btn-primary btn-lg">➕ Tambah Kos Baru</button>
        </div>

        {message && (
          <div className={`alert ${message.startsWith('✅') ? 'alert-success' : 'alert-error'}`}>
            {message}
          </div>
        )}

        {loading ? (
          <div style={{ display: 'flex', justifyContent: 'center', padding: 60 }}>
            <div className="spinner"></div>
          </div>
        ) : kosList.length === 0 ? (
          <div style={styles.empty}>
            <span style={{ fontSize: 64 }}>🏚️</span>
            <h3>Belum ada kos yang ditambahkan</h3>
            <p>Mulai pasang iklan kos Anda secara gratis!</p>
            <button onClick={handleAdd} className="btn btn-primary btn-lg" style={{ marginTop: 16 }}>
              ➕ Tambah Kos Pertama
            </button>
          </div>
        ) : (
          <div className="grid grid-3">
            {kosList.map(kos => (
              <KosCard key={kos.id} kos={kos} showActions onEdit={handleEdit} onDelete={handleDelete} />
            ))}
          </div>
        )}
      </div>

      {showForm && (
        <KosForm
          kos={editKos}
          onClose={() => { setShowForm(false); setEditKos(null); }}
          onSave={handleSave}
        />
      )}
    </div>
  );
}

const styles = {
  header: { display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 24, flexWrap: 'wrap', gap: 16 },
  empty: { textAlign: 'center', padding: '80px 20px', color: '#6B7280' }
};
