
import api from "./api";

import type {
    LoginRequest,
    RegisterRequest,
    LoginResponse,
    RegisterResponse,
    CurrentUser,
} from "../types/auth";

import {
    getCsrfToken,
    clearCsrfToken,
} from "./csrfService";

export const loginUser = async (
    credentials: LoginRequest
): Promise<LoginResponse> => {
    // Obtain a CSRF token before login
    await getCsrfToken();

    const response = await api.post<LoginResponse>(
        "/auth/login",
        credentials
    );

    // Clear the anonymous request token.
    // AuthContext will obtain a fresh authenticated token.
    clearCsrfToken();

    return response.data;
};

export const registerUser = async (
    userData: RegisterRequest
): Promise<RegisterResponse> => {
    await getCsrfToken();

    const response = await api.post<RegisterResponse>(
        "/auth/register",
        userData
    );

    return response.data;
};

export const getCurrentUser = async (): Promise<CurrentUser> => {
    const response = await api.get<CurrentUser>("/auth/me");

    return response.data;
};

export const logoutUser = async (): Promise<void> => {
    await api.post("/auth/logout");
    clearCsrfToken();
};
