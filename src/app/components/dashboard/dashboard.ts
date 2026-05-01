import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-dashboard',
  imports: [CommonModule],
  templateUrl: './dashboard.html',
  styleUrl: './dashboard.css',
})
export class Dashboard {
  recoveryStats = {
    totalProjects: 45,
    agenciesActive: 12,
    recoveryPercentage: 38,
    unassignedGaps: 4 // This is the "Uneven Recovery" metric!
  };

  gaps = [
    { area: 'West District', need: 'Clean Water', priority: 'High' },
    { area: 'North Village', need: 'Housing Kits', priority: 'Critical' }
  ];
  activeIncidents = [
    { id: 101, type: 'Medical', location: 'Sector 4', status: 'Pending', time: '2 mins ago', priority: 'High' },
    { id: 102, type: 'Fire', location: 'Main St', status: 'Dispatched', time: '5 mins ago', priority: 'Critical' },
    { id: 103, type: 'Accident', location: 'Highway A1', status: 'Resolved', time: '20 mins ago', priority: 'Medium' }
  ];
  getStatusClass(status: string) {
    return {
      'status-pending': status === 'Pending',
      'status-dispatched': status === 'Dispatched',
      'status-resolved': status === 'Resolved'
    };
  }
}
