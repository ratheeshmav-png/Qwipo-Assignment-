import React from 'react';
import { Link, useLocation } from 'react-router-dom';

export default function Navbar() {
  const { pathname } = useLocation();
  return (
    <header className="header">
      <div className="header-inner">
        <div className="brand">Qwipo CRM</div>
        <nav className="navgap">
          <Link className="btn" to="/customers">Customers</Link>
          {pathname !== '/customers/new' && (
            <Link className="btn primary" to="/customers/new">New Customer</Link>
          )}
        </nav>
      </div>
    </header>
  );
}
