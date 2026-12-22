// services/newsletterSubscriberService.js
import axios from 'axios';

// Configuration identique à bannerService.js
const API_BASE_URL = 'https://localhost:7291/api/Newsletter';
axios.defaults.baseURL = API_BASE_URL;

// Mêmes headers CORS
axios.defaults.headers.common['Accept'] = 'application/json';
axios.defaults.headers.common['Content-Type'] = 'application/json';


export const getNewsletters = async () => {
  const response = await axios.get();
  return response.data;
};

export const createNewsletter = async (newsletterData) => {
  const payload = {
    email: newsletterData.email, // Champ obligatoire
    isActive: Boolean(newsletterData.isActive) ?? true // Valeur par défaut true
    // subscribed_at est géré automatiquement par le serveur
  };

  const response = await axios.post('/', payload);
  return response.data;
};

export const updateNewsletter = async (subscriberId, newsletterData) => {
  const payload = {
    subscriberId: subscriberId,
    email: newsletterData.email,
    isActive: Boolean(newsletterData.isActive)
  };

  const response = await axios.put(`/`, payload);
  return response.data;
};

export const deleteNewsletter = async (subscriberId) => {
  const response = await axios.delete(`/${subscriberId}`);
  return response.data;
};