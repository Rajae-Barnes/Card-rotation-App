import { NgModule } from '@angular/core';
import { BrowserModule, provideClientHydration } from '@angular/platform-browser';

import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';
import { MaterialModule } from './modules/material-ui.module';
import { ReactiveFormsModule } from '@angular/forms';
import { FormsModule } from '@angular/forms';
import { provideAnimationsAsync } from '@angular/platform-browser/animations/async';
import { HeaderComponent } from './header/header.component';
import { FooterComponent } from './footer/footer.component';
import { AceBarnesraComponent } from './ace-barnesra/ace-barnesra.component';
import { KingBarnesraComponent } from './king-barnesra/king-barnesra.component';
import { QueenBarnesraComponent } from './queen-barnesra/queen-barnesra.component';
import { JackBarnesraComponent } from './jack-barnesra/jack-barnesra.component';
import {CardBarnesraService} from './card-barnesra.service';
import {Routes, RouterModule} from '@angular/router';

const approutes: Routes=[
  {path: "", component:AceBarnesraComponent},
  {path:"ace", component:AceBarnesraComponent},
  {path:"king", component:KingBarnesraComponent },
  {path:"queen", component:QueenBarnesraComponent},
  {path:"jack", component:JackBarnesraComponent}
]
@NgModule({
  declarations: [
    AppComponent,
    HeaderComponent,
    FooterComponent,
    AceBarnesraComponent,
    KingBarnesraComponent,
    QueenBarnesraComponent,
    JackBarnesraComponent
  ],
  imports: [
    BrowserModule,
    AppRoutingModule,
    MaterialModule,
    ReactiveFormsModule,
    FormsModule,
    RouterModule.forRoot(approutes)
  ],
  providers: [
    provideClientHydration(),
    provideAnimationsAsync(),
    CardBarnesraService
  ],
  bootstrap: [AppComponent]
})
export class AppModule { }
