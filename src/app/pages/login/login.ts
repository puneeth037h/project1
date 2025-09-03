import { Component, inject, signal } from '@angular/core';
import {LoginCredential} from '../../api/model/models'
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { UsersService} from '../../api/api/users.service'
import { Router, RouterLink } from '@angular/router';

@Component({
  selector: 'app-login',
  imports: [CommonModule, FormsModule],
  templateUrl: './login.html',
  styleUrl: './login.scss'
})
export class Login {
  router=inject(Router)
  loginservice=inject(UsersService)
  movetosignup(){
    this.router.navigateByUrl('signup')
  }
  login() {
    alert(JSON.stringify(this.user()));
    this.loginservice.loginPost(this.user()).subscribe({
      next:(res)=>{
        alert('login successful')
        this.router.navigateByUrl('home')
      },
      error:(err)=>{
        alert('login failed')
        console.log(err);
      }
    })
  }
  user=signal<LoginCredential>({
    email:'',
    password:''
  })

}
