import axios from 'axios';

const API_URL = process.env.REACT_APP_API_URL || 'http://localhost:5000/api';

export const api = {
  // KOS
  getKos: (params) => axios.get(`${API_URL}/kos`, { params }),
  getKosById: (id) => axios.get(`${API_URL}/kos/${id}`),
  createKos: (data) => axios.post(`${API_URL}/kos`, data),
  updateKos: (id, data) => axios.put(`${API_URL}/kos/${id}`, data),
  deleteKos: (id) => axios.delete(`${API_URL}/kos/${id}`),

  // BOOKING
  createBooking: (data) => axios.post(`${API_URL}/booking`, data),
  getMyBookings: () => axios.get(`${API_URL}/booking/my`),
  getAllBookings: () => axios.get(`${API_URL}/booking`),
  updateBookingStatus: (id, data) => axios.put(`${API_URL}/booking/${id}/status`, data),
  deleteBooking: (id) => axios.delete(`${API_URL}/booking/${id}`),

  // UPLOAD
  uploadImage: (formData) => axios.post(`${API_URL}/upload/image`, formData, {
    headers: { 'Content-Type': 'multipart/form-data' }
  }),

  // USERS (admin)
  getUsers: () => axios.get(`${API_URL}/auth/users`),
};

export const formatRupiah = (num) =>
  new Intl.NumberFormat('id-ID', { style: 'currency', currency: 'IDR', minimumFractionDigits: 0 }).format(num);

export const formatDate = (dateStr) =>
  new Date(dateStr).toLocaleDateString('id-ID', { day: 'numeric', month: 'long', year: 'numeric' });
