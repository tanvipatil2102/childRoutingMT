import { Component, OnInit } from '@angular/core';
import { Iusers } from '../../models/user';
import { UsersService } from '../../services/users.service';
import { ActivatedRoute, Params, Router } from '@angular/router';
import { SnackbarService } from '../../services/snackbar.service';
import { MatDialog, MatDialogConfig } from '@angular/material/dialog';
import { GetConfirmComponent } from '../get-confirm/get-confirm.component';

@Component({
  selector: 'app-users-details',
  templateUrl: './users-details.component.html',
  styleUrls: ['./users-details.component.scss']
})
export class UsersDetailsComponent implements OnInit {

  userObj !: Iusers;
  userId !: string;

  constructor(
    private _usersService : UsersService,
    private _routes : ActivatedRoute,
    private _router : Router,
    private _snackbar : SnackbarService,
    private _matDialog : MatDialog
  ) { }

  ngOnInit(): void {
    this.getUserObj()
  }

  getUserObj(){
    this._routes.params.subscribe((params : Params) => {
      this.userId = params['userId']
      this._usersService.getSingleUserObj(this.userId)
        .subscribe({
          next : res => {
            this.userObj = res;
            console.log(this.userObj);
          }
        })
    })
  }

  removeUser(){
    let matConfig = new MatDialogConfig()

    matConfig.data = `Are you sure, You want yo remove ${this.userObj.fullname}`;

    this._matDialog.open(GetConfirmComponent, matConfig)
    .afterClosed().subscribe(res => {
      if(res){
        this._usersService.removeUser(this.userObj)
        this._router.navigate(['users'])
        this._snackbar.openSnackBar(`${this.userObj.fullname} Removed SuccesFully !!!`)
      }
    })
  }

}
