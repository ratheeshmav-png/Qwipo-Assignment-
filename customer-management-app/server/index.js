import express from 'express';
import cors from 'cors';
import morgan from 'morgan';
import dotenv from 'dotenv';
import { migrate } from './db.js';
import {
  listCustomers,
  getCustomer,
  createCustomer,
  updateCustomer,
  deleteCustomer,
  listAddresses,
  createAddress,
  updateAddress,
  deleteAddress,
} from './queries.js';

dotenv.config();

const app = express();
app.use(cors());
app.use(express.json());
app.use(morgan('dev'));

app.get('/api/health', (req, res) => res.json({ ok: true }));

app.get('/api/customers', async (req, res, next) => {
  try {
    const { q, city, state, pin, sortBy, sortOrder, page = '1', pageSize = '10' } = req.query;
    const { rows, total } = await listCustomers({
      q, city, state, pin,
      sortBy, sortOrder,
      page: parseInt(page, 10) || 1,
      pageSize: parseInt(pageSize, 10) || 10,
    });
    res.json({ message: 'success', data: rows, total });
  } catch (e) { next(e); }
});

app.get('/api/customers/:id', async (req, res, next) => {
  try {
    const row = await getCustomer(req.params.id);
    if (!row) return res.status(404).json({ error: 'Customer not found' });
    res.json({ message: 'success', data: row });
  } catch (e) { next(e); }
});

app.post('/api/customers', async (req, res, next) => {
  try {
    const created = await createCustomer(req.body);
    res.status(201).json({ message: 'created', data: created });
  } catch (e) { next(e); }
});

app.put('/api/customers/:id', async (req, res, next) => {
  try {
    const updated = await updateCustomer(req.params.id, req.body);
    if (!updated) return res.status(404).json({ error: 'Customer not found' });
    res.json({ message: 'updated', data: updated });
  } catch (e) { next(e); }
});

app.delete('/api/customers/:id', async (req, res, next) => {
  try {
    const ok = await deleteCustomer(req.params.id);
    if (!ok) return res.status(404).json({ error: 'Customer not found' });
    res.json({ message: 'deleted' });
  } catch (e) { next(e); }
});

app.get('/api/customers/:id/addresses', async (req, res, next) => {
  try {
    const data = await listAddresses(req.params.id);
    res.json({ message: 'success', data });
  } catch (e) { next(e); }
});

app.post('/api/customers/:id/addresses', async (req, res, next) => {
  try {
    const created = await createAddress(req.params.id, req.body);
    res.status(201).json({ message: 'created', data: created });
  } catch (e) { next(e); }
});

app.put('/api/addresses/:addressId', async (req, res, next) => {
  try {
    const updated = await updateAddress(req.params.addressId, req.body);
    if (!updated) return res.status(404).json({ error: 'Address not found' });
    res.json({ message: 'updated', data: updated });
  } catch (e) { next(e); }
});

app.delete('/api/addresses/:addressId', async (req, res, next) => {
  try {
    const ok = await deleteAddress(req.params.addressId);
    if (!ok) return res.status(404).json({ error: 'Address not found' });
    res.json({ message: 'deleted' });
  } catch (e) { next(e); }
});

app.use((err, req, res, next) => {
  console.error(err);
  const msg = err.message || 'Server error';
  res.status(400).json({ error: msg });
});

const PORT = process.env.PORT || 5000;

migrate().then(() => {
  app.listen(PORT, () => console.log(`API running on http://localhost:${PORT}`));
});
