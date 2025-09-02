import React, { useState } from 'react';

export default function SearchFilters({ initial = {}, onApply, onClear }) {
  const [q, setQ] = useState(initial.q || '');
  const [city, setCity] = useState(initial.city || '');
  const [state, setState] = useState(initial.state || '');
  const [pin, setPin] = useState(initial.pin || '');

  return (
    <div className="card grid">
      <div className="row">
        <input className="input" placeholder="Search name or phone" value={q} onChange={e => setQ(e.target.value)} />
        <input className="input" placeholder="City" value={city} onChange={e => setCity(e.target.value)} />
        <input className="input" placeholder="State" value={state} onChange={e => setState(e.target.value)} />
        <input className="input" placeholder="Pin" value={pin} onChange={e => setPin(e.target.value)} />
      </div>
      <div className="row">
        <button className="btn primary" onClick={() => onApply({ q, city, state, pin })}>Apply</button>
        <button className="btn" onClick={() => { setQ(''); setCity(''); setState(''); setPin(''); onClear?.(); }}>Clear</button>
      </div>
    </div>
  );
}
