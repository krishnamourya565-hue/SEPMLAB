import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { HttpClient } from '@angular/common/http';

@Component({
  selector: 'app-analytics-view',
  imports: [CommonModule],
  templateUrl: './analytics-view.html',
  styleUrl: './analytics-view.css',
})
export class AnalyticsView implements OnInit {
  locationStats: any[] = [];
  totalProjects = 0;

  constructor(private http: HttpClient) {}

  ngOnInit() {
    this.http.get<any[]>('http://localhost:3000/api/analytics/gaps').subscribe(data => {
      this.locationStats = data;
      this.totalProjects = data.reduce((sum, item) => sum + item.projectCount, 0);
    });
  }
}
