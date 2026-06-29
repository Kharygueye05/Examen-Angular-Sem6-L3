export interface Wallet {
    id: number;
    phoneNumber: string;
    code: string;
    email: string;
    balance: number;
    currency: string;
    createdAt: string;
}

export interface WalletCreateRequest {
    phoneNumber: string;
    email: string;
    initialBalance: number;
    code: string;
    currency: string;
}

export interface WalletListResponse {
    content: Wallet[];
    totalElements: number;
    totalPages: number;
    size: number;
    number: number;
}