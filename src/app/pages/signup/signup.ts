import { Component, inject, signal } from '@angular/core';
import { User, UsersService } from '../../api';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-signup',
  imports: [CommonModule,FormsModule],
  templateUrl: './signup.html',
  styleUrl: './signup.scss'
})
export class Signup {
  signupservice=inject(UsersService)
  user=signal<User>({
    name:'',
    email:'',
    password:'',
    mobile:''
  })
signup() {
  alert(JSON.stringify(this.user()));
  this.signupservice.signupPost(this.user()).subscribe({
    next:(res)=>{
      alert('signup successful')
      console.log(res);
    },
    error:(err)=>{
      alert('signup failed')
      console.log(err);
    }
  })
}

}
