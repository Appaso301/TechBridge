import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, Validators, FormGroup } from '@angular/forms';
import { FormService } from '../../services/form.service';
import { APP_CONFIG } from '../../core/app.config';
import { SeoService } from '../../services/seo.service';
@Component({selector:'app-contact',standalone:true,imports:[CommonModule,ReactiveFormsModule],templateUrl:'./contact.component.html',styleUrls:['./contact.component.css']})
export class ContactComponent implements OnInit{readonly config=APP_CONFIG;form:FormGroup;submitting=false;success='';error='';constructor(private fb:FormBuilder,private forms:FormService,seo:SeoService){this.form=this.fb.group({name:['',[Validators.required,Validators.minLength(2)]],email:['',[Validators.required,Validators.email]],phone:['',[Validators.pattern(/^[0-9+ -]{10,15}$/)]],subject:['Course enquiry',[Validators.required]],message:['',[Validators.required,Validators.minLength(10)]]});seo.setPage('Contact Us | Info\'sWorld','Contact Info\'sWorld IT Services in Pune for course and internship enquiries.');}ngOnInit(){}submit(){this.success='';this.error='';if(this.form.invalid){this.form.markAllAsTouched();return}this.submitting=true;this.forms.submitContact(this.form.value).subscribe({next:r=>{this.submitting=false;if(r.success){this.success=r.message;this.form.reset({subject:'Course enquiry'})}else this.error='Please try again.'},error:()=>{this.submitting=false;this.error='Submission could not be completed. Please call or email us.'}})}}
