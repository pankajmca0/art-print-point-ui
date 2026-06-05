import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';

@Injectable({providedIn:'root'})
export class AuthService{
 baseUrl='http://localhost:8080/api/auth';
 constructor(private http:HttpClient){}
 login(d:any){return this.http.post(`${this.baseUrl}/login`,d);} 
 signup(d:any){return this.http.post(`${this.baseUrl}/signup`,d);} 
 saveToken(t:string){localStorage.setItem('token',t);} 
 getToken(){return localStorage.getItem('token');}
 logout(){localStorage.removeItem('token');}
}
