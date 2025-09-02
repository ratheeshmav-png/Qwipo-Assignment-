import React, { useEffect, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import api from '../api';
import SearchFilters from '../components/SearchFilters';
import CustomerTable from '../components/CustomerTable';
import Pagination from '../components/Pagination';

export default function CustomerListPage() {
  const [data, setData] = useState([]);
  const [total, setTotal] = useState(0);
  const [loading, setLoading] = useState(false);
  const [searchParams, setSearchParams] = useSearchParams();

  const page = parseInt(searchParams.get('page') || '1', 10);
  const pageSize = parseInt(searchParams.get('pageSize') || '10', 10);
  const sortBy = searchParams.get('sortBy') || 'id';
  const sortOrder = searchParams.get('sortOrder') || 'ASC';
  const q = searchParams.get('q') || '';
  const city = searchParams.get('city') || '';
  const state = searchParams.get('state') || '';
  const pin = searchParams.get('pin') || '';

  useEffect(() => {
    async function fetchData() {
      setLoading(true);
      try {
        const { data } = await api.get('/customers', { params: { page, pageSize, sortBy, sortOrder, q, city, state, pin } });
        setData(data.data);
        setTotal(data.total || 0);
      } catch (e) { console.error(e); }
      setLoading(false);
    }
    fetchData();
  }, [page, pageSize, sortBy, sortOrder, q, city, state, pin]);

  function updateParams(update) {
    const next = new URLSearchParams(searchParams);
    Object.entries(update).forEach(([k, v]) => {
      if (v === '' || v == null) next.delete(k); else next.set(k, v);
    });
    setSearchParams(next);
  }

  function onApply(filters) { updateParams({ ...filters, page: 1 }); }
  function onClear() { setSearchParams({}); }

  function onSort(key) { updateParams({ sortBy: key, sortOrder: sortBy === key && sortOrder === 'ASC' ? 'DESC' : 'ASC' }); }
  function onPageChange(p) { updateParams({ page: p }); }

  return (
    <div className="container">
      <h2>Customers</h2>
      <SearchFilters initial={{ q, city, state, pin }} onApply={onApply} onClear={onClear} />
      {loading ? <div className="card">Loading...</div> : (
        <>
          <CustomerTable items={data} sortBy={sortBy} sortOrder={sortOrder} onSort={onSort} />
          <div style={{ marginTop: 12 }}>
            <Pagination page={page} pageSize={pageSize} total={total} onChange={onPageChange} />
          </div>
        </>
      )}
    </div>
  );
}
