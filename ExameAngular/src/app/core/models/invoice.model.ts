export interface Invoice {
    id: number;
    reference: string;
    walletCode: string;
    providerName: string;
    amount: number;
    description: string;
    dueDate: string;
    paid: boolean;
}

export interface InvoiceSeedRequest {
    walletCode: string;
    providerName: string;
    months: number;
}