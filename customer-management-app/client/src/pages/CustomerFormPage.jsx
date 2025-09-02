import React, { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import api from '../api';
import CustomerForm from '../components/CustomerForm';

export default function CustomerFormPage({ mode = 'create' }) {
  const { id } = useParams();
  const navigate = useNavigate();
  const [initial, setInitial] = useState(null);

  useEffect(() => {
    if (mode === 'edit' && id) {
      api.get(`/customers/${id}`).then(({ data }) => setInitial(data.data));
    }
  }, [mode, id]);

  async function handleCreate(payload) {
    const { data } = await api.post('/customers', payload);
    alert('Customer created');
    navigate(`/customers/${data.data.id}`);
  }

  async function handleUpdate(payload) {
    await api.put(`/customers/${id}`, payload);
    alert('Customer updated');
    navigate(`/customers/${id}`);
  }

  return (
    <div className="container">
      <h2>{mode === 'edit' ? 'Edit Customer' : 'New Customer'}</h2>
      <CustomerForm
        initial={initial}
        onSubmit={mode === 'edit' ? handleUpdate : handleCreate}
        submitLabel={mode === 'edit' ? 'Update' : 'Create'}
      />
    </div>
  );
}
