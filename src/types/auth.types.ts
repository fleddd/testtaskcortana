
export interface AuthLoginResponse {
    id: string;
    name: string;
    email: string;
}

export interface AuthLoginRequest {
    email: string;
    password: string;
}

export interface User extends AuthLoginResponse { }

export interface AuthRegisterRequest {
    name: string;
    email: string;
    password: string;
}

export interface AuthRegisterResponse {
    message: string;
}

export interface AuthForm {
    name?: string;
    email: string;
    password: string;
}