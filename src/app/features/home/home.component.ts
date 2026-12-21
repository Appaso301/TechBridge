import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { CourseService } from '../../services/course.service';
import { Course } from '../../models/course.model';
import { SeoService } from '../../services/seo.service';

@Component({ selector:'app-home', standalone:true, imports:[CommonModule,RouterLink], templateUrl:'./home.component.html', styleUrls:['./home.component.css'] })
export class HomeComponent implements OnInit {
  courses: Course[];
  constructor(private courseService: CourseService, private seo: SeoService) { this.courses = courseService.getCourses(); }
  ngOnInit(): void { this.seo.setPage('Info\'sWorld | IT Training & Internships in Pune','Practical 40-hour certification courses and industry-style internships for students in Pune.'); }
}
