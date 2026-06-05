import { Injectable } from '@angular/core';
import { HttpInterceptor,HttpRequest,HttpHandler,HttpErrorResponse } from '@angular/common/http';
import { AuthService } from '../services/auth.service';
import { Router } from '@angular/router';
import { tap } from 'rxjs/operators';
@Injectable()
export class JwtInterceptor implements HttpInterceptor{
constructor(private a:AuthService, private r:Router){}
intercept(req:HttpRequest<any>,next:HttpHandler){
const t=this.a.getToken();
if(t){req=req.clone({headers:req.headers.set('Authorization','Bearer '+t)});} 
return next.handle(req).pipe(tap({error:(err)=>{if(err instanceof HttpErrorResponse && err.status===401){this.a.logout();this.r.navigate(['/login']);}}}));
}
}
