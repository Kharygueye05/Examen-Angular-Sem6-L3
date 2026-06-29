import { CanActivateFn, Router } from '@angular/router';
import { SecurityService } from '../services/security.service';
import { inject } from '@angular/core';

export const isConnectGuard: CanActivateFn = (route, state) => {
    const securityService = inject(SecurityService);
    const router = inject(Router);

    if (!securityService.isAuthenticated()) {
        router.navigate(['/login']);
        return false;
    }
    return true;
};