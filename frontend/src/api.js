import axios from 'axios';
const BASE = process.env.REACT_APP_API_BASE || 'http://localhost:5000';

export async function fetchProducts(params){
  const resp = await axios.get(`${BASE}/api/products`, { params });
  return resp.data;
}

export async function fetchCategories(){
  const resp = await axios.get(`${BASE}/api/products/categories/list`);
  return resp.data;
}
