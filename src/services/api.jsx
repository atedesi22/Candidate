import axios from "axios";

// Remplace par l'URL locale ou de production de ton backend Laravel
const API_URL = "http://localhost:8000/api"; // http://127.0.0.1:8000 Exemple pour un backend local

// Crée une instance Axios avec l'URL de base]
const api = axios.create({
    baseURL: API_URL,
    headers: {
        "Content-Type": "application/json",
        "Accept": "application/json",
    },
});

// Intercepteur pour injecter automatiquement le token d'authentification s'il existe
api.interceptors.request.use((config) => {
    const token = localStorage.getItem("token"); // Récupère le token depuis le stockage local
    if (token) {

        config.headers.Authorization = `Bearer ${token}`; // Ajoute le token à l'en-tête Authorization
        
    }
    return config;
}, (error) => {
    return Promise.reject(error);
});

export default api;
