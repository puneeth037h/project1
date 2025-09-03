import { CommonModule } from '@angular/common';
import { Component, inject, OnInit, signal } from '@angular/core';
import { User, UsersService } from '../../api';

@Component({
  selector: 'app-dashboard',
  imports: [CommonModule],
  templateUrl: './dashboard.html',
  styleUrl: './dashboard.scss'
})
export class Dashboard implements OnInit{
  users = signal<Array<User>>([]);
  userservice = inject(UsersService);
  ngOnInit() {
    this.userservice.usersGet().subscribe({
      next:(res)=>{
        this.users.set(res.users ?? []);

      }
    })
  }
}
