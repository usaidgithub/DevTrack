import axios from "axios";

import { getStoredCsrfToken } from "./csrfToken";

const api = axios.create({
    baseURL:  import.meta.env.VITE_API_URL,
    headers: {
        "Content-Type": "application/json",
    },
    withCredentials: true,
});

// Attach CSRF token to state-changing requests
api.interceptors.request.use((config) => {
    const method = config.method?.toLowerCase();

    const requiresCsrf = [
        "post",
        "put",
        "patch",
        "delete",
    ].includes(method ?? "");

    if (requiresCsrf) {
        const csrfToken = getStoredCsrfToken();

        if (csrfToken) {
            config.headers.set(
                "X-CSRF-TOKEN",
                csrfToken
            );
        }
    }

    return config;
});

export default api;