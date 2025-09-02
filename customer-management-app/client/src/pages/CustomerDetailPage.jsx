import React, { useEffect, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import api from '../api';
import AddressList from '../components/AddressList';
import AddressForm from '../components/AddressForm';

export default function CustomerDetailPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [data, setData] = useState(null);
  const [editing, setEditing] = useState(null);
  const [loading, setLoading] = useState(true);

  async function load() {
    setLoading(true);
    try {
      const { data } = await api.get(`/customers/${id}`);
      setData(data.data);
    } catch (e) {
      console.error(e); navigate('/customers');
    }
    setLoading(false);
  }

  useEffect(() => { load(); }, [id]);

  async function addAddress(payload) {
    await api.post(`/customers/${id}/addresses`, payload);
    setEditing(null);
    await load();
  }

  async function updateAddress(payload) {
    await api.put(`/addresses/${editing.id}`, payload);
    setEditing(null);
    await load();
  }

  async function removeAddress(addressId) {
    if (!window.confirm('Delete this address?')) return;
    await api.delete(`/addresses/${addressId}`);
    await load();
  }

  async function deleteCustomer() {
    if (!window.confirm('Delete this customer and all addresses?')) return;
    await api.delete(`/customers/${id}`);
    navigate('/customers');
  }

  if (loading) return <div className="container"><div className="card">Loading...</div></div>;
  if (!data) return null;

  const oneAddress = (data.addresses?.length || 0) === 1;

  return (
    <div className="container grid">
      <div className="row" style={{ justifyContent: 'space-between', alignItems: 'center' }}>
        <h2>Customer #{data.id}</h2>
        <div className="row">
          <Link className="btn" to={`/customers/${id}/edit`}>Edit</Link>
          <button className="btn" onClick={deleteCustomer}>Delete</button>
          <Link className="btn" to="/customers">Back</Link>
        </div>
      </div>

      <div className="card grid">
        <div><strong>Name:</strong> {data.first_name} {data.last_name}</div>
        <div><strong>Phone:</strong> {data.phone_number}</div>
        <div><strong>Addresses:</strong> <span className="badge">{data.addresses?.length || 0} {oneAddress ? 'Only One Address' : 'Addresses'}</span></div>
      </div>

      <h3>Addresses</h3>
      <AddressList
        items={data.addresses}
        onEdit={setEditing}
        onDelete={removeAddress}
      />

      <h3 style={{ marginTop: 16 }}>{editing ? 'Edit Address' : 'Add Address'}</h3>
      <AddressForm
        initial={editing}
        onSubmit={editing ? updateAddress : addAddress}
      />
    </div>
  );
}
