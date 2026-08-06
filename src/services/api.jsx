import axios from "axios";

const api = axios.create({
    baseURL: "http://localhost:8080",
    timeout: 10000, // Tempo limite de 10 segundos
});

//utilize a base url do backend para fazer as requisições, caso o backend esteja em outro endereço, altere a baseURL acima

//"http://172.19.0.49/pizzariateste/api/v1" > api do professor, só usa na escola

//"http://localhost:8080" > api do backend local, use essa para desenvolvimento

export default api;