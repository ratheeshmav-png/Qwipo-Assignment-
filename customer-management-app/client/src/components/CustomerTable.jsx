import React from 'react';
import { Link } from 'react-router-dom';

export default function CustomerTable({ items, sortBy, sortOrder, onSort }) {
  const head = (key, label) => (
    <th
      role="button"
      onClick={() => onSort(key)}
      title="Sort"
      style={{ cursor: 'pointer' }}
    >
      {label} {sortBy === key ? (sortOrder === 'ASC' ? '▲' : '▼') : ''}
    </th>
  );

  return (
    <table className="table">
      <thead>
        <tr>
          {head('id', 'ID')}
          {head('first_name', 'First Name')}
          {head('last_name', 'Last Name')}
          {head('phone_number', 'Phone')}
          <th>Addresses</th>
          <th>Actions</th>
        </tr>
      </thead>
      <tbody>
        {items.map(c => (
          <tr key={c.id}>
            <td>{c.id}</td>
            <td>{c.first_name}</td>
            <td>{c.last_name}</td>
            <td>{c.phone_number}</td>
            <td>
              <span className="badge">{c.address_count || 0} { (c.address_count||0) === 1 ? 'Only One Address' : 'Addresses' }</span>
            </td>
            <td>
              <Link className="btn" to={`/customers/${c.id}`}>View</Link>
              <Link className="btn" to={`/customers/${c.id}/edit`}>Edit</Link>
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}
