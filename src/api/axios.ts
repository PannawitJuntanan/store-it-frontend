import axios from 'axios';

// ⚠️ เปลี่ยน Port ตรงนี้ให้ตรงกับ Backend ของคุณ
const BASE_URL = 'http://localhost:5198/api';

const api = axios.create({
    baseURL: BASE_URL,
    headers: {
        'Content-Type': 'application/json',
    },
});

// Middleware: ฝัง Token ไปกับทุก Request โดยอัตโนมัติ
api.interceptors.request.use((config) => {
    const token = localStorage.getItem('token');
    if (token) {
        config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
});

export default api;