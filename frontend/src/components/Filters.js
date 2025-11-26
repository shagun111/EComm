import React from 'react';

export default function Filters({ filters, setFilters, categories }){
  function change(k, v){
    setFilters(prev => ({ ...prev, [k]: v }));
  }

  return (
    <div className="filters">
      <select value={filters.category} onChange={e=>change('category', e.target.value)}>
        <option value="">All categories</option>
        {categories.map(c => <option key={c.category} value={c.category}>{c.category} ({c.count})</option>)}
      </select>

      <input placeholder="min price" value={filters.minPrice} onChange={e=>change('minPrice', e.target.value)} />
      <input placeholder="max price" value={filters.maxPrice} onChange={e=>change('maxPrice', e.target.value)} />
      <input placeholder="search" value={filters.q} onChange={e=>change('q', e.target.value)} />
      <button className="btn" onClick={()=>{ setFilters({ category:'', minPrice:'', maxPrice:'', q:'' }) }}>Reset</button>
    </div>
  );
}
