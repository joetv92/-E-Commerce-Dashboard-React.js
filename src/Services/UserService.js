import axios from 'axios';
const USER_API = 'https://localhost:7291/api/User';
const userAxios = axios.create({
  baseURL: USER_API,
  headers: {
    'Accept': 'application/json',
    'Content-Type': 'application/json'
  }
});

export const getUsers = async () => {
  const response = await userAxios.get();
  return response.data;
};