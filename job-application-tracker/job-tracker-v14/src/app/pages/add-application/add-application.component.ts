import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { ApplicationService } from '../../services/application.service';

@Component({
  selector: 'app-add-application',
  templateUrl: './add-application.component.html',
  styleUrls: ['./add-application.component.css']
})
export class AddApplicationComponent {
  step = 1;
  jobQuery = '';
  selectedRole = '';
  selectedCompany = '';
  customCompany = '';
  dateApplied = new Date().toISOString().slice(0, 10);
  cvFileName = '';
  notes = '';
  saving = false;
  error = '';

  catalog = [
    { company: 'Stripe', title: 'Backend Java Developer', location: 'Remote', salary: '$4,000 – $6,000' },
    { company: 'Google', title: 'Data Analyst', location: 'Cairo (Hybrid)', salary: 'EGP 30k – 45k' },
    { company: 'Microsoft', title: 'Cloud Support Engineer', location: 'Cairo (Hybrid)', salary: 'EGP 28k – 42k' },
    { company: 'Vodafone', title: 'Sales Representative', location: 'Smart Village', salary: 'EGP 12k + Commission' },
    { company: 'Vodafone', title: 'HR Specialist', location: 'Smart Village', salary: 'EGP 16k – 24k' },
    { company: 'Amazon', title: 'Supply Chain Coordinator', location: 'Cairo (On-site)', salary: 'EGP 18k – 26k' },
    { company: 'Amazon', title: 'Customer Service Associate', location: 'Cairo (Remote)', salary: 'EGP 11k – 15k' },
    { company: 'Unilever', title: 'Digital Marketing Specialist', location: 'New Cairo', salary: 'EGP 20k – 30k' },
    { company: 'Unilever', title: 'Brand Manager', location: 'New Cairo', salary: 'EGP 32k – 48k' },
    { company: 'PwC', title: 'Junior Financial Analyst', location: 'New Cairo', salary: 'EGP 22k – 32k' },
    { company: 'PwC', title: 'Audit Associate', location: 'New Cairo', salary: 'EGP 18k – 26k' },
    { company: 'Figma', title: 'UI/UX Designer', location: 'Remote', salary: '$3,500 – $5,000' },
    { company: 'Spotify', title: 'Content Strategist', location: 'Remote', salary: '$3,000 – $4,500' },
    { company: 'Orange', title: 'Account Executive', location: 'Smart Village', salary: 'EGP 15k + Bonus' },
    { company: 'Valeo', title: 'QA Test Engineer', location: 'Smart Village', salary: 'EGP 22k – 34k' },
    { company: 'CIB', title: 'Relationship Manager', location: 'Cairo (On-site)', salary: 'EGP 24k – 38k' }
  ];

  matches: any[] = [];

  constructor(private appService: ApplicationService, private router: Router) {}

  goStep2(): void {
    const q = this.jobQuery.trim();
    if (!q) return;
    this.selectedRole = q;
    const ql = q.toLowerCase();
    this.matches = this.catalog.filter(item =>
      item.title.toLowerCase().includes(ql) || item.company.toLowerCase().includes(ql)
    );
    this.step = 2;
  }

  pickCompany(company: string, role?: string): void {
    this.selectedCompany = company;
    if (role) this.selectedRole = role;
    this.step = 3;
  }

  pickCustomCompany(): void {
    if (!this.customCompany.trim()) return;
    this.selectedCompany = this.customCompany.trim();
    this.step = 3;
  }

  onFileSelected(event: any): void {
    const file = event.target.files?.[0];
    if (file) this.cvFileName = file.name;
  }

  save(): void {
    this.saving = true;
    this.error = '';
    const extra = this.cvFileName ? ` [CV: ${this.cvFileName}]` : '';
    const dateNote = this.dateApplied ? ` (${this.dateApplied})` : '';
    this.appService.create({
      companyName: this.selectedCompany,
      jobTitle: this.selectedRole,
      notes: `${this.notes.trim()}${dateNote}${extra}`.trim()
    }).subscribe({
      next: () => {
        this.saving = false;
        this.router.navigate(['/applications']);
      },
      error: () => {
        this.saving = false;
        this.error = 'Could not save application. Make sure Spring Boot is running on port 8080.';
      }
    });
  }
}