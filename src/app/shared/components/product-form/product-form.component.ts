import { Component, OnInit } from '@angular/core';
import { FormControl, FormGroup, Validators } from '@angular/forms';
import { UuidService } from '../../services/uuid.service';
import { ProductsService } from '../../services/products.service';
import { ActivatedRoute, Params } from '@angular/router';
import { SnackbarService } from '../../services/snackbar.service';

@Component({
  selector: 'app-product-form',
  templateUrl: './product-form.component.html',
  styleUrls: ['./product-form.component.scss']
})
export class ProductFormComponent implements OnInit {

  productForm !: FormGroup;
  isInEditMode : boolean = false;
  prodId !: string;

  constructor(
    private _uuid : UuidService,
    private _prodService : ProductsService,
    private _routes : ActivatedRoute,
    private _snackBar : SnackbarService
  ) { }

  ngOnInit(): void {
    this.createProdForm();
    this.setEditMode();

    this._routes.queryParams.subscribe((param : Params)=>{
      let canReturn = param['canReturn']
      if(canReturn == 0){
        this.productForm.disable()
      }
    })
  }

  setEditMode(){
    this._routes.params.subscribe((param: Params) => {
      this.prodId = param['prodId']
      if(this.prodId){
        this.isInEditMode = true;
        this._prodService.getSinleProduct(this.prodId)
            .subscribe(res => {
              this.productForm.patchValue(res);
            })
      }
    })
  }

  createProdForm(){
    this.productForm = new FormGroup({
      prodName : new FormControl(null, [Validators.required]),
      canReturn : new FormControl(null, [Validators.required]),
      prodStatus : new FormControl(null, [Validators.required])
    })
  }

  prodFormSubmit(){
    if(this.productForm.valid){
      let obj = {...this.productForm.value, prodId : this._uuid.uuid()}
      this._prodService.createNewProduct(obj);
      this.productForm.reset();
      this._snackBar.openSnackBar(`${obj.prodName} is Added successfully !!!`)
    }
  }

  updateProduct(){
    if(this.productForm.valid){
      let obj = {...this.productForm.value, prodId : this.prodId}
      this._prodService.updateProducts(obj);
      this.productForm.reset();
      this._snackBar.openSnackBar(`${obj.prodName} is Updated successfully !!!`)
    }
  }

}
