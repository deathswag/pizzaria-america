import axios from "axios";


const api = axios.create({
  baseURL: "http://localhost:8080",
  timeout: 10000, // tempo maximo de resposta 10s
})

export default api;


// utilize em baseurl

// http://172.19.0.49/pizzariateste/api/v1 -> api do professor "só funciona na escola"

// http://localhost:8080/api/v1 -> api local