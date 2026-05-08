import axios from 'axios';
import { mockProducts, mockUser } from './mockData';

const API_BASE_URL = 'https://dummyjson.com';

const api = axios.create({
  baseURL: API_BASE_URL,
});

// Add token to requests if it exists
api.interceptors.request.use((config) => {
  const token = localStorage.getItem('token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

// Auth API - Using mock data for demo
export const authAPI = {
  login: (username, password) => {
    return new Promise((resolve, reject) => {
      setTimeout(() => {
        if (username === 'emilys' && password === 'emilyspass') {
          resolve({ data: mockUser });
        } else {
          reject({ 
            response: { 
              data: { message: 'Invalid credentials. Try emilys/emilyspass' } 
            } 
          });
        }
      }, 500); // Simulate network delay
    });
  },
};

// Products API - Using mock data for demo
export const productsAPI = {
  getAllProducts: () => {
    return new Promise((resolve) => {
      setTimeout(() => {
        resolve({ data: { products: mockProducts } });
      }, 300);
    });
  },
  getProductsByCategory: (category) => {
    return new Promise((resolve) => {
      setTimeout(() => {
        const filtered = mockProducts.filter(p => p.category === category);
        resolve({ data: { products: filtered } });
      }, 300);
    });
  },
  getCategories: () => {
    return new Promise((resolve) => {
      const categories = [...new Set(mockProducts.map(p => p.category))];
      setTimeout(() => {
        resolve({ data: categories });
      }, 300);
    });
  },
  getProductById: (id) => {
    return new Promise((resolve) => {
      const product = mockProducts.find(p => p.id === id);
      setTimeout(() => {
        resolve({ data: product });
      }, 300);
    });
  },
};

export default api;
