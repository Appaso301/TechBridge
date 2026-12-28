import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { CourseService } from '../../services/course.service';
import { Course } from '../../models/course.model';

@Component({selector:'app-course-detail',standalone:true,imports:[CommonModule,RouterLink],templateUrl:'./course-detail.component.html',styleUrls:['./course-detail.component.css']})
export class CourseDetailComponent implements OnInit{course?:Course;constructor(private route:ActivatedRoute,private service:CourseService){}ngOnInit(){const id=this.route.snapshot.paramMap.get('courseId')||'';this.course=this.service.getCourse(id);}}
