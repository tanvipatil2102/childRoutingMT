import { Component, OnInit } from '@angular/core';
import { ProductsService } from '../../services/products.service';
import { Iproducts } from '../../models/product';

@Component({
  selector: 'app-products-dashboard',
  templateUrl: './products-dashboard.component.html',
  styleUrls: ['./products-dashboard.component.scss']
})
export class ProductsDashboardComponent implements OnInit {

  prodArr !: Array<Iproducts>;
  constructor(
    private _prodService : ProductsService
  ) { }

  ngOnInit(): void {
    this.getProdArr();
  }

  getProdArr(){
    this._prodService.fetchAllProducts()
        .subscribe({
          next : res => {
            this.prodArr = res
          }
        })
  }
}
