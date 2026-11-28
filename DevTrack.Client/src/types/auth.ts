export interface LoginRequest {
    email: string;
    password: string;
}

export interface RegisterRequest {
    fullName: string;
    email: string;
    password: string;
}

export interface LoginResponse {
    message: string;
}

export interface RegisterResponse {
    message: string;
}

export interface CurrentUser {
    id: string;
    fullName: string;
    email: string;
}