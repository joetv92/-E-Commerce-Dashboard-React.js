// services/productService.js
import axios from 'axios';

// Configuration de base
const PRODUCT_API = 'https://localhost:7291/api/Product';
const COLOR_API = 'https://localhost:7291/api/Color';
const SIZE_API = 'https://localhost:7291/api/Size';
const CATEGORY_API = 'https://localhost:7291/api/Category';
const BRAND_API = 'https://localhost:7291/api/Brand';// À confirmer avec votre backend
// Configuration axios pour les produits
const productAxios = axios.create({
  baseURL: PRODUCT_API,
  headers: {
    'Accept': 'application/json',
    'Content-Type': 'application/json'
  }
});

export const getProducts = async () => {
  const response = await productAxios.get();
  return response.data;
};
// Fonction pour préparer le payload
const prepareProductPayload = (productData) => ({
  name: productData.name,
  description: productData.description,
  sku: productData.sku,
  price: Number(productData.price),
  stockQuantity: Number(productData.stockQuantity),
  categoryId: Number(productData.categoryId),
  brandId: Number(productData.brandId),
  isFeatured: Boolean(productData.isFeatured),
  isSale: Boolean(productData.isSale),
  isNew: Boolean(productData.isNew),
  productColors: productData.colors.map(colorId => ({ colorId: Number(colorId) })),
  productSizes: productData.sizes.map(sizeId => ({ sizeId: Number(sizeId) }))
});
export const createProduct = async (productData) => {
  const payload = prepareProductPayload(productData);
  const response = await productAxios.post('/', payload);
  return response.data;
};

export const updateProduct = async (productId, productData) => {
  const payload = {
    productId: Number(productId),
    ...prepareProductPayload(productData)
  };
  const response = await productAxios.put(`/`, payload);
  return response.data;
};

export const deleteProduct = async (productId) => {
  const response = await productAxios.delete(`/${productId}`);
  return response.data;
};

// Récupération des catégories et marques
export const getCategories = async () => {
  const response = await axios.get(CATEGORY_API);
  return response.data;
};

export const getBrands = async () => {
  const response = await axios.get(BRAND_API);
  return response.data;
};
export const getColors = async () => {
  const response = await axios.get(COLOR_API);
  return response.data;
};

export const getSizes = async () => {
  const response = await axios.get(SIZE_API);
  return response.data;
};