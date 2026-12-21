import { Component, OnInit } from '@angular/core';
import { RouterLink } from '@angular/router';
import { SeoService } from '../../services/seo.service';

@Component({ selector:'app-about', standalone:true, imports:[RouterLink], templateUrl:'./about.component.html', styleUrls:['./about.component.css'] })
export class AboutComponent implements OnInit { constructor(private seo: SeoService){} ngOnInit(){this.seo.setPage('About Us | Info\'sWorld','Learn about Info\'sWorld IT Services and our practical technology training approach in Pune.');} }
