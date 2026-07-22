import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

export interface Department {
  id?: number;
  name: string;
  description: string;
  status?: string;
  employees?: any[];
}

@Injectable({
  providedIn: 'root'
})
export class DepartmentService {

  private apiUrl = 'http://localhost:5149/api/Departments';

  constructor(private http: HttpClient) {}

  getDepartments(): Observable<Department[]> {
    return this.http.get<Department[]>(this.apiUrl);
  }


  getDepartment(id: number): Observable<Department> {
    return this.http.get<Department>(`${this.apiUrl}/${id}`);
  }


  addDepartment(department: Department): Observable<Department> {

    return this.http.post<Department>(
      this.apiUrl,
      department
    );

  }


  updateDepartment(
    id: number,
    department: Department
  ): Observable<any> {

    return this.http.put(
      `${this.apiUrl}/${id}`,
      department
    );

  }


  deleteDepartment(id: number): Observable<void> {

    return this.http.delete<void>(
      `${this.apiUrl}/${id}`
    );

  }

}