export interface CourseModule {
  title: string;
  description: string;
  hours: number;
}

export interface Course {
  id: string;
  number: string;
  title: string;
  description: string;
  hours: number;
  icon: string;
  eligibility: string[];
  tools: string[];
  careerPaths: string[];
  gain: string;
  modules: CourseModule[];
}
