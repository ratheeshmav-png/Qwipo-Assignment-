import React, { useState, useEffect } from 'react';

export default function CustomerForm({ initial, onSubmit, submitLabel = 'Save' }) {
  const [first_name, setFirst] = useState('');
  const [last_name, setLast] = useState('');
  const [phone_number, setPhone] = useState('');
  const [errors, setErrors] = useState({});

  useEffect(() => {
    if (initial) {
      setFirst(initial.first_name || '');
      setLast(initial.last_name || '');
      setPhone(initial.phone_number || '');
    }
  }, [initial]);

  function validate() {
    const e = {};
    if (!first_name.trim()) e.first_name = 'Required';
    if (!last_name.trim()) e.last_name = 'Required';
    if (!/^[0-9]{10}$/.test(phone_number)) e.phone_number = '10-digit number required';
    setErrors(e);
    return Object.keys(e).length === 0;
  }

  function handleSubmit(ev) {
    ev.preventDefault();
    if (!validate()) return;
    onSubmit({ first_name, last_name, phone_number });
  }

  return (
    <form className="form grid" onSubmit={handleSubmit} noValidate>
      <div className="row">
        <div className="grid" style={{ flex: 1 }}>
          <label>First Name</label>
          <input className="input" value={first_name} onChange={e => setFirst(e.target.value)} />
          {errors.first_name && <small className="muted">{errors.first_name}</small>}
        </div>
        <div className="grid" style={{ flex: 1 }}>
          <label>Last Name</label>
          <input className="input" value={last_name} onChange={e => setLast(e.target.value)} />
          {errors.last_name && <small className="muted">{errors.last_name}</small>}
        </div>
      </div>
      <div className="grid">
        <label>Phone Number</label>
        <input className="input" value={phone_number} onChange={e => setPhone(e.target.value)} placeholder="10 digits" />
        {errors.phone_number && <small className="muted">{errors.phone_number}</small>}
      </div>
      <div className="row">
        <button className="btn primary" type="submit">{submitLabel}</button>
      </div>
    </form>
  );
}
