import { Component, OnInit } from '@angular/core';
import { ApplicationService } from '../../services/application.service';

@Component({
  selector: 'app-applications',
  templateUrl: './applications.component.html',
  styleUrls: ['./applications.component.css']
})
export class ApplicationsComponent implements OnInit {
  applications: any[] = [];
  search = '';
  statusFilter = 'ALL';
  pageNumber = 0;
  pageSize = 5;
  totalPages = 1;
  totalElements = 0;
  loading = false;
  error = '';

  constructor(private appService: ApplicationService) {}

  ngOnInit(): void {
    this.load();
  }

  load(): void {
    this.loading = true;
    this.error = '';
    this.appService.getPage(this.pageNumber, this.pageSize).subscribe({
      next: (res) => {
        this.applications = res.content || [];
        this.totalPages = Math.max(1, res.totalPages || 1);
        this.totalElements = res.totalElements || this.applications.length;
        this.loading = false;
      },
      error: () => {
        this.loading = false;
        this.error = 'تعذر الاتصال بالباك إند. تأكدي إن Spring Boot شغال على port 8080.';
      }
    });
  }

  get filtered(): any[] {
    const q = this.search.trim().toLowerCase();
    return this.applications.filter(a => {
      const okStatus = this.statusFilter === 'ALL' || a.status === this.statusFilter;
      const okQ = !q || (a.companyName || '').toLowerCase().includes(q) || (a.jobTitle || '').toLowerCase().includes(q);
      return okStatus && okQ;
    });
  }

  countBy(status: string): number {
    return this.applications.filter(a => a.status === status).length;
  }

  remove(id: number): void {
    this.appService.delete(id).subscribe({
      next: () => this.load(),
      error: () => (this.error = 'حصل خطأ أثناء الحذف')
    });
  }

  prev(): void { if (this.pageNumber > 0) { this.pageNumber--; this.load(); } }
  next(): void { if (this.pageNumber + 1 < this.totalPages) { this.pageNumber++; this.load(); } }
  badge(status: string): string { return 'badge badge-' + (status || 'applied').toLowerCase(); }
}