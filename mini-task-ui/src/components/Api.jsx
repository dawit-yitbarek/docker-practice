import axios from "axios";
const BackEndUrl = "http://localhost:5000";
const publicApi = axios.create({
    baseURL: BackEndUrl,
    withCredentials: true,
});

const protectedApi = axios.create({
    baseURL: BackEndUrl,
    withCredentials: true,
});

// Request interceptor: add access token
protectedApi.interceptors.request.use(
    (config) => {
        const token = localStorage.getItem("token");
        if (token) {
            config.headers.authorization = `Bearer ${token}`;
        }
        return config;
    },
    (error) => Promise.reject(error)
);

export { publicApi, protectedApi };