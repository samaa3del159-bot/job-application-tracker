import { Component } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  selector: 'app-browse-jobs',
  templateUrl: './browse-jobs.component.html',
  styleUrls: ['./browse-jobs.component.css']
})
export class BrowseJobsComponent {
  search = '';
  mode = 'ALL';

  jobs = [
    { company: 'Stripe', title: 'Backend Java Developer', location: 'Remote', mode: 'Remote', salary: '$4,000 – $6,000', summary: 'Design scalable payment services using Java, Spring Boot, and MySQL.', tags: ['Java', 'Spring Boot', 'MySQL'] },
    { company: 'Google', title: 'Data Analyst', location: 'Cairo', mode: 'Hybrid', salary: 'EGP 30k – 45k', summary: 'Analyze product metrics, build dashboards, and present business insights.', tags: ['SQL', 'Excel', 'Analytics'] },
    { company: 'Microsoft', title: 'Cloud Support Engineer', location: 'Cairo', mode: 'Hybrid', salary: 'EGP 28k – 42k', summary: 'Resolve enterprise cloud issues and guide customers through deployments.', tags: ['Cloud', 'Networking', 'Support'] },
    { company: 'Vodafone', title: 'Sales Representative', location: 'Smart Village', mode: 'On-site', salary: 'EGP 12k + Commission', summary: 'Grow B2B and retail accounts, run client demos, and meet monthly targets.', tags: ['Sales', 'B2B', 'Negotiation'] },
    { company: 'Vodafone', title: 'HR Specialist', location: 'Smart Village', mode: 'Hybrid', salary: 'EGP 16k – 24k', summary: 'Coordinate recruitment, onboarding, and employee engagement programs.', tags: ['HR', 'Recruitment', 'People Ops'] },
    { company: 'Amazon', title: 'Supply Chain Coordinator', location: 'Cairo', mode: 'On-site', salary: 'EGP 18k – 26k', summary: 'Track inventory flow, coordinate vendors, and optimize fulfillment timelines.', tags: ['Logistics', 'Operations', 'Excel'] },
    { company: 'Amazon', title: 'Customer Service Associate', location: 'Cairo', mode: 'Remote', salary: 'EGP 11k – 15k', summary: 'Support online shoppers via chat and email with fast, accurate solutions.', tags: ['Support', 'Communication', 'CRM'] },
    { company: 'Unilever', title: 'Digital Marketing Specialist', location: 'New Cairo', mode: 'Hybrid', salary: 'EGP 20k – 30k', summary: 'Plan paid social campaigns, measure ROI, and manage brand content calendars.', tags: ['Marketing', 'SEO', 'Social Media'] },
    { company: 'Unilever', title: 'Brand Manager', location: 'New Cairo', mode: 'On-site', salary: 'EGP 32k – 48k', summary: 'Lead consumer research, product launches, and annual brand strategy.', tags: ['Branding', 'Strategy', 'FMCG'] },
    { company: 'PwC', title: 'Junior Financial Analyst', location: 'New Cairo', mode: 'Hybrid', salary: 'EGP 22k – 32k', summary: 'Prepare financial models, budget forecasts, and quarterly client reports.', tags: ['Finance', 'Accounting', 'Excel'] },
    { company: 'PwC', title: 'Audit Associate', location: 'New Cairo', mode: 'On-site', salary: 'EGP 18k – 26k', summary: 'Review client financial statements and verify compliance with audit standards.', tags: ['Audit', 'IFRS', 'Compliance'] },
    { company: 'Figma', title: 'UI/UX Designer', location: 'Remote', mode: 'Remote', salary: '$3,500 – $5,000', summary: 'Design clean web workflows, interactive prototypes, and reusable design systems.', tags: ['Figma', 'UX Research', 'Prototyping'] },
    { company: 'Spotify', title: 'Content Strategist', location: 'Remote', mode: 'Remote', salary: '$3,000 – $4,500', summary: 'Shape editorial campaigns, podcast copy, and audience growth experiments.', tags: ['Content', 'Copywriting', 'Media'] },
    { company: 'Orange', title: 'Account Executive', location: 'Smart Village', mode: 'Hybrid', salary: 'EGP 15k + Bonus', summary: 'Manage corporate telecom accounts and negotiate annual service renewals.', tags: ['Sales', 'Accounts', 'Telecom'] },
    { company: 'Valeo', title: 'QA Test Engineer', location: 'Smart Village', mode: 'On-site', salary: 'EGP 22k – 34k', summary: 'Execute manual and automated tests to ensure automotive software quality.', tags: ['Testing', 'QA', 'Automation'] },
    { company: 'CIB', title: 'Relationship Manager', location: 'Cairo', mode: 'On-site', salary: 'EGP 24k – 38k', summary: 'Advise banking clients on credit, savings, and corporate financial solutions.', tags: ['Banking', 'Sales', 'Client Care'] }
  ];

  constructor(private router: Router) {}

  get filteredJobs() {
    const q = this.search.trim().toLowerCase();
    return this.jobs.filter(j => {
      const okMode = this.mode === 'ALL' || j.mode === this.mode;
      const okQ = !q || `${j.title} ${j.company} ${j.tags.join(' ')}`.toLowerCase().includes(q);
      return okMode && okQ;
    });
  }

  apply(): void {
    this.router.navigate(['/add-application']);
  }
}