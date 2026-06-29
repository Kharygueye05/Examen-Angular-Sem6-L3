import { User } from '../core/models/user.model';

export const MOCK_USERS: User[] = [
    {
        id: 1,
        fullName: 'Admin BadWallet',
        email: 'admin@badwallet.com',
        password: 'admin123',
        role: 'ADMIN'
    },
    {
        id: 2,
        fullName: 'Agent Guichet',
        email: 'agent@badwallet.com',
        password: 'agent123',
        role: 'AGENT'
    },
    {
        id: 3,
        fullName: 'Client Test',
        email: 'client@badwallet.com',
        password: 'client123',
        role: 'CLIENT'
    }
];