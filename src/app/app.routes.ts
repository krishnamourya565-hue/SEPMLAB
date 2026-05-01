import { Routes } from '@angular/router';
import { Dashboard } from './components/dashboard/dashboard';
import { SosForm } from './components/sos-form/sos-form';
import { Inventory } from './components/inventory/inventory';
import { RehabPortal } from './components/rehab-portal/rehab-portal';
import { AnalyticsView } from './components/analytics-view/analytics-view';
import { ProjectList } from './components/project-list/project-list';
import { ProjectRegistration } from './components/project-registration/project-registration';
//export const routes: Routes = [];
export const routes: Routes = [
  { path: 'dashboard', component: Dashboard },
  { path: 'sos', component: SosForm },
  { path: 'inventory', component: Inventory },
  { path: 'rehabilitation', component: RehabPortal },
  // 1. Recovery Analytics (Addresses "Uneven Recovery" and "Buried Insights")
  { 
    path: 'analytics', 
    component: AnalyticsView,
    title: 'Recovery Gaps & Insights' 
  },

  // 2. Active Projects (Addresses "Duplication of Work")
  { 
    path: 'projects', 
    component: ProjectList,
    title: 'Current Rehabilitation Efforts' 
  },

  // 3. NGO/Agency Registration (The input point for coordination)
  { 
    path: 'register-work', 
    component: ProjectRegistration,
    title: 'Register Agency Activity' 
  },

  // Default redirect to the Analytics/Dashboard view
  { path: '', redirectTo: '/analytics', pathMatch: 'full' },
  
  // Wildcard route for 404 pages
  { path: '**', redirectTo: '/analytics' }
 
];
