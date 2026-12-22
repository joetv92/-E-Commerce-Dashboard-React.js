// services/CategoryService.js
import axios from 'axios';

const API_BASE_URL = 'https://localhost:7291/api/Category';
const axiosInstance = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Accept': 'application/json',
    'Content-Type': 'application/json'
  }
});

export const getCategories = async () => {
  const response = await axiosInstance.get();
  return response.data;
};

export const createCategory = async (categoryData) => {
  const payload = {
    name: categoryData.name // Champ obligatoire
  };

  const response = await axiosInstance.post('/', payload);
  return response.data;
};

export const updateCategory = async (categoryId, categoryData) => {
  const payload = {
    categoryId: categoryId,
    name: categoryData.name
  };

  const response = await axiosInstance.put(`/`, payload);
  return response.data;
};

export const deleteCategory = async (categoryId) => {
  const response = await axiosInstance.delete(`/${categoryId}`);
  return response.data;
};