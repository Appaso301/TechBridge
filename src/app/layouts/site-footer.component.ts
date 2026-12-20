import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { APP_CONFIG } from '../core/app.config';

@Component({ selector:'app-site-footer', standalone:true, imports:[RouterLink], templateUrl:'./site-footer.component.html', styleUrls:['./site-footer.component.css'] })
export class SiteFooterComponent { readonly config = APP_CONFIG; }
