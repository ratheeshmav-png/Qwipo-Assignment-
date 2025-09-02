import React from 'react';

export default function Pagination({ page, pageSize, total, onChange }) {
  const pages = Math.max(1, Math.ceil(total / pageSize));
  const prev = () => onChange(Math.max(1, page - 1));
  const next = () => onChange(Math.min(pages, page + 1));
  return (
    <div className="pagination">
      <button className="btn" onClick={prev} disabled={page <= 1}>Prev</button>
      <span>Page {page} / {pages}</span>
      <button className="btn" onClick={next} disabled={page >= pages}>Next</button>
    </div>
  );
}
