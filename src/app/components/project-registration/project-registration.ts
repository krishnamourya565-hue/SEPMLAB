import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { HttpClient } from '@angular/common/http';

@Component({
  selector: 'app-project-registration',
  imports: [CommonModule, FormsModule],
  templateUrl: './project-registration.html',
  styleUrl: './project-registration.css',
})
export class ProjectRegistration {
  project = {
    agencyName: '',
    projectType: 'Housing',
    location: '',
    budget: 0,
    startDate: ''
  };

  constructor(private http: HttpClient) {}
  
  submitProject() {
    const apiUrl = 'http://localhost:3000/api/projects';

    this.http.post(apiUrl, this.project).subscribe({
      next: (response) => {
        console.log('Successfully saved to MySQL:', response);
        alert('Coordination Data Updated! Duplication prevented.');
        // Reset form
        this.project = { agencyName: '', projectType: 'Housing', location: '', budget: 0, startDate: '' };
      },
      error: (error) => {
        console.error('API Error:', error);
        alert('Failed to connect to the coordination server.');
      }
    });
  }
}
