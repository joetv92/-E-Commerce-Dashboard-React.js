// services/promotionService.js
import axios from 'axios';

// 1. URL CORRECTE pour les marques
const PROMOTION_API = 'https://localhost:7291/api/Promotion'; // À confirmer avec votre backend
const PRODUCT_API = 'https://localhost:7291/api/Product';
const promotionAxios = axios.create({
  baseURL: PROMOTION_API,
  headers: {
    'Accept': 'application/json',
    'Content-Type': 'application/json'
  }
});


export const getPromotions = async () => {
  const response = await promotionAxios.get('/');
  return response.data;
};
// Fonction pour préparer le payload
const preparePromotionPayload = (promotionData) => ({
  name: promotionData.name,
  discountValue: Number(promotionData.discountValue),
  isActive: Boolean(promotionData.isActive),
  promotionProducts: promotionData.productIds.map(productId => ({ productId: Number(productId) }))
}); 
export const createPromotion = async (promotionData) => {
  const payload = preparePromotionPayload(promotionData);
  const response = await promotionAxios.post('/', payload);
  return response.data;
};

export const updatePromotion = async (promotionId, promotionData) => {
  const payload = {
    promotionId: Number(promotionId),
    ...preparePromotionPayload(promotionData)
  };
  const response = await promotionAxios.put(`/`, payload);
  return response.data;
}; 
export const deletePromotion = async (promotionId) => {
  const response = await promotionAxios.delete(`/${promotionId}`);
  return response.data;
};

export const assignProductsToPromotion = async (promotionId, productIds) => {
  const response = await promotionAxios.post(`/${promotionId}/products`, { productIds });
  return response.data;
};

export const getPromotionProducts = async (promotionId) => {
  const response = await promotionAxios.get(`/${promotionId}/products`);
  return response.data;
};

export const getAllProducts = async () => {
  const response = await axios.get(PRODUCT_API);
  return response.data;
};