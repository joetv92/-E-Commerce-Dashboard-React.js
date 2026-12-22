// services/brandService.js
import axios from 'axios';

// 1. URL CORRECTE pour les marques
const API_BASE_URL = 'https://localhost:7291/api/Brand'; // À confirmer avec votre backend
const axiosInstance = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Accept': 'application/json',
    'Content-Type': 'application/json'
  }
});

export const getBrands = async () => {
  const response = await axiosInstance.get();
  return response.data;
};

export const createBrand = async (brandData) => {
  const payload = {
    name: brandData.name // Champ obligatoire
  };

  const response = await axiosInstance.post('/', payload);
  return response.data;
};

export const updateBrand = async (brandId, brandData) => {
  const payload = {
    brandId: brandId,
    name: brandData.name
  };

  const response = await axiosInstance.put(`/`, payload);
  return response.data;
};

export const deleteBrand = async (brandId) => {
  const response = await axiosInstance.delete(`/${brandId}`);
  return response.data;
};