import { Component } from '@angular/core';
import { FormBuilder, Validators } from '@angular/forms';
import { AuthService } from '../../services/auth.service';
import { Router } from '@angular/router';
import { ToastrService } from 'ngx-toastr';
@Component({selector:'app-login',templateUrl:'./login.component.html'})
export class LoginComponent{
 loading=false;
 form=this.fb.group({email:['',[Validators.required,Validators.email]],password:['',[Validators.required,Validators.minLength(6)]]});
 constructor(private fb:FormBuilder,private a:AuthService,private r:Router,private toast:ToastrService){}
 login(){if(this.form.invalid)return;
 this.loading=true;
 this.a.login(this.form.value).subscribe({next:(res:any)=>{this.loading=false;this.toast.success('Login success');this.a.saveToken(res.token);this.r.navigate(['/dashboard']);},error:()=>{this.loading=false;this.toast.error('Login failed');}});
 }
}
