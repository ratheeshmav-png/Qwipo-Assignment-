import { all, get, run } from './db.js';

function buildCustomerListQuery({ q, city, state, pin, sortBy = 'id', sortOrder = 'ASC', page = 1, pageSize = 10 }) {
  const where = [];
  const params = [];

  if (q) {
    where.push('(c.first_name LIKE ? OR c.last_name LIKE ? OR c.phone_number LIKE ?)');
    const like = `%${q}%`;
    params.push(like, like, like);
  }

  if (city) { where.push('EXISTS (SELECT 1 FROM addresses a WHERE a.customer_id = c.id AND a.city LIKE ?)'); params.push(`%${city}%`); }
  if (state) { where.push('EXISTS (SELECT 1 FROM addresses a WHERE a.customer_id = c.id AND a.state LIKE ?)'); params.push(`%${state}%`); }
  if (pin) { where.push('EXISTS (SELECT 1 FROM addresses a WHERE a.customer_id = c.id AND a.pin_code LIKE ?)'); params.push(`%${pin}%`); }

  const orderable = new Set(['id', 'first_name', 'last_name', 'phone_number']);
  const safeSortBy = orderable.has(sortBy) ? sortBy : 'id';
  const safeOrder = String(sortOrder).toUpperCase() === 'DESC' ? 'DESC' : 'ASC';

  const offset = (page - 1) * pageSize;

  const base = `FROM customers c ${where.length ? 'WHERE ' + where.join(' AND ') : ''}`;

  const dataSql = `SELECT c.*, (
      SELECT COUNT(*) FROM addresses a WHERE a.customer_id = c.id
    ) AS address_count ${base}
    ORDER BY ${safeSortBy} ${safeOrder}
    LIMIT ? OFFSET ?`;

  const countSql = `SELECT COUNT(*) as total ${base}`;

  return { dataSql, countSql, params, pageSize, offset };
}

export async function listCustomers(opts) {
  const { dataSql, countSql, params, pageSize, offset } = buildCustomerListQuery(opts);
  const rows = await all(dataSql, [...params, pageSize, offset]);
  const totalRow = await get(countSql, params);
  return { rows, total: totalRow.total };
}

export async function getCustomer(id) {
  const customer = await get('SELECT * FROM customers WHERE id = ?', [id]);
  if (!customer) return null;
  const addresses = await all('SELECT * FROM addresses WHERE customer_id = ? ORDER BY id DESC', [id]);
  return { ...customer, addresses };
}

export async function createCustomer(body) {
  const { first_name, last_name, phone_number } = body;
  if (!first_name || !last_name || !phone_number) throw new Error('Missing required fields');
  const { id } = await run('INSERT INTO customers(first_name, last_name, phone_number) VALUES(?,?,?)', [first_name, last_name, phone_number]);
  return await getCustomer(id);
}

export async function updateCustomer(id, body) {
  const existing = await get('SELECT * FROM customers WHERE id = ?', [id]);
  if (!existing) return null;
  const first_name = body.first_name ?? existing.first_name;
  const last_name = body.last_name ?? existing.last_name;
  const phone_number = body.phone_number ?? existing.phone_number;
  await run('UPDATE customers SET first_name = ?, last_name = ?, phone_number = ? WHERE id = ?', [first_name, last_name, phone_number, id]);
  return await getCustomer(id);
}

export async function deleteCustomer(id) {
  const { changes } = await run('DELETE FROM customers WHERE id = ?', [id]);
  return changes > 0;
}

export async function listAddresses(customerId) {
  return await all('SELECT * FROM addresses WHERE customer_id = ? ORDER BY id DESC', [customerId]);
}

export async function createAddress(customerId, body) {
  const { address_details, city, state, pin_code } = body;
  if (!address_details || !city || !state || !pin_code) throw new Error('Missing address fields');
  const { id } = await run('INSERT INTO addresses(customer_id, address_details, city, state, pin_code) VALUES(?,?,?,?,?)', [customerId, address_details, city, state, pin_code]);
  return await get('SELECT * FROM addresses WHERE id = ?', [id]);
}

export async function updateAddress(addressId, body) {
  const existing = await get('SELECT * FROM addresses WHERE id = ?', [addressId]);
  if (!existing) return null;
  const address_details = body.address_details ?? existing.address_details;
  const city = body.city ?? existing.city;
  const state = body.state ?? existing.state;
  const pin_code = body.pin_code ?? existing.pin_code;
  await run('UPDATE addresses SET address_details=?, city=?, state=?, pin_code=? WHERE id=?', [address_details, city, state, pin_code, addressId]);
  return await get('SELECT * FROM addresses WHERE id = ?', [addressId]);
}

export async function deleteAddress(addressId) {
  const { changes } = await run('DELETE FROM addresses WHERE id = ?', [addressId]);
  return changes > 0;
}
