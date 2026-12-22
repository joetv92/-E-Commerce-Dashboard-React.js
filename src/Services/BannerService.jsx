// services/bannerService.js
import axios from 'axios';

// 1. URL CORRECTE pour les marques
const API_BASE_URL = 'https://localhost:7291/api/Banner'; // À confirmer avec votre backend
const axiosInstance = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Accept': 'application/json',
    'Content-Type': 'application/json'
  }
});

export const getBanners = async () => {
  const response = await axiosInstance.get();
  return response.data;
};

export const createBanner = async (bannerData) => {
  const payload = {
    title: bannerData.title,
    subtitle: bannerData.subtitle || null, // Gère les valeurs optionnelles
    imageUrl: '1',
    buttonText: bannerData.buttonText || null,
    buttonUrl: bannerData.buttonUrl || null,
    isActive: Boolean(bannerData.isActive), // Force la conversion en booléen
    displayOrder: Number(bannerData.displayOrder) || 0 // Valeur par défaut
  };

  const response = await axiosInstance.post('/', payload, {});
  return response.data;
};

export const updateBanner = async (bannerId, bannerData) => {
  
  // Append all fields to formData
  const payload = {
    bannerId: bannerId,
    title: bannerData.title,
    subtitle: bannerData.subtitle || null, // Gère les valeurs optionnelles
    imageUrl: '1',
    buttonText: bannerData.buttonText || null,
    buttonUrl: bannerData.buttonUrl || null,
    isActive: Boolean(bannerData.isActive), // Force la conversion en booléen
    displayOrder: Number(bannerData.displayOrder) || 0 // Valeur par défaut
  };

  const response = await axiosInstance.put(`/`, payload, {});
  return response.data;
};

export const deleteBanner = async (bannerId) => {
  const response = await axiosInstance.delete(`/${bannerId}`);
  return response.data;
};

export const uploadBannerImage = async (imageFile) => {
  const formData = new FormData();
  formData.append('image', imageFile);
  
  const response = await axiosInstance.post("/", formData, {
    headers: {
      'Content-Type': 'multipart/form-data'
    }
  });
  
  return response.data.imageUrl;
};