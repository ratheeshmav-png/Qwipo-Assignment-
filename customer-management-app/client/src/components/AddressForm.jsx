import React, { useState, useEffect } from 'react';

export default function AddressForm({ initial, onSubmit }) {
  const [address_details, setDetails] = useState('');
  const [city, setCity] = useState('');
  const [state, setState] = useState('');
  const [pin_code, setPin] = useState('');
  const [errors, setErrors] = useState({});

  useEffect(() => {
    if (initial) {
      setDetails(initial.address_details || '');
      setCity(initial.city || '');
      setState(initial.state || '');
      setPin(initial.pin_code || '');
    }
  }, [initial]);

  function validate() {
    const e = {};
    if (!address_details.trim()) e.address_details = 'Required';
    if (!city.trim()) e.city = 'Required';
    if (!state.trim()) e.state = 'Required';
    if (!/^[0-9]{6}$/.test(pin_code)) e.pin_code = '6-digit pin required';
    setErrors(e);
    return Object.keys(e).length === 0;
  }

  function handleSubmit(ev) {
    ev.preventDefault();
    if (!validate()) return;
    onSubmit({ address_details, city, state, pin_code });
  }

  return (
    <form className="form grid" onSubmit={handleSubmit} noValidate>
      <div className="grid">
        <label>Address Details</label>
        <input className="input" value={address_details} onChange={e => setDetails(e.target.value)} />
        {errors.address_details && <small className="muted">{errors.address_details}</small>}
      </div>
      <div className="row">
        <div className="grid" style={{ flex:1 }}>
          <label>City</label>
          <input className="input" value={city} onChange={e => setCity(e.target.value)} />
          {errors.city && <small className="muted">{errors.city}</small>}
        </div>
        <div className="grid" style={{ flex:1 }}>
          <label>State</label>
          <input className="input" value={state} onChange={e => setState(e.target.value)} />
          {errors.state && <small className="muted">{errors.state}</small>}
        </div>
        <div className="grid" style={{ flex:1 }}>
          <label>Pin Code</label>
          <input className="input" value={pin_code} onChange={e => setPin(e.target.value)} />
          {errors.pin_code && <small className="muted">{errors.pin_code}</small>}
        </div>
      </div>
      <div className="row">
        <button className="btn primary" type="submit">Save Address</button>
      </div>
    </form>
  );
}
