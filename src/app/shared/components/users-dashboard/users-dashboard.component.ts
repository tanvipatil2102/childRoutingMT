import { Component, OnInit } from '@angular/core';
import { Iusers } from '../../models/user';
import { UsersService } from '../../services/users.service';

@Component({
  selector: 'app-users-dashboard',
  templateUrl: './users-dashboard.component.html',
  styleUrls: ['./users-dashboard.component.scss']
})
export class UsersDashboardComponent implements OnInit {

  userArr !: Array<Iusers> 

  constructor(
    private _userService : UsersService
  ) { }

  ngOnInit(): void {
    this.getUserArr();
  }

  getUserArr(){
    this._userService.fetchAllUsers()
        .subscribe({
          next : res => {
            this.userArr = res;
          },
          error : err => {
            console.log(err);
          }
        })
  }


}
