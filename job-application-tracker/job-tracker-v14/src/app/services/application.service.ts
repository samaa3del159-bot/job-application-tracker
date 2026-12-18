import { Injectable } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({ providedIn: 'root' })
export class ApplicationService {
  private baseUrl = 'http://localhost:8080/api/applications';

  constructor(private http: HttpClient) {}

  getPage(pageNumber = 0, pageSize = 5): Observable<any> {
    const params = new HttpParams()
      .set('pageNumber', pageNumber.toString())
      .set('pageSize', pageSize.toString());
    return this.http.get<any>(this.baseUrl, { params });
  }

  create(data: { companyName: string; jobTitle: string; notes: string }): Observable<any> {
    return this.http.post<any>(this.baseUrl, {
      companyName: data.companyName,
      jobTitle: data.jobTitle,
      status: 'APPLIED',
      notes: data.notes,
      applied: true
    });
  }

  delete(id: number): Observable<void> {
    return this.http.delete<void>(`${this.baseUrl}/${id}`);
  }
}