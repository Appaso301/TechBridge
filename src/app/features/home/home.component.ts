import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { NgOptimizedImage } from '@angular/common';
import { CourseService } from '../../services/course.service';
import { Course } from '../../models/course.model';

@Component({ selector:'app-home', standalone:true, imports:[CommonModule,RouterLink,NgOptimizedImage], templateUrl:'./home.component.html', styleUrls:['./home.component.css'] })
export class HomeComponent {
  courses: Course[];
  constructor(private courseService: CourseService) { this.courses = courseService.getCourses(); }
}
