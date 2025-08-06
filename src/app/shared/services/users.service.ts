import { Injectable } from '@angular/core';
import { Iusers } from '../models/user';
import { Observable, of } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class UsersService {
  usersArray: Array<Iusers> = [
    {
      fullname : 'Jhon Doe',
      userRole : 'Candidate',
      userId : '123'
    },
    {
      fullname : 'Jen Doe',
      userRole : 'Admin',
      userId : '124'
    },
    {
      fullname : 'May Doe',
      userRole : 'Super Admin',
      userId : '125'
    }
  ]
  constructor() { }

  fetchAllUsers(): Observable<Array<Iusers>>{
    return of(this.usersArray);
  }

  createNewUser(userObj : Iusers){
    this.usersArray.push(userObj)
  }

  getSingleUserObj(id : string): Observable<Iusers>{
    return  of(this.usersArray.find(user => user.userId === id) as Iusers)
  }

  updateUser(userObj : Iusers){
    let getIndex = this.usersArray.findIndex(user => user.userId === userObj.userId)
    this.usersArray[getIndex] = userObj
  }

  removeUser(userObj : Iusers){
    let getIndex = this.usersArray.findIndex(user => user.userId === userObj.userId)
    this.usersArray.splice(getIndex, 1);
  }
}
