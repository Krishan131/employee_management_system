const fs = require('fs');

const pages = [
  { name: 'admin-dashboard', file: 'temp_html/admin_dashboard.html' },
  { name: 'employee-directory', file: 'temp_html/employee_directory.html' },
  { name: 'employee-profile', file: 'temp_html/employee_profile.html' },
  { name: 'attendance-tracker', file: 'temp_html/attendance_tracker.html' },
  { name: 'leave-management', file: 'temp_html/leave_management.html' }
];

for (const p of pages) {
  if (!fs.existsSync(p.file)) continue;
  let html = fs.readFileSync(p.file, 'utf8');
  
  if (p.name === 'admin-dashboard') {
    const sidebarMatch = html.match(/<aside[\s\S]*?<\/aside>/);
    if (sidebarMatch) {
      let sidebarHtml = sidebarMatch[0];
      // Inject router links to the sidebar navigation
      sidebarHtml = sidebarHtml.replace(/<a[^>]*href="#"[^>]*>\s*<span [^>]+>dashboard<\/span>[\s\S]*?<\/a>/, `<a class="flex items-center gap-3 px-3 py-2.5 rounded-xl font-medium transition-colors text-slate-500 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800" routerLink="/admin-dashboard" routerLinkActive="text-blue-700 dark:text-blue-400 font-bold border-r-4 border-blue-700 dark:border-blue-400 bg-slate-100 dark:bg-slate-800"><span class="material-symbols-outlined" data-icon="dashboard">dashboard</span><span class="text-sm">Dashboard</span></a>`);
      
      sidebarHtml = sidebarHtml.replace(/<a[^>]*href="#"[^>]*>\s*<span [^>]+>badge<\/span>[\s\S]*?<\/a>/, `<a class="flex items-center gap-3 px-3 py-2.5 rounded-xl font-medium transition-colors text-slate-500 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800" routerLink="/employee-directory" routerLinkActive="text-blue-700 dark:text-blue-400 font-bold border-r-4 border-blue-700 dark:border-blue-400 bg-slate-100 dark:bg-slate-800"><span class="material-symbols-outlined" data-icon="badge">badge</span><span class="text-sm">Directory</span></a>`);

      sidebarHtml = sidebarHtml.replace(/<a[^>]*href="#"[^>]*>\s*<span [^>]+>event_busy<\/span>[\s\S]*?<\/a>/, `<a class="flex items-center gap-3 px-3 py-2.5 rounded-xl font-medium transition-colors text-slate-500 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800" routerLink="/leave-management" routerLinkActive="text-blue-700 dark:text-blue-400 font-bold border-r-4 border-blue-700 dark:border-blue-400 bg-slate-100 dark:bg-slate-800"><span class="material-symbols-outlined" data-icon="event_busy">event_busy</span><span class="text-sm">Leave Management</span></a>`);
      
      sidebarHtml = sidebarHtml.replace(/<a[^>]*href="#"[^>]*>\s*<span [^>]+>pending_actions<\/span>[\s\S]*?<\/a>/, `<a class="flex items-center gap-3 px-3 py-2.5 rounded-xl font-medium transition-colors text-slate-500 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800" routerLink="/attendance-tracker" routerLinkActive="text-blue-700 dark:text-blue-400 font-bold border-r-4 border-blue-700 dark:border-blue-400 bg-slate-100 dark:bg-slate-800"><span class="material-symbols-outlined" data-icon="pending_actions">pending_actions</span><span class="text-sm">Attendance</span></a>`);

      fs.writeFileSync(`src/app/components/sidebar/sidebar.html`, sidebarHtml);
    }
    
    const headerMatch = html.match(/<header[\s\S]*?<\/header>/);
    if (headerMatch) {
      fs.writeFileSync(`src/app/components/top-nav/top-nav.html`, headerMatch[0]);
    }
  }
  
  const mainMatch = html.match(/<main[^>]*>([\s\S]*?)<\/main>/);
  if (mainMatch) {
    fs.writeFileSync(`src/app/pages/${p.name}/${p.name}.html`, mainMatch[1]);
  }
}
