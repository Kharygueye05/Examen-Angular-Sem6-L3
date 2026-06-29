import { InjectionToken } from "@angular/core";
import { UserLoginRequest, UserLoginResponse } from "../../models/user.model";
import { Observable } from "rxjs";

export interface ISecurityService {
    login(userLoginRequest: UserLoginRequest): Observable<UserLoginResponse | null>;
    logout(): void;
    getCurrentUser(): UserLoginResponse | null;
    isAuthenticated(): boolean;
}

export const SECURITY_SERVICE_TOKEN = new InjectionToken<ISecurityService>('ISecurityService');