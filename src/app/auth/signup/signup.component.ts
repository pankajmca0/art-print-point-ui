import { Component } from '@angular/core';
import { FormBuilder, Validators } from '@angular/forms';
import { AuthService } from '../../services/auth.service';
import { Router } from '@angular/router';
import { ToastrService } from 'ngx-toastr';
@Component({selector:'app-signup',templateUrl:'./signup.component.html'})
export class SignupComponent{
 form=this.fb.group({email:['',[Validators.required,Validators.email]],password:['',[Validators.required,Validators.minLength(6)]]});
 constructor(private fb:FormBuilder,private a:AuthService,private r:Router,private toast:ToastrService){}
 signup(){if(this.form.invalid)return;
 this.a.signup(this.form.value).subscribe({next:()=>{this.toast.success('Signup success');this.r.navigate(['/login']);},error:()=>this.toast.error('Signup failed')});
 }
}
