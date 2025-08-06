import { Injectable } from '@angular/core';
import { Iproducts } from '../models/product';
import { Observable, of } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class ProductsService {
  productsArray : Array<Iproducts> = [
    {
      prodName : 'Samsung TV',
      canReturn : '0',
      prodId : '123',
      prodStatus : 'Dispatched'
    },
    {
      prodName : 'Samsung f13',
      canReturn : '1',
      prodId : '124',
      prodStatus : 'Delivered'
    },
    {
      prodName : 'Iphone 15',
      canReturn : '1',
      prodId : '125',
      prodStatus : 'In-Progress'
    }
  ]
  constructor() { }

  fetchAllProducts(): Observable<Iproducts[]>{
    return of(this.productsArray);
  }

  getSinleProduct(id : string): Observable<Iproducts>{
    return of(this.productsArray.find(prod => prod.prodId === id) as Iproducts)
  }

  createNewProduct(prodObj : Iproducts){
    this.productsArray.push(prodObj)
  }

  updateProducts(productObj : Iproducts){
    let getIndex = this.productsArray.findIndex(prod => productObj.prodId === prod.prodId)
    this.productsArray[getIndex] = productObj
  }

  removeProduct(productObj : Iproducts){
    let getIndex = this.productsArray.findIndex(prod => productObj.prodId === prod.prodId)
    this.productsArray.splice(getIndex, 1);
  }
}
