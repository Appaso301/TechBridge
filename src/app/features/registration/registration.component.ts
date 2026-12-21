import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, Validators, FormGroup } from '@angular/forms';
import { ActivatedRoute } from '@angular/router';
import { FormService } from '../../services/form.service';
import { CourseService } from '../../services/course.service';
import { SeoService } from '../../services/seo.service';

@Component({selector:'app-registration',standalone:true,imports:[CommonModule,ReactiveFormsModule],templateUrl:'./registration.component.html',styleUrls:['./registration.component.css']})
export class RegistrationComponent implements OnInit{
  form:FormGroup; submitting=false; success=''; error=''; courses:string[]=[];
  constructor(private fb:FormBuilder,private route:ActivatedRoute,private forms:FormService,courseService:CourseService,seo:SeoService){this.courses=courseService.getCourses().map(c=>c.title);this.form=this.fb.group({name:['',[Validators.required,Validators.minLength(2)]],email:['',[Validators.required,Validators.email]],phone:['',[Validators.required,Validators.pattern(/^[0-9+ -]{10,15}$/)]],degree:['',[Validators.required]],college:['',[Validators.required]],programType:['Course',[Validators.required]],program:['',[Validators.required]],preferredContact:['Phone',[Validators.required]],consent:[false,[Validators.requiredTrue]]});seo.setPage('Student Registration | Info\'sWorld','Submit a student registration enquiry for Info\'sWorld courses or internships in Pune.');}
  ngOnInit(){const program=this.route.snapshot.queryParamMap.get('program');const type=this.route.snapshot.queryParamMap.get('type');if(program)this.form.patchValue({program});if(type)this.form.patchValue({programType:type});}
  submit(){this.success='';this.error='';if(this.form.invalid){this.form.markAllAsTouched();return}this.submitting=true;this.forms.submitRegistration(this.form.value).subscribe({next:r=>{this.submitting=false;if(r.success){this.success=r.message;this.form.reset({programType:'Course',preferredContact:'Phone',consent:false})}else this.error='Please try again.'},error:()=>{this.submitting=false;this.error='Submission could not be completed. Please call or email the team.'}})}
}
