// services/tagService.js
import axios from 'axios';

const API_BASE_URL = 'https://localhost:7291/api/Tag';
const axiosInstance = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Accept': 'application/json',
    'Content-Type': 'application/json'
  }
});

export const getTags = async () => {
  const response = await axiosInstance.get();
  return response.data;
};

export const createTag = async (tagData) => {
  const payload = {
    name: tagData.name, // Champ obligatoire
    description: tagData.description || null,
    cssClass: tagData.cssClass || null,
    isActive: Boolean(tagData.isActive) ?? true // Valeur par défaut true
  };

  const response = await axiosInstance.post('/', payload);
  return response.data;
};

export const updateTag = async (tagId, tagData) => {
  const payload = {
    tagId: tagId,
    name: tagData.name,
    description: tagData.description || null,
    cssClass: tagData.cssClass || null,
    isActive: Boolean(tagData.isActive)
  };

  const response = await axiosInstance.put(`/`, payload);
  return response.data;
};

export const deleteTag = async (tagId) => {
  const response = await axiosInstance.delete(`/${tagId}`);
  return response.data;
};