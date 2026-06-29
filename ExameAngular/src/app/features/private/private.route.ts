import { Routes } from "@angular/router";
import { PrivateComponent } from "./private.component";

export const PRIVATE_ROUTES: Routes = [
  {
    path: '',
    component: PrivateComponent,
    children: [
      {path: '', redirectTo: 'dashboard', pathMatch: 'full'},
      {
        path: "dashboard",
        loadComponent: () => import('./dashboard/dashboard.component').then(m => m.DashboardComponent)
      },
      {
        path: "wallets",
        loadComponent: () => import('./wallets/wallets.component').then(m => m.WalletsComponent)
      },
      {
        path: "transactions",
        loadComponent: () => import('./transactions/transactions.component').then(m => m.TransactionsComponent)
      },
      {
        path: "bills",
        loadComponent: () => import('./bills/bills.component').then(m => m.BillsComponent)
      }
    ]
  },
];