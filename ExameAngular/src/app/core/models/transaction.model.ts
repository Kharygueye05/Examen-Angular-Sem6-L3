export interface Transaction {
    id: number;
    transactionType: 'DEPOSIT' | 'WITHDRAWAL' | 'TRANSFER' | 'PAYMENT';
    amount: number;
    fee?: number;
    description: string;
    senderPhone?: string;
    receiverPhone?: string;
    createdAt: string;
}

export interface TransferRequest {
    senderPhone: string;
    receiverPhone: string;
    amount: number;
}

export interface DepositRequest {
    amount: number;
}

export interface WithdrawRequest {
    phoneNumber: string;
    amount: number;
}