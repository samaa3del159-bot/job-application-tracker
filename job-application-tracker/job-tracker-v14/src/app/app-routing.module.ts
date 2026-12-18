import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { LoginComponent } from './pages/login/login.component';
import { ApplicationsComponent } from './pages/applications/applications.component';
import { AddApplicationComponent } from './pages/add-application/add-application.component';
import { BrowseJobsComponent } from './pages/browse-jobs/browse-jobs.component';
import { CompaniesComponent } from './pages/companies/companies.component';
import { SettingsComponent } from './pages/settings/settings.component';
import { ProfileComponent } from './pages/profile/profile.component';
import { AuthGuard } from './guards/auth.guard';

const routes: Routes = [
  { path: 'login', component: LoginComponent },
  { path: 'applications', component: ApplicationsComponent, canActivate: [AuthGuard] },
  { path: 'add-application', component: AddApplicationComponent, canActivate: [AuthGuard] },
  { path: 'browse-jobs', component: BrowseJobsComponent, canActivate: [AuthGuard] },
  { path: 'companies', component: CompaniesComponent, canActivate: [AuthGuard] },
  { path: 'settings', component: SettingsComponent, canActivate: [AuthGuard] },
  { path: 'profile', component: ProfileComponent, canActivate: [AuthGuard] },
  { path: '', redirectTo: 'applications', pathMatch: 'full' },
  { path: '**', redirectTo: 'applications' }
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }