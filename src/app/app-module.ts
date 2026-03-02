import { NgModule, provideBrowserGlobalErrorListeners } from '@angular/core';
import { BrowserModule, provideClientHydration, withEventReplay } from '@angular/platform-browser';
import { ReactiveFormsModule } from '@angular/forms';


import { AppRoutingModule } from './app-routing-module';
import { App } from './app';
import { Tasklist } from './tasklist/tasklist';
import { Taskitems } from './taskitems/taskitems';
import { AppSearch } from './app-search/app-search';
import { MatDialogModule } from '@angular/material/dialog';



import { FormsModule } from '@angular/forms';

@NgModule({
  declarations: [
    App,
    Tasklist,
    Taskitems,
    AppSearch
  ],
  imports: [
    BrowserModule,
    AppRoutingModule,
    ReactiveFormsModule,
    FormsModule,
    MatDialogModule
  ],
  providers: [
    provideBrowserGlobalErrorListeners(),
    provideClientHydration(withEventReplay()),
  ],
  bootstrap: [App]
})
export class AppModule { }
