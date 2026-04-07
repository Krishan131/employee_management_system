import { Routes } from '@angular/router';

export const routes: Routes = [
  { path: '', redirectTo: 'admin-dashboard', pathMatch: 'full' },
  { path: 'admin-dashboard', loadComponent: () => import('./pages/admin-dashboard/admin-dashboard').then(m => m.AdminDashboard) },
  { path: 'employee-directory', loadComponent: () => import('./pages/employee-directory/employee-directory').then(m => m.EmployeeDirectory) },
  { path: 'employee-profile', loadComponent: () => import('./pages/employee-profile/employee-profile').then(m => m.EmployeeProfile) },
  { path: 'attendance-tracker', loadComponent: () => import('./pages/attendance-tracker/attendance-tracker').then(m => m.AttendanceTracker) },
  { path: 'leave-management', loadComponent: () => import('./pages/leave-management/leave-management').then(m => m.LeaveManagement) }
];
