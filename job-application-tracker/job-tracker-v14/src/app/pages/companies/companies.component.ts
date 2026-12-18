import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { I18nService } from '../../services/i18n.service';

@Component({
  selector: 'app-companies',
  templateUrl: './companies.component.html',
  styleUrls: ['./companies.component.css']
})
export class CompaniesComponent {
  search = '';
  selected: any = null;

  companies = [
    {
      name: 'Stripe', letter: 'S', color: '#635bff', industry: 'FinTech', city: 'Remote',
      size: '8,000+ employees', founded: '2010', workMode: 'Remote / Hybrid',
      email: 'careers@stripe.com', website: 'https://stripe.com/jobs',
      description: 'Global financial infrastructure platform powering online payments, billing, and financial automation for millions of businesses.',
      benefits: ['Health Insurance', 'Home Office Stipend', 'Flexible Hours', 'Annual Learning Budget'],
      jobs: [
        { title: 'Backend Java Developer', location: 'Remote', mode: 'Remote', type: 'Full-time', salary: '$4,000 – $6,000' }
      ]
    },
    {
      name: 'Google', letter: 'G', color: '#2563eb', industry: 'Technology', city: 'Cairo',
      size: '180,000+ employees', founded: '1998', workMode: 'Hybrid',
      email: 'careers-eg@google.com', website: 'https://careers.google.com',
      description: 'Global technology leader building search, cloud, analytics, AI, and productivity products used by billions of people.',
      benefits: ['Medical & Dental', 'Free Meals', 'Hybrid Schedule', 'Stock Grants'],
      jobs: [
        { title: 'Data Analyst', location: 'Cairo', mode: 'Hybrid', type: 'Full-time', salary: 'EGP 30k – 45k' }
      ]
    },
    {
      name: 'Microsoft', letter: 'M', color: '#0ea5e9', industry: 'Software & Cloud', city: 'Cairo',
      size: '220,000+ employees', founded: '1975', workMode: 'Hybrid',
      email: 'careers@microsoft.com', website: 'https://careers.microsoft.com',
      description: 'Enterprise cloud platforms, developer tools, AI services, and business productivity software across global offices.',
      benefits: ['Global Mobility', 'Wellness Allowance', 'Hybrid Work', 'Annual Bonus'],
      jobs: [
        { title: 'Cloud Support Engineer', location: 'Cairo', mode: 'Hybrid', type: 'Full-time', salary: 'EGP 28k – 42k' }
      ]
    },
    {
      name: 'Vodafone', letter: 'V', color: '#e11d48', industry: 'Telecommunications', city: 'Smart Village',
      size: '90,000+ employees', founded: '1998', workMode: 'On-site / Hybrid',
      email: 'talent@vodafone.com.eg', website: 'https://careers.vodafone.com',
      description: 'Leading telecommunications operator in Egypt offering mobile, digital services, commercial sales, and enterprise HR programs.',
      benefits: ['Commission Plans', 'Medical Insurance', 'Transportation', 'Training Academy'],
      jobs: [
        { title: 'Sales Representative', location: 'Smart Village', mode: 'On-site', type: 'Full-time', salary: 'EGP 12k + Commission' },
        { title: 'HR Specialist', location: 'Smart Village', mode: 'Hybrid', type: 'Full-time', salary: 'EGP 16k – 24k' }
      ]
    },
    {
      name: 'Amazon', letter: 'A', color: '#f59e0b', industry: 'E-Commerce & Logistics', city: 'Cairo',
      size: '1,500,000+ employees', founded: '1994', workMode: 'On-site / Remote',
      email: 'jobs-egypt@amazon.com', website: 'https://amazon.jobs',
      description: 'Global retail, logistics, fulfillment operations, and customer experience teams expanding across Egypt and MENA.',
      benefits: ['Performance Bonus', 'Health Coverage', 'Shift Allowances', 'Career Growth'],
      jobs: [
        { title: 'Supply Chain Coordinator', location: 'Cairo', mode: 'On-site', type: 'Full-time', salary: 'EGP 18k – 26k' },
        { title: 'Customer Service Associate', location: 'Cairo', mode: 'Remote', type: 'Full-time', salary: 'EGP 11k – 15k' }
      ]
    },
    {
      name: 'Unilever', letter: 'U', color: '#1d4ed8', industry: 'FMCG & Consumer Goods', city: 'New Cairo',
      size: '127,000+ employees', founded: '1929', workMode: 'Hybrid',
      email: 'careers.eg@unilever.com', website: 'https://careers.unilever.com',
      description: 'Global consumer goods leader behind trusted household food, hygiene, and personal care brands.',
      benefits: ['Hybrid Fridays', 'Family Medical', 'Profit Share', 'Leadership Tracks'],
      jobs: [
        { title: 'Digital Marketing Specialist', location: 'New Cairo', mode: 'Hybrid', type: 'Full-time', salary: 'EGP 20k – 30k' },
        { title: 'Brand Manager', location: 'New Cairo', mode: 'On-site', type: 'Full-time', salary: 'EGP 32k – 48k' }
      ]
    },
    {
      name: 'PwC', letter: 'P', color: '#ea580c', industry: 'Finance & Consulting', city: 'New Cairo',
      size: '360,000+ employees', founded: '1998', workMode: 'Hybrid',
      email: 'careers@pwc.com', website: 'https://www.pwc.com/m1/en/careers.html',
      description: 'International advisory, audit, tax, and financial consulting firm helping organizations build trust and solve complex problems.',
      benefits: ['CPA/IFRS Support', 'Medical Plan', 'Annual Bonus', 'Mentorship'],
      jobs: [
        { title: 'Junior Financial Analyst', location: 'New Cairo', mode: 'Hybrid', type: 'Full-time', salary: 'EGP 22k – 32k' },
        { title: 'Audit Associate', location: 'New Cairo', mode: 'On-site', type: 'Full-time', salary: 'EGP 18k – 26k' }
      ]
    },
    {
      name: 'Figma', letter: 'F', color: '#111827', industry: 'Design & SaaS', city: 'Remote',
      size: '1,500+ employees', founded: '2012', workMode: 'Remote',
      email: 'recruiting@figma.com', website: 'https://www.figma.com/careers',
      description: 'Collaborative browser-based interface design platform enabling product teams to design, prototype, and ship faster.',
      benefits: ['Remote-First', 'Equipment Budget', 'Wellness Stipend', 'Paid Time Off'],
      jobs: [
        { title: 'UI/UX Designer', location: 'Remote', mode: 'Remote', type: 'Full-time', salary: '$3,500 – $5,000' }
      ]
    },
    {
      name: 'Orange', letter: 'O', color: '#f97316', industry: 'Telecommunications', city: 'Smart Village',
      size: '130,000+ employees', founded: '1998', workMode: 'Hybrid',
      email: 'careers@orange.eg', website: 'https://orange.jobs',
      description: 'Major telecommunications and enterprise IT services provider serving individual and corporate clients across Egypt.',
      benefits: ['Sales Bonus', 'Health Insurance', 'Mobile Package', 'Flexible Hybrid'],
      jobs: [
        { title: 'Account Executive', location: 'Smart Village', mode: 'Hybrid', type: 'Full-time', salary: 'EGP 15k + Bonus' }
      ]
    },
    {
      name: 'CIB', letter: 'C', color: '#0f766e', industry: 'Banking & Finance', city: 'Cairo',
      size: '8,500+ employees', founded: '1975', workMode: 'On-site',
      email: 'recruitment@cibeg.com', website: 'https://www.cibeg.com/en/careers',
      description: 'Leading private sector bank in Egypt providing retail, commercial, and corporate banking solutions.',
      benefits: ['Banking Loans', 'Family Insurance', 'Annual Bonus', 'Career Academy'],
      jobs: [
        { title: 'Relationship Manager', location: 'Cairo', mode: 'On-site', type: 'Full-time', salary: 'EGP 24k – 38k' }
      ]
    }
  ];

  constructor(private router: Router, public i18n: I18nService) {}

  get filtered() {
    const q = this.search.trim().toLowerCase();
    return this.companies.filter(c =>
      !q || `${c.name} ${c.industry} ${c.city}`.toLowerCase().includes(q)
    );
  }

  apply(): void {
    this.router.navigate(['/add-application']);
  }
}