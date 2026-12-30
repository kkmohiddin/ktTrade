import { Routes } from '@angular/router';
import { LoginTradeComponent } from './Login/login-trade/login-trade.component';
import { PurchaseComponent } from './Purchase/purchase/purchase.component';
import { ReportComponent } from './Report/report/report.component';
import { SaleComponent } from './Sale/sale/sale.component';

export const routes: Routes = [
  { path: '', pathMatch: 'full', redirectTo: 'login' },
  { path: 'login', component: LoginTradeComponent },
  { path: 'purchase', component: PurchaseComponent },
  { path: 'sale', component: SaleComponent },
  { path: 'report', component: ReportComponent },
];
