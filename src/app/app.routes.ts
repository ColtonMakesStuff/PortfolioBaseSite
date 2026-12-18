import { Routes } from '@angular/router';
import { Home } from './pages/home/home.component';
import { About } from './pages/about/about.component';
import { Projects } from './pages/projects/projects.component';
import { Experience } from './pages/experience/experience.component';
import { Resume } from './pages/resume/resume.component';

export const routes: Routes = [
  { path: '', component: Home, title: 'Home | Portfolio' },
  { path: 'about', component: About, title: 'About | Portfolio' },
  { path: 'projects', component: Projects, title: 'Projects | Portfolio' },
  { path: 'experience', component: Experience, title: 'Experience | Portfolio' },
  { path: 'resume', component: Resume, title: 'Resume | Portfolio' },
  { path: '**', redirectTo: '' },
];
