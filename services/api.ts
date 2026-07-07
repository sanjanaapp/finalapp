import axios from 'axios';

const API = axios.create({
  baseURL: 'http://10.241.22.232:3001'
});

export default API;