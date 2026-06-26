import React, { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import { api } from '../api';
import KosCard from '../components/KosCard';

export default function KosList() {
  const [searchParams, setSearchParams] = useSearchParams();
  const [kosList, setKosList] = useState([]);
  const [loading, setLoading] = useState(true);
  const [total, setTotal] = useState(0);
  const [filters, setFilters] = useState({
    search: searchParams.get('search') || '',
    type: searchParams.get('type') || 'semua',
    city: '',
    minPrice: '',
    maxPrice: '',
    campus: ''
  });

  useEffect(() => { fetchKos(); }, []);

  const fetchKos = async (params = filters) => {
    setLoading(true);
    try {
      const res = await api.getKos(params);
      setKosList(res.data.kos);
      setTotal(res.data.total);
    } catch {
      setKosList([]);
    } finally {
      setLoading(false);
    }
  };

  const handleFilterChange = (e) => {
    setFilters(prev => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSearch = (e) => {
    e.preventDefault();
    fetchKos(filters);
  };

  const handleReset = () => {
    const reset = { search: '', type: 'semua', city: '', minPrice: '', maxPrice: '', campus: '' };
    setFilters(reset);
    fetchKos(reset);
  };

  return (
    <div className="page">
      <div className="container">
        <div className="page-header">
          <h1>🏠 Daftar Kos</h1>
          <p>Temukan kos yang sesuai dengan kebutuhan Anda</p>
        </div>

        {/* Search & Filter */}
        <div style={styles.filterCard}>
          <form onSubmit={handleSearch} style={styles.filterGrid}>
            <div className="form-group" style={{ gridColumn: '1/-1', marginBottom: 0 }}>
              <label>Cari Kos</label>
              <input name="search" value={filters.search} onChange={handleFilterChange}
                className="form-control" placeholder="Nama kos, kota, kampus, area..." />
            </div>
            <div className="form-group" style={{ marginBottom: 0 }}>
              <label>Tipe</label>
              <select name="type" value={filters.type} onChange={handleFilterChange} className="form-control">
                <option value="semua">Semua Tipe</option>
                <option value="putra">Putra</option>
                <option value="putri">Putri</option>
                <option value="campur">Campur</option>
              </select>
            </div>
            <div className="form-group" style={{ marginBottom: 0 }}>
              <label>Kota</label>
              <input name="city" value={filters.city} onChange={handleFilterChange}
                className="form-control" placeholder="Bandung, Jakarta..." />
            </div>
            <div className="form-group" style={{ marginBottom: 0 }}>
              <label>Harga Min (Rp)</label>
              <input name="minPrice" type="number" value={filters.minPrice} onChange={handleFilterChange}
                className="form-control" placeholder="500000" />
            </div>
            <div className="form-group" style={{ marginBottom: 0 }}>
              <label>Harga Max (Rp)</label>
              <input name="maxPrice" type="number" value={filters.maxPrice} onChange={handleFilterChange}
                className="form-control" placeholder="3000000" />
            </div>
            <div style={styles.filterActions}>
              <button type="submit" className="btn btn-primary">🔍 Cari</button>
              <button type="button" onClick={handleReset} className="btn btn-outline">↺ Reset</button>
            </div>
          </form>
        </div>

        {/* Results */}
        <div style={styles.resultsHeader}>
          <p style={{ color: '#6B7280', fontSize: 14 }}>
            Menampilkan <strong>{total}</strong> kos
          </p>
        </div>

        {loading ? (
          <div style={{ display: 'flex', justifyContent: 'center', padding: 60 }}>
            <div className="spinner"></div>
          </div>
        ) : kosList.length === 0 ? (
          <div style={styles.empty}>
            <span style={{ fontSize: 48 }}>😔</span>
            <h3>Kos tidak ditemukan</h3>
            <p>Coba ubah filter pencarian Anda</p>
          </div>
        ) : (
          <div className="grid grid-3">
            {kosList.map(kos => <KosCard key={kos.id} kos={kos} />)}
          </div>
        )}
      </div>
    </div>
  );
}

const styles = {
  filterCard: { background: 'white', borderRadius: 12, padding: '24px', marginBottom: 24, border: '1px solid #E5E7EB', boxShadow: '0 1px 3px rgba(0,0,0,0.06)' },
  filterGrid: { display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: 14 },
  filterActions: { display: 'flex', gap: 10, alignItems: 'flex-end', paddingBottom: 2 },
  resultsHeader: { display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 16 },
  empty: { textAlign: 'center', padding: '80px 20px', color: '#6B7280' }
};
