import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
@Component({
  selector: 'app-rehab-portal',
  imports: [CommonModule],
  templateUrl: './rehab-portal.html',
  styleUrl: './rehab-portal.css',
})
export class RehabPortal {
  projects = [
    { id: 1, task: 'Housing Reconstruction', area: 'East Coast', agency: 'Govt Housing Dept', status: '60%', funds: 'Stable' },
    { id: 2, task: 'Water Purification', area: 'Sector 9', agency: 'NGO: PureWater', status: '20%', funds: 'Need Support' },
    { id: 3, task: 'Medical Supplies', area: 'Sector 4', agency: 'Red Cross', status: '90%', funds: 'Completed' }
  ];
}
