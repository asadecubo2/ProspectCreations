import { bootstrapApplication } from '@angular/platform-browser';
import { App } from './app/app';
import { appConfig } from './app/app.config'; // Import the appConfig from app.config file

bootstrapApplication(App, appConfig)
  .catch(err => console.error(err));
