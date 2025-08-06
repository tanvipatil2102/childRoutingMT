import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';

import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';
import { BrowserAnimationsModule } from '@angular/platform-browser/animations';
import { UsersDashboardComponent } from './shared/components/users-dashboard/users-dashboard.component';
import { UsersFormComponent } from './shared/components/users-form/users-form.component';
import { UsersDetailsComponent } from './shared/components/users-details/users-details.component';
import { NavbarComponent } from './shared/components/navbar/navbar.component';
import { ProductsDashboardComponent } from './shared/components/products-dashboard/products-dashboard.component';
import { ProductsDetailsComponent } from './shared/components/products-details/products-details.component';
import { ProductFormComponent } from './shared/components/product-form/product-form.component';
import { PageNotFoundComponent } from './shared/components/page-not-found/page-not-found.component';
import { GetConfirmComponent } from './shared/components/get-confirm/get-confirm.component';
import { HomeComponent } from './shared/components/home/home.component';
import { ReactiveFormsModule } from '@angular/forms';
import { MaterialModule } from './material/material/material.module';

@NgModule({
  declarations: [
    AppComponent,
    UsersDashboardComponent,
    UsersFormComponent,
    UsersDetailsComponent,
    NavbarComponent,
    ProductsDashboardComponent,
    ProductsDetailsComponent,
    ProductFormComponent,
    PageNotFoundComponent,
    GetConfirmComponent,
    HomeComponent
  ],
  imports: [
    BrowserModule,
    AppRoutingModule,
    BrowserAnimationsModule,
    ReactiveFormsModule,
    MaterialModule
  ],
  providers: [],
  bootstrap: [AppComponent]
})
export class AppModule { }
