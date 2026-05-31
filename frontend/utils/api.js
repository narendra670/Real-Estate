import axios from 'axios';

const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000/api';

const api = axios.create({
  baseURL: API_URL,
  headers: {
    'Content-Type': 'application/json',
  },
  withCredentials: true,
});

export const getProperties = async (params = {}) => {
  const response = await api.get('/properties', { params });
  return response.data;
};

export const getSingleProperty = async (id) => {
  const response = await api.get(`/properties/${id}`);
  return response.data;
};

export const createBooking = async (bookingData) => {
  const response = await api.post('/bookings', bookingData);
  return response.data;
};

export const getCart = async (sessionId) => {
  const response = await api.get('/cart', { params: { sessionId } });
  return response.data;
};

export const addToCartApi = async (sessionId, propertyId) => {
  const response = await api.post('/cart/add', { sessionId, propertyId });
  return response.data;
};

export const removeFromCartApi = async (sessionId, propertyId) => {
  const response = await api.post('/cart/remove', { sessionId, propertyId });
  return response.data;
};

export const clearCartApi = async (sessionId) => {
  const response = await api.post('/cart/clear', { sessionId });
  return response.data;
};

export const submitContact = async (contactData) => {
  const response = await api.post('/contacts', contactData);
  return response.data;
};

export default api;
