import { run } from './db.js';
import { migrate } from './db.js';

(async () => {
  await migrate();

  await run('DELETE FROM addresses');
  await run('DELETE FROM customers');

  const customers = [
    ['Asha', 'Iyer', '9999911111'],
    ['Rahul', 'Sharma', '9999922222'],
    ['Priya', 'Verma', '9999933333'],
  ];

  const ids = [];
  for (const [f, l, p] of customers) {
    const { id } = await run('INSERT INTO customers(first_name,last_name,phone_number) VALUES(?,?,?)', [f, l, p]);
    ids.push(id);
  }

  const addresses = [
    [ids[0], '12 MG Road', 'Bengaluru', 'Karnataka', '560001'],
    [ids[0], '221B Residency', 'Bengaluru', 'Karnataka', '560002'],
    [ids[1], '7 Marine Drive', 'Mumbai', 'Maharashtra', '400001'],
    [ids[2], 'DLF Phase 1', 'Gurugram', 'Haryana', '122002'],
  ];

  for (const [cid, ad, city, state, pin] of addresses) {
    await run('INSERT INTO addresses(customer_id,address_details,city,state,pin_code) VALUES(?,?,?,?,?)', [cid, ad, city, state, pin]);
  }

  console.log('Seed complete');
  process.exit(0);
})();
