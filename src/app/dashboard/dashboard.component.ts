import { Component } from '@angular/core';
import { AuthService } from '../services/auth.service';
import { Router } from '@angular/router';
@Component({selector:'app-dashboard',template:'<mat-card><h2>Dashboard</h2><button mat-button (click)=logout()>Logout</button></mat-card>'})
export class DashboardComponent{constructor(private a:AuthService,private r:Router){}
logout(){this.a.logout();this.r.navigate(['/login']);}}
