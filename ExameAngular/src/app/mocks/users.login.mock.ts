import { User } from '../core/models/user.model';

export const MOCK_USERS: User[] = [
    {
        id: 1,
        fullName: 'Admin BadWallet',
        email: 'admin@badwallet.com',
        password: 'admin123',
        role: 'ADMIN',
        phoneNumber: '+221770000001',
        walletCode: 'WLT-0000001'
    },
    {
        id: 2,
        fullName: 'Agent Guichet',
        email: 'agent@badwallet.com',
        password: 'agent123',
        role: 'AGENT',
        phoneNumber: '+221770000002',
        walletCode: 'WLT-0000002'
    },
    {
        id: 3,
        fullName: 'Client Test',
        email: 'client@badwallet.com',
        password: 'client123',
        role: 'CLIENT',
        phoneNumber: '+221770000003',
        walletCode: 'WLT-0000003'
    }
];