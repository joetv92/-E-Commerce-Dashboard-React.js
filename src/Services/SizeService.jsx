// services/sizeService.js
import axios from 'axios';

const API_BASE_URL = 'https://localhost:7291/api/Size';
const axiosInstance = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Accept': 'application/json',
    'Content-Type': 'application/json'
  }
});
export const getSizes = async () => {
  const response = await axiosInstance.get();
  return response.data;
};
export const createSize = async (sizeData) => {
  const payload = {
    name: sizeData.name // Le nom de la taille (S, M, L, XL, etc.)
  };

  const response = await axiosInstance.post('/', payload);
  return response.data;
};

export const updateSize = async (sizeId, sizeData) => {
  const payload = {
    sizeId: sizeId,
    name: sizeData.name
  };

  const response = await axiosInstance.put(`/`, payload);
  return response.data;
};

export const deleteSize = async (sizeId) => {
  const response = await axiosInstance.delete(`/${sizeId}`);
  return response.data;
};