import { bootstrapApplication } from '@angular/platform-browser';
import { provideAnimations } from '@angular/platform-browser/animations';
import { appConfig } from './app/app.config';
import { AppComponent } from './app/app.component';

const providers = [...(appConfig.providers ?? []), provideAnimations()];

bootstrapApplication(AppComponent, { providers })
  .catch((err) => console.error(err));
