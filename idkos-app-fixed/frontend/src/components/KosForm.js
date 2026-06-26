import React, { useState, useEffect } from 'react';
import { api } from '../api';

const FACILITIES = ['AC', 'WiFi', 'Kamar Mandi Dalam', 'Kamar Mandi Luar', 'Dapur Bersama', 'Parkir Motor', 'Parkir Mobil', 'Security 24 Jam', 'CCTV', 'Laundry'];

export default function KosForm({ kos, onClose, onSave }) {
  const isEdit = !!kos?.id;
  const [form, setForm] = useState({
    name: '', description: '', type: 'putra', price: '', city: '',
    address: '', nearCampus: '', facilities: [], totalRooms: '', availableRooms: '',
    image: null, latitude: '', longitude: ''
  });
  const [imageFile, setImageFile] = useState(null);
  const [imagePreview, setImagePreview] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [gpsLoading, setGpsLoading] = useState(false);
  const [gpsError, setGpsError] = useState('');

  useEffect(() => {
    if (kos) {
      setForm({
        name: kos.name || '', description: kos.description || '', type: kos.type || 'putra',
        price: kos.price || '', city: kos.city || '', address: kos.address || '',
        nearCampus: kos.nearCampus || '', facilities: kos.facilities || [],
        totalRooms: kos.totalRooms || '', availableRooms: kos.availableRooms || '',
        image: kos.image || null,
        latitude: kos.latitude || '', longitude: kos.longitude || ''
      });
      if (kos.image) setImagePreview(`http://localhost:5000${kos.image}`);
    }
  }, [kos]);

  const handleChange = (e) => setForm(prev => ({ ...prev, [e.target.name]: e.target.value }));

  const toggleFacility = (f) => setForm(prev => ({
    ...prev,
    facilities: prev.facilities.includes(f)
      ? prev.facilities.filter(x => x !== f)
      : [...prev.facilities, f]
  }));

  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      setImageFile(file);
      setImagePreview(URL.createObjectURL(file));
    }
  };

  const handleRemoveImage = () => {
    setImageFile(null);
    setImagePreview(null);
    setForm(prev => ({ ...prev, image: null }));
  };

  const handleGetGPS = () => {
    if (!navigator.geolocation) {
      setGpsError('Browser tidak mendukung GPS.');
      return;
    }
    setGpsLoading(true);
    setGpsError('');
    navigator.geolocation.getCurrentPosition(
      (pos) => {
        setForm(prev => ({
          ...prev,
          latitude: pos.coords.latitude.toFixed(7),
          longitude: pos.coords.longitude.toFixed(7)
        }));
        setGpsLoading(false);
      },
      (err) => {
        setGpsError('Tidak bisa mendapatkan lokasi. Pastikan izin GPS diaktifkan.');
        setGpsLoading(false);
      }
    );
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      let imageUrl = form.image;

      if (imageFile) {
        const fd = new FormData();
        fd.append('image', imageFile);
        const uploadRes = await api.uploadImage(fd);
        imageUrl = uploadRes.data.imageUrl;
      }

      const payload = {
        ...form,
        image: imageUrl,
        price: Number(form.price),
        totalRooms: Number(form.totalRooms),
        availableRooms: Number(form.availableRooms),
        latitude: form.latitude ? Number(form.latitude) : null,
        longitude: form.longitude ? Number(form.longitude) : null,
      };

      if (isEdit) {
        await api.updateKos(kos.id, payload);
      } else {
        await api.createKos(payload);
      }
      onSave();
    } catch (err) {
      setError(err.response?.data?.message || 'Terjadi kesalahan.');
    } finally {
      setLoading(false);
    }
  };

  const mapsUrl = form.latitude && form.longitude
    ? `https://www.google.com/maps?q=${form.latitude},${form.longitude}`
    : null;

  return (
    <div className="modal-overlay">
      <div className="modal">
        <div className="modal-header">
          <h3>{isEdit ? '✏️ Edit Kos' : '➕ Tambah Kos Baru'}</h3>
          <button className="modal-close" onClick={onClose}>✕</button>
        </div>
        <form onSubmit={handleSubmit}>
          <div className="modal-body">
            {error && <div className="alert alert-error">{error}</div>}

            {/* Image Upload */}
            <div className="form-group">
              <label>📸 Foto Kos</label>
              <div style={styles.uploadBox}>
                {imagePreview ? (
                  <>
                    <img src={imagePreview} alt="preview" style={styles.preview} />
                    <div style={styles.imageOverlay}>
                      <button
                        type="button"
                        style={styles.changeBtn}
                        onClick={() => document.getElementById('kos-image-input').click()}
                      >
                        🔄 Ganti Foto
                      </button>
                      <button
                        type="button"
                        style={styles.removeBtn}
                        onClick={handleRemoveImage}
                      >
                        🗑️ Hapus
                      </button>
                    </div>
                  </>
                ) : (
                  <div style={styles.uploadPlaceholder}>
                    <span style={{ fontSize: 32 }}>🏠</span>
                    <p>Klik untuk upload foto</p>
                  </div>
                )}
                <input
                  id="kos-image-input"
                  type="file"
                  accept="image/*"
                  onChange={handleImageChange}
                  style={imagePreview ? { display: 'none' } : styles.fileInput}
                />
              </div>
              <p style={{ fontSize: 12, color: '#6B7280', marginTop: 4 }}>Format: JPG, PNG, WEBP. Maksimal 5MB.</p>
            </div>

            <div className="grid grid-2">
              <div className="form-group" style={{ gridColumn: '1/-1' }}>
                <label>Nama Kos *</label>
                <input name="name" value={form.name} onChange={handleChange} className="form-control" placeholder="Contoh: Kos Mawar Indah" required />
              </div>
              <div className="form-group">
                <label>Tipe Kos *</label>
                <select name="type" value={form.type} onChange={handleChange} className="form-control">
                  <option value="putra">Putra</option>
                  <option value="putri">Putri</option>
                  <option value="campur">Campur</option>
                </select>
              </div>
              <div className="form-group">
                <label>Harga per Bulan (Rp) *</label>
                <input name="price" type="number" value={form.price} onChange={handleChange} className="form-control" placeholder="1500000" required />
              </div>
              <div className="form-group">
                <label>Kota *</label>
                <input name="city" value={form.city} onChange={handleChange} className="form-control" placeholder="Bandung" required />
              </div>
              <div className="form-group">
                <label>Dekat Kampus/Kantor</label>
                <input name="nearCampus" value={form.nearCampus} onChange={handleChange} className="form-control" placeholder="Universitas Indonesia" />
              </div>
              <div className="form-group">
                <label>Total Kamar</label>
                <input name="totalRooms" type="number" value={form.totalRooms} onChange={handleChange} className="form-control" placeholder="10" />
              </div>
              <div className="form-group">
                <label>Kamar Tersedia</label>
                <input name="availableRooms" type="number" value={form.availableRooms} onChange={handleChange} className="form-control" placeholder="5" />
              </div>
              <div className="form-group" style={{ gridColumn: '1/-1' }}>
                <label>Alamat Lengkap *</label>
                <input name="address" value={form.address} onChange={handleChange} className="form-control" placeholder="Jl. Margonda No. 45, Depok" required />
              </div>
              <div className="form-group" style={{ gridColumn: '1/-1' }}>
                <label>Deskripsi</label>
                <textarea name="description" value={form.description} onChange={handleChange} className="form-control" placeholder="Jelaskan kos Anda..." />
              </div>
            </div>

            {/* GPS / Lokasi */}
            <div className="form-group">
              <label>📍 Koordinat GPS (Lokasi di Peta)</label>
              <div style={styles.gpsRow}>
                <input
                  name="latitude"
                  type="number"
                  step="any"
                  value={form.latitude}
                  onChange={handleChange}
                  className="form-control"
                  placeholder="Latitude (contoh: -6.3597)"
                  style={{ flex: 1 }}
                />
                <input
                  name="longitude"
                  type="number"
                  step="any"
                  value={form.longitude}
                  onChange={handleChange}
                  className="form-control"
                  placeholder="Longitude (contoh: 106.8272)"
                  style={{ flex: 1 }}
                />
                <button
                  type="button"
                  className="btn btn-outline"
                  onClick={handleGetGPS}
                  disabled={gpsLoading}
                  style={{ whiteSpace: 'nowrap' }}
                >
                  {gpsLoading ? '⏳...' : '📡 Ambil Lokasi Saya'}
                </button>
              </div>
              {gpsError && <p style={{ fontSize: 12, color: '#DC2626', marginTop: 4 }}>{gpsError}</p>}
              {mapsUrl && (
                <a href={mapsUrl} target="_blank" rel="noopener noreferrer" style={styles.mapsLink}>
                  🗺️ Lihat di Google Maps →
                </a>
              )}
              <p style={{ fontSize: 12, color: '#6B7280', marginTop: 4 }}>
                Klik "Ambil Lokasi Saya" atau isi manual. Koordinat dipakai untuk tampilkan peta di detail kos.
              </p>
            </div>

            {/* Facilities */}
            <div className="form-group">
              <label>Fasilitas</label>
              <div style={styles.facilityGrid}>
                {FACILITIES.map(f => (
                  <label key={f} style={{ ...styles.facilityItem, ...(form.facilities.includes(f) ? styles.facilitySelected : {}) }}>
                    <input type="checkbox" checked={form.facilities.includes(f)} onChange={() => toggleFacility(f)} style={{ marginRight: 6 }} />
                    {f}
                  </label>
                ))}
              </div>
            </div>
          </div>
          <div className="modal-footer">
            <button type="button" className="btn btn-outline" onClick={onClose}>Batal</button>
            <button type="submit" className="btn btn-primary" disabled={loading}>
              {loading ? '⏳ Menyimpan...' : (isEdit ? '💾 Simpan Perubahan' : '✅ Tambah Kos')}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

const styles = {
  uploadBox: { position: 'relative', border: '2px dashed #D1D5DB', borderRadius: 8, height: 160, display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer', overflow: 'hidden', background: '#F9FAFB' },
  uploadPlaceholder: { textAlign: 'center', color: '#6B7280', pointerEvents: 'none' },
  preview: { width: '100%', height: '100%', objectFit: 'cover' },
  fileInput: { position: 'absolute', inset: 0, opacity: 0, cursor: 'pointer', width: '100%', height: '100%' },
  imageOverlay: { position: 'absolute', bottom: 0, left: 0, right: 0, background: 'rgba(0,0,0,0.55)', display: 'flex', gap: 8, justifyContent: 'center', padding: '10px 8px' },
  changeBtn: { padding: '6px 14px', background: '#1B6CA8', color: '#fff', border: 'none', borderRadius: 6, cursor: 'pointer', fontSize: 13, fontWeight: 600 },
  removeBtn: { padding: '6px 14px', background: '#DC2626', color: '#fff', border: 'none', borderRadius: 6, cursor: 'pointer', fontSize: 13, fontWeight: 600 },
  facilityGrid: { display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: 8 },
  facilityItem: { display: 'flex', alignItems: 'center', padding: '8px 12px', border: '1px solid #E5E7EB', borderRadius: 8, cursor: 'pointer', fontSize: 13, fontWeight: 500, color: '#374151', transition: 'all 0.15s' },
  facilitySelected: { border: '2px solid #1B6CA8', background: '#E8F3FB', color: '#1B6CA8' },
  gpsRow: { display: 'flex', gap: 8, alignItems: 'center', flexWrap: 'wrap' },
  mapsLink: { display: 'inline-block', marginTop: 6, fontSize: 13, color: '#1B6CA8', fontWeight: 600, textDecoration: 'none' },
};
