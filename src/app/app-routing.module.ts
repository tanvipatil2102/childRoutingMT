import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { HomeComponent } from './shared/components/home/home.component';
import { UsersDashboardComponent } from './shared/components/users-dashboard/users-dashboard.component';
import { UsersFormComponent } from './shared/components/users-form/users-form.component';
import { UsersDetailsComponent } from './shared/components/users-details/users-details.component';
import { ProductsDashboardComponent } from './shared/components/products-dashboard/products-dashboard.component';
import { ProductFormComponent } from './shared/components/product-form/product-form.component';
import { ProductsDetailsComponent } from './shared/components/products-details/products-details.component';
import { PageNotFoundComponent } from './shared/components/page-not-found/page-not-found.component';

const routes: Routes = [
  {
    path : 'home',
    component : HomeComponent
  },
  {
    path : '',
    redirectTo : 'home',
    pathMatch : 'full'
  },
  {
    path: 'users',
    component : UsersDashboardComponent,
    children : [
            {
              path : 'addUser',
              component : UsersFormComponent
            },
            {
              path : ':userId',
              component: UsersDetailsComponent
            },
            {
              path : ':userId/edit',
              component : UsersFormComponent
            }
    ]
  },
  {
    path : 'products',
    component: ProductsDashboardComponent,
    children : [
      {
        path : 'addProduct',
        component : ProductFormComponent
      },
      {
        path: ':prodId',
        component : ProductsDetailsComponent
      },
      {
        path : ':prodId/edit',
        component : ProductFormComponent
      }
    ]
  },
  {
    path : 'page-not-found',
    component : PageNotFoundComponent
  },
  {
    path : '**',
    redirectTo : 'page-not-found'
  }
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
