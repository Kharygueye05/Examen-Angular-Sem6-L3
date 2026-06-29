export interface User {
    id: number;
    fullName?: string;
    email: string;
    password: string;
    role: UserRole;
    phoneNumber?: string;
    walletCode?: string;
}

export type UserRole = 'CLIENT' | 'AGENT' | 'ADMIN';

export interface UserLoginRequest {
    email: string;
    password: string;
}

export interface UserLoginResponse {
    token?: string;
    user: User;
}