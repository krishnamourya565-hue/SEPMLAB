import { Component,OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { HttpClient } from '@angular/common/http';

interface RehabProject {
  id: number;
  agencyName: string;
  type: string;
  location: string;
  status: string;
  completion: number;
}
@Component({
  selector: 'app-project-list',
  imports: [CommonModule],
  templateUrl: './project-list.html',
  styleUrl: './project-list.css',
})
export class ProjectList implements OnInit {
  // projects: RehabProject[] = [
  //   { id: 1, agency: 'Red Cross', type: 'Health', location: 'Sector A', status: 'In Progress', completion: 45 },
  //   { id: 2, agency: 'Habitat for Humanity', type: 'Housing', location: 'North District', status: 'Planning', completion: 10 },
  //   { id: 3, agency: 'Unicef', type: 'Education', location: 'Sector A', status: 'Near Completion', completion: 90 },
  //   { id: 4, agency: 'Local Gov', type: 'Infrastructure', location: 'South Bridge', status: 'On Hold', completion: 25 }
  // ];


  
  projects: any[] = [];

  constructor(private http: HttpClient) {}

  ngOnInit(): void {
    this.loadData();
  }

  loadData() {
    console.log('Fetching projects from API...');
    this.http.get<any[]>('http://localhost:3000/api/projects').subscribe({
      next: (data) => {
        this.projects = data;
        console.log('Data received:', data);
      },
      error: (err) => {
        console.error('Check if Node server is running at port 3000', err);
      }
    });
  }

  getProgressBarColor(percent: number): string {
    if (percent > 80) return '#27ae60';
    if (percent > 40) return '#f1c40f';
    return '#e67e22';
  }
}
