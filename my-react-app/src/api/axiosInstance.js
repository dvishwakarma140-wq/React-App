import axios from "axios";

const api = axios.create({
    baseURL: "http://localhost:5000/api",
    withCredentials: true
});

const refreshApi = axios.create({
    baseURL: "http://localhost:5000/api",
    withCredentials: true
});

// Access token stays in JavaScript memory.
let accessToken = null;

export const setAccessToken = (token) => {
    accessToken = token;
};

export const getAccessToken = () => accessToken;

// Attach access token.
api.interceptors.request.use((config) => {

    if (accessToken) {
        config.headers.Authorization =
            `Bearer ${accessToken}`;
    }

    return config;
});

// Handle expired access tokens.
let refreshPromise = null;

api.interceptors.response.use(
    response => response,

    async error => {

        const originalRequest = error.config;

        if (
            error.response?.status === 401 &&
            !originalRequest._retry &&
            !originalRequest.url.includes("/auth/login") &&
            !originalRequest.url.includes("/auth/refresh") &&
            !originalRequest.url.includes("/auth/logout")
        ) {

            originalRequest._retry = true;

            try {

                if (!refreshPromise) {

                    refreshPromise = refreshApi.post(
                        "/auth/refresh"
                    ).then(response => {

                        const newToken =
                            response.data.accessToken;

                        setAccessToken(newToken);

                        return newToken;

                    }).finally(() => {

                        refreshPromise = null;

                    });
                }

                const newToken = await refreshPromise;

                originalRequest.headers.Authorization =
                    `Bearer ${newToken}`;

                return api(originalRequest);

            } catch (refreshError) {

                setAccessToken(null);

                window.dispatchEvent(
                    new Event("auth:logout")
                );

                return Promise.reject(refreshError);
            }
        }

        return Promise.reject(error);
    }
);

export default api;