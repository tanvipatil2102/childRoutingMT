import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Params, Router } from '@angular/router';
import { Iproducts } from '../../models/product';
import { ProductsService } from '../../services/products.service';
import { SnackbarService } from '../../services/snackbar.service';
import { MatDialog, MatDialogConfig } from '@angular/material/dialog';
import { GetConfirmComponent } from '../get-confirm/get-confirm.component';

@Component({
  selector: 'app-products-details',
  templateUrl: './products-details.component.html',
  styleUrls: ['./products-details.component.scss']
})
export class ProductsDetailsComponent implements OnInit {

  prodId !: string;
  prodObj !: Iproducts;

  constructor(
    private _productService : ProductsService,
    private _routes : ActivatedRoute,
    private _router : Router,
    private _snackbar : SnackbarService,
    private _matDialog : MatDialog
  ) { }

  ngOnInit(): void {
    this.getProdObj()
  }

  getProdObj(){
    this._routes.params.subscribe((param : Params) => {
      this.prodId = param['prodId']
      this._productService.getSinleProduct(this.prodId)
          .subscribe({
            next: res => {
              this.prodObj = res;
            }
          })
    })
  }

  removeProduct(){
    let matConfig = new MatDialogConfig()
    
        matConfig.data = `Are you sure, You want yo remove ${this.prodObj.prodName}`;
    
        this._matDialog.open(GetConfirmComponent, matConfig)
        .afterClosed().subscribe(res => {
          if(res){
            this._productService.removeProduct(this.prodObj)
            this._router.navigate(['products'])
            this._snackbar.openSnackBar(`${this.prodObj.prodName} Removed SuccesFully !!!`)
          }
        })
  }

}
