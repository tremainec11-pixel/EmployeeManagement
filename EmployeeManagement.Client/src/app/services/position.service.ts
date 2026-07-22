import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';


export interface Position {

  id?: number;
  title: string;
  description: string;
  salary: number;

}


@Injectable({
  providedIn: 'root'
})
export class PositionService {

  private apiUrl = 'http://localhost:5149/api/Positions';


  constructor(private http: HttpClient) {}


  getPositions(): Observable<Position[]> {

    return this.http.get<Position[]>(this.apiUrl);

  }


  getPosition(id: number): Observable<Position> {

    return this.http.get<Position>(
      `${this.apiUrl}/${id}`
    );

  }


  addPosition(position: Position): Observable<Position> {

    return this.http.post<Position>(
      this.apiUrl,
      position
    );

  }


  updatePosition(position: Position): Observable<Position> {

    return this.http.put<Position>(
      `${this.apiUrl}/${position.id}`,
      position
    );

  }


  deletePosition(id: number): Observable<any> {

    return this.http.delete(
      `${this.apiUrl}/${id}`
    );

  }

}