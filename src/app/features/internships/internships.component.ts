import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { SeoService } from '../../services/seo.service';
@Component({selector:'app-internships',standalone:true,imports:[CommonModule,RouterLink],templateUrl:'./internships.component.html',styleUrls:['./internships.component.css']})
export class InternshipsComponent implements OnInit {
	bcaTracks = [
		['Full Stack Web Development', 'HTML, CSS, JavaScript and back-end basics while building real web pages.', '01'],
		['Python & AI / ML', 'Python programming and introductory machine-learning tasks on real datasets.', '02'],
		['Cloud Computing', 'Cloud fundamentals, virtual servers and deployment practice.', '03'],
		['Cyber Security', 'Security basics, safe-computing practices and threat awareness.', '04'],
		['Data Analytics', 'Clean, analyse and present data using Excel and analytics tools.', '05'],
		['Linux Administration', 'Command line, users, permissions and server management basics.', '06']
	];

	constructor(private seo: SeoService) {}

	ngOnInit(): void {
		this.seo.setPage(
			'Internship Programs | Info\'sWorld',
			'Explore practical technology internship tracks for BCS and BCA students in Pune.'
		);
	}
}
