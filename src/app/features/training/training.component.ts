import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { CourseService } from '../../services/course.service';
import { Course } from '../../models/course.model';
import { SeoService } from '../../services/seo.service';
@Component({selector:'app-training',standalone:true,imports:[CommonModule,RouterLink],templateUrl:'./training.component.html',styleUrls:['./training.component.css']})
export class TrainingComponent implements OnInit{courses:Course[];constructor(private service:CourseService,private seo:SeoService){this.courses=service.getCourses()}ngOnInit(){this.seo.setPage('Training Programs | Info\'sWorld','Seven 40-hour professional certification courses covering cloud, AI, data and full-stack development.');}}
