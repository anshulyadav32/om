import axios from 'axios';
import { Product } from '../types';

const api = axios.create({
  baseURL: 'http://localhost:5000/api',
});

export const productApi = {
  getAll: () => api.get<Product[]>('/products').then((res) => res.data),
  getById: (id: string) => api.get<Product>(`/products/${id}`).then((res) => res.data),
  create: (product: Omit<Product, 'id'>) => api.post<Product>('/products', product).then((res) => res.data),
  update: (id: string, product: Partial<Product>) => api.put<Product>(`/products/${id}`, product).then((res) => res.data),
  delete: (id: string) => api.delete(`/products/${id}`),
  uploadImage: (file: File) => {
    const formData = new FormData();
    formData.append('image', file);
    return api.post<{ imageUrl: string }>('/upload', formData, {
      headers: { 'Content-Type': 'multipart/form-data' }
    }).then(res => res.data);
  }
};

export const orderApi = {
  create: (orderData: any) => api.post('/orders', orderData).then((res) => res.data),
};

export default api;
