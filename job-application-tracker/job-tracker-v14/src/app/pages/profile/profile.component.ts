import { Component } from '@angular/core';
import { AuthService } from '../../services/auth.service';

@Component({
  selector: 'app-profile',
  templateUrl: './profile.component.html',
  styleUrls: ['./profile.component.css']
})
export class ProfileComponent {
  cvName = localStorage.getItem('jt_default_cv') || '';

  constructor(public auth: AuthService) {}

  onCvChange(event: any): void {
    const file = event.target.files?.[0];
    if (file) {
      this.cvName = file.name;
      localStorage.setItem('jt_default_cv', file.name);
    }
  }
}