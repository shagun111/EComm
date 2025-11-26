import React, { useEffect, useState } from 'react';
import ProductList from './components/ProductList';
import Filters from './components/Filters';
import Pagination from './components/Pagination';
import { fetchProducts, fetchCategories } from './api';

export default function App(){
  const [products, setProducts] = useState([]);
  const [page, setPage] = useState(1);
  const [limit] = useState(20);
  const [totalPages, setTotalPages] = useState(1);
  const [filters, setFilters] = useState({ category: '', minPrice:'', maxPrice:'', q:'' });
  const [categories, setCategories] = useState([]);

  useEffect(() => {
    loadCategories();
  }, []);

  useEffect(() => {
    loadProducts();
  }, [page, filters]);

  async function loadProducts(){
    const res = await fetchProducts({ page, limit, ...filters });
    setProducts(res.items || []);
    setTotalPages(res.totalPages || 1);
  }

  async function loadCategories(){
    const list = await fetchCategories();
    setCategories(list || []);
  }

  return (
    <div className="container">
      <header>
        <h1>Shop — Phase-1</h1>
      </header>

      <div className="top-controls">
        <Filters filters={filters} setFilters={setFilters} categories={categories} />
      </div>

      <main>
        <ProductList products={products} />
        <Pagination page={page} totalPages={totalPages} setPage={setPage} />
      </main>

      <footer>
        <p>Phase-1: Products + Filters + Paging</p>
      </footer>
    </div>
  );
}
