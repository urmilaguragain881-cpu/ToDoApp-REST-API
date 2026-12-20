import axios from 'axios';

const apiClient = axios.create({
    baseURL: import.meta.env.VITE_API_BASE_URL //pulled from .env
});

// Attach JWT token to every request
apiClient.interceptors.request.use(config => {
    const token = localStorage.getItem('token');

    if (token) {
        config.headers.Authorization = `Bearer ${token}`;
    }

    return config;
});

// Handle API errors
apiClient.interceptors.response.use(
    response => response,
    error => {
        console.error('API ERROR:', error.response?.data || error.message);
        return Promise.reject(error);
    }
);

export default apiClient;
