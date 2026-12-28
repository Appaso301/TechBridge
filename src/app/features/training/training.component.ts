import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { CourseService } from '../../services/course.service';
import { Course } from '../../models/course.model';
@Component({selector:'app-training',standalone:true,imports:[CommonModule,RouterLink],templateUrl:'./training.component.html',styleUrls:['./training.component.css']})
export class TrainingComponent{courses:Course[];constructor(private service:CourseService){this.courses=service.getCourses()}}
