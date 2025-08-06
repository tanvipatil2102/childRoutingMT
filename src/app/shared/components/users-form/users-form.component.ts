import { Component, OnInit } from '@angular/core';
import { UsersService } from '../../services/users.service';
import { FormControl, FormGroup, Validators } from '@angular/forms';
import { UuidService } from '../../services/uuid.service';
import { ActivatedRoute, Params } from '@angular/router';
import { SnackbarService } from '../../services/snackbar.service';

@Component({
  selector: 'app-users-form',
  templateUrl: './users-form.component.html',
  styleUrls: ['./users-form.component.scss']
})
export class UsersFormComponent implements OnInit {

  isInEditMode : boolean = false;
  usersForm !: FormGroup;
  userId !: string;

  constructor(
    private _userService : UsersService,
    private _uuid : UuidService,
    private _routes : ActivatedRoute,
    private _snackbar : SnackbarService
  ) { }

  ngOnInit(): void {
    this.createForm();
    this.setEditMode();
  }

  setEditMode(){
    this._routes.params.subscribe((param : Params) => {
      this.userId = param['userId']
      if(this.userId){
        this.isInEditMode = true;
        
        this._userService.getSingleUserObj(this.userId)
            .subscribe({
              next : res => {
                this.usersForm.patchValue(res)
              }
            })
      }
    })
  }

  createForm(){
    this.usersForm = new FormGroup({
      fullname : new FormControl(null, [Validators.required]),
      userRole : new FormControl(null, [Validators.required])
    })
  }

  onUserFormSubmit(){
    if(this.usersForm.valid){
      let obj = {...this.usersForm.value, userId : this._uuid.uuid()}
      this._userService.createNewUser(obj);
      this._snackbar.openSnackBar(`${obj.fullname} Added succesfully !!!`);
    }
    
  }

  onUpdateHandler(){
    if(this.usersForm.valid){
      let obj = {...this.usersForm.value, userId : this.userId}
      this._userService.updateUser(obj)
      this.usersForm.reset();
      this._snackbar.openSnackBar(`${obj.fullname} Updated succesfully !!!`);
    }
  }

}
