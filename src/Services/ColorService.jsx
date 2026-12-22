// services/tagService.js
import axios from 'axios';

const API_BASE_URL = 'https://localhost:7291/api/Color';
const axiosInstance = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Accept': 'application/json',
    'Content-Type': 'application/json'
  }
});

export const getColors = async () => {
  const response = await axiosInstance.get();
  return response.data;
};

export const createColor = async (colorData) => {
  const payload = {
    name: colorData.name, // Champ obligatoire
    hexCode: colorData.hexCode || null // Champ optionnel
  };

  const response = await axiosInstance.post('/', payload);
  return response.data;
};

export const updateColor = async (colorId, colorData) => {
  const payload = {
    colorId: colorId,
    name: colorData.name,
    hexCode: colorData.hexCode || null
  };

  const response = await axiosInstance.put(`/`, payload);
  return response.data;
};

export const deleteColor = async (colorId) => {
  const response = await axiosInstance.delete(`/${colorId}`);
  return response.data;
};