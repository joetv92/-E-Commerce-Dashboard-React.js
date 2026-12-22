import axios from 'axios';
const NEWSLETTER_API = 'https://localhost:7291/api/Newsletter';
const newsletterAxios = axios.create({
  baseURL: NEWSLETTER_API,
  headers: {
    'Accept': 'application/json',
    'Content-Type': 'application/json'
  }
});

export const getNewsletters = async (page = 1, take = 10) => {
  const response = await newsletterAxios.get('', {
    params: {
      page: page,
      take: take
    }
  });
  return response.data;
};