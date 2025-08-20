import axiosClient from './axiosClient';

export async function fetchProducts() {
  const res = await axiosClient.get('/products');
  // Expecting: [ { _id, name, price, image?, description?, countInStock? } ]
  return res.data || [];
}

export async function fetchProductById(id) {
  const res = await axiosClient.get(`/products/${id}`);
  return res.data;
}
