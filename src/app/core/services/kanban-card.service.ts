import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

import { KanbanCard } from '../models';

import {
  CreateKanbanCardRequest,
  UpdateKanbanCardRequest,
  MoveKanbanCardRequest
} from '../models/kanban-card-request.model';

import { environment } from '../../../environments/environment';

@Injectable({
  providedIn: 'root'
})
export class KanbanCardService {

  private readonly http = inject(HttpClient);

  private readonly apiUrl =
    `${environment.apiUrl}/cards`;

  getByColumnId(columnId: string): Observable<KanbanCard[]> {

    return this.http.get<KanbanCard[]>(
      `${this.apiUrl}/column/${columnId}`
    );
  }

  getById(id: string): Observable<KanbanCard> {

    return this.http.get<KanbanCard>(
      `${this.apiUrl}/${id}`
    );
  }

  create(
    request: CreateKanbanCardRequest
  ): Observable<KanbanCard> {

    return this.http.post<KanbanCard>(
      this.apiUrl,
      request
    );
  }

  update(
    id: string,
    request: UpdateKanbanCardRequest
  ): Observable<KanbanCard> {

    return this.http.put<KanbanCard>(
      `${this.apiUrl}/${id}`,
      request
    );
  }

  delete(id: string): Observable<void> {

    return this.http.delete<void>(
      `${this.apiUrl}/${id}`
    );
  }

  move(
    id: string,
    request: MoveKanbanCardRequest
  ): Observable<KanbanCard> {

    return this.http.patch<KanbanCard>(
      `${this.apiUrl}/${id}/move`,
      request
    );
  }
}
