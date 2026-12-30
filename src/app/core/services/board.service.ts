import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

import { Board } from '../models';

import {
  CreateBoardRequest,
  UpdateBoardRequest
} from '../models/board-request.model';

import { environment } from '../../../environments/environment';

@Injectable({
  providedIn: 'root'
})
export class BoardService {

  private readonly http = inject(HttpClient);

  private readonly apiUrl =
    `${environment.apiUrl}/boards`;

  getAll(): Observable<Board[]> {

    return this.http.get<Board[]>(this.apiUrl);
  }

  getById(id: string): Observable<Board> {

    return this.http.get<Board>(
      `${this.apiUrl}/${id}`
    );
  }

  create(request: CreateBoardRequest): Observable<Board> {

    return this.http.post<Board>(
      this.apiUrl,
      request
    );
  }

  update(
    id: string,
    request: UpdateBoardRequest
  ): Observable<Board> {

    return this.http.put<Board>(
      `${this.apiUrl}/${id}`,
      request
    );
  }

  delete(id: string): Observable<void> {

    return this.http.delete<void>(
      `${this.apiUrl}/${id}`
    );
  }
}
