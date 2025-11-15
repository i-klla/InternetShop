import axios from 'axios';

const shopApi = axios.create({
  baseURL: 'https://api.escuelajs.co/api/v1',
  headers: {
    "Content-Type": "application/json",
    Accept: "application/json",
  }
})

export default shopApi;
