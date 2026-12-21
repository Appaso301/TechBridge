import { Component, OnInit } from '@angular/core';
import { RouterLink } from '@angular/router';
import { SeoService } from '../../services/seo.service';
@Component({selector:'app-services',standalone:true,imports:[RouterLink],templateUrl:'./services.component.html',styleUrls:['./services.component.css']})
export class ServicesComponent implements OnInit{constructor(private seo:SeoService){} ngOnInit(){this.seo.setPage('Our Services | Info\'sWorld','Explore professional certification training and internship services from Info\'sWorld.');}}
