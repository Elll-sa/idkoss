import React from 'react';
import { Link } from 'react-router-dom';
import { formatRupiah } from '../api';

const TYPE_LABELS = { putra: '👨 Putra', putri: '👩 Putri', campur: '👫 Campur' };
const TYPE_COLORS = { putra: 'badge-blue', putri: 'badge-orange', campur: 'badge-green' };

export default function KosCard({ kos, onEdit, onDelete, showActions }) {
  return (
    <div className="card" style={styles.card}>
      {/* Image */}
      <div style={styles.imageBox}>
        {kos.image ? (
          <img src={`http://localhost:5000${kos.image}`} alt={kos.name} style={styles.image} />
        ) : (
          <div style={styles.imagePlaceholder}>🏠</div>
        )}
        <div style={styles.typeBadgeWrapper}>
          <span className={`badge ${TYPE_COLORS[kos.type]}`}>{TYPE_LABELS[kos.type]}</span>
        </div>
      </div>

      {/* Content */}
      <div className="card-body">
        <h3 style={styles.name}>{kos.name}</h3>
        <p style={styles.address}>📍 {kos.address}</p>

        {kos.nearCampus && (
          <p style={styles.campus}>🎓 {kos.nearCampus}</p>
        )}

        {/* Facilities */}
        <div style={styles.facilities}>
          {(kos.facilities || []).slice(0, 3).map(f => (
            <span key={f} className="badge badge-gray" style={{ fontSize: 11 }}>{f}</span>
          ))}
          {kos.facilities?.length > 3 && (
            <span className="badge badge-gray" style={{ fontSize: 11 }}>+{kos.facilities.length - 3}</span>
          )}
        </div>

        {/* Price & Rooms */}
        <div style={styles.footer}>
          <div>
            <p style={styles.price}>{formatRupiah(kos.price)}<span style={styles.perMonth}>/bln</span></p>
            <p style={styles.rooms}>
              {kos.availableRooms > 0
                ? <span style={{ color: '#16A34A' }}>✅ {kos.availableRooms} kamar tersedia</span>
                : <span style={{ color: '#DC2626' }}>❌ Penuh</span>}
            </p>
          </div>
          <div style={styles.actions}>
            <Link to={`/kos/${kos.id}`} className="btn btn-primary btn-sm">Detail</Link>
            {showActions && (
              <>
                <button onClick={() => onEdit(kos)} className="btn btn-outline btn-sm">Edit</button>
                <button onClick={() => onDelete(kos.id)} className="btn btn-danger btn-sm">Hapus</button>
              </>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

const styles = {
  card: { display: 'flex', flexDirection: 'column', height: '100%' },
  imageBox: { position: 'relative', height: 200, background: '#EFF6FF', overflow: 'hidden' },
  image: { width: '100%', height: '100%', objectFit: 'cover' },
  imagePlaceholder: { display: 'flex', alignItems: 'center', justifyContent: 'center', height: '100%', fontSize: 60 },
  typeBadgeWrapper: { position: 'absolute', top: 12, left: 12 },
  name: { fontSize: 16, fontWeight: 700, marginBottom: 6, color: '#111827' },
  address: { fontSize: 13, color: '#6B7280', marginBottom: 4 },
  campus: { fontSize: 13, color: '#1B6CA8', marginBottom: 8 },
  facilities: { display: 'flex', flexWrap: 'wrap', gap: 4, marginBottom: 14 },
  footer: { display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', flexWrap: 'wrap', gap: 8 },
  price: { fontSize: 18, fontWeight: 800, color: '#1B6CA8', fontFamily: 'Plus Jakarta Sans' },
  perMonth: { fontSize: 13, fontWeight: 400, color: '#6B7280' },
  rooms: { fontSize: 13, marginTop: 2 },
  actions: { display: 'flex', gap: 6 }
};
