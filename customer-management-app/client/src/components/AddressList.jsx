import React from 'react';

export default function AddressList({ items = [], onEdit, onDelete }) {
  if (!items.length) return <div className="card">No addresses yet.</div>;
  return (
    <div className="grid">
      {items.map(a => (
        <div className="card" key={a.id}>
          <div><strong>{a.address_details}</strong></div>
          <div>{a.city}, {a.state} — {a.pin_code}</div>
          <div className="row" style={{ marginTop: 8 }}>
            <button className="btn" onClick={() => onEdit(a)}>Edit</button>
            <button className="btn" onClick={() => onDelete(a.id)}>Delete</button>
          </div>
        </div>
      ))}
    </div>
  );
}
