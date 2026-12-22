import axios from 'axios';
const ORDER_API = 'https://localhost:7291/api/Order';
const orderAxios = axios.create({
  baseURL: ORDER_API,
  headers: {
    'Accept': 'application/json',
    'Content-Type': 'application/json'
  }
});

export const getOrders = async () => {
  const response = await orderAxios.get();
  return response.data;
};