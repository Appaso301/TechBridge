import { Component, OnInit } from '@angular/core';
import { RouterLink } from '@angular/router';
import { SeoService } from '../../services/seo.service';
@Component({selector:'app-why-us',standalone:true,imports:[RouterLink],templateUrl:'./why-us.component.html',styleUrls:['./why-us.component.css']})
export class WhyUsComponent implements OnInit{constructor(private seo:SeoService){}ngOnInit(){this.seo.setPage('Why Choose Info\'sWorld','Discover the practical learning, mentoring and project-focused approach behind Info\'sWorld programmes.');}}
