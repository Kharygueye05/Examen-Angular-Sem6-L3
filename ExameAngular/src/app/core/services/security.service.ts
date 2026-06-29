import { Injectable } from '@angular/core';
import { UserLoginRequest, UserLoginResponse } from '../models/user.model';
import { MOCK_USERS } from '../../mocks';
import { ISecurityService } from './interfaces/security.interface.service';
import { BehaviorSubject, Observable, of } from 'rxjs';

@Injectable({
    providedIn: 'root'
})
export class SecurityService implements ISecurityService {

    private readonly TOKEN_KEY = 'token';
    private readonly USER_KEY = 'current-user';
    private currentUserSubject = new BehaviorSubject<UserLoginResponse | null>(null);
    public currentUser: Observable<UserLoginResponse | null> = this.currentUserSubject.asObservable();

    constructor() {
        const saved = this.getCurrentUser();
        if (saved) {
            this.currentUserSubject.next(saved);
        }
    }

    login(userLoginRequest: UserLoginRequest): Observable<UserLoginResponse | null> {
        const users = [...MOCK_USERS];
        const user = users.find(u =>
            u.email === userLoginRequest.email &&
            u.password === userLoginRequest.password
        );

        if (user) {
            const response: UserLoginResponse = {
                token: 'fake-jwt-token-' + Date.now(),
                user: user
            };
            this.saveLocalStorage(response);
            this.currentUserSubject.next(response);
            return of(response);
        }
        return of(null);
    }

    private saveLocalStorage(userLoginResponse: UserLoginResponse) {
        localStorage.setItem(this.TOKEN_KEY, userLoginResponse.token!);
        localStorage.setItem(this.USER_KEY, JSON.stringify(userLoginResponse.user));
    }

    getCurrentUser(): UserLoginResponse | null {
        const userJson = localStorage.getItem(this.USER_KEY);
        if (userJson) {
            return { user: JSON.parse(userJson) };
        }
        return null;
    }

    isAuthenticated(): boolean {
        return localStorage.getItem(this.TOKEN_KEY) !== null;
    }

    logout(): void {
        localStorage.removeItem(this.TOKEN_KEY);
        localStorage.removeItem(this.USER_KEY);
        this.currentUserSubject.next(null);
    }
}