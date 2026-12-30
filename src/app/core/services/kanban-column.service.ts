import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

import { KanbanColumn } from '../models';

import {
  CreateKanbanColumnRequest,
  UpdateKanbanColumnRequest,
  ReorderKanbanColumnsRequest
} from '../models/kanban-column-request.model';

import { environment } from '../../../environments/environment';

@Injectable({
  providedIn: 'root'
})
export class KanbanColumnService {

  private readonly http = inject(HttpClient);

  private readonly apiUrl =
    `${environment.apiUrl}/columns`;

  getByBoardId(boardId: string): Observable<KanbanColumn[]> {

    return this.http.get<KanbanColumn[]>(
      `${this.apiUrl}/board/${boardId}`
    );
  }

  getById(id: string): Observable<KanbanColumn> {

    return this.http.get<KanbanColumn>(
      `${this.apiUrl}/${id}`
    );
  }

  create(
    request: CreateKanbanColumnRequest
  ): Observable<KanbanColumn> {

    return this.http.post<KanbanColumn>(
      this.apiUrl,
      request
    );
  }

  update(
    id: string,
    request: UpdateKanbanColumnRequest
  ): Observable<KanbanColumn> {

    return this.http.put<KanbanColumn>(
      `${this.apiUrl}/${id}`,
      request
    );
  }

  delete(id: string): Observable<void> {

    return this.http.delete<void>(
      `${this.apiUrl}/${id}`
    );
  }

  reorder(
    request: ReorderKanbanColumnsRequest
  ): Observable<void> {

    return this.http.patch<void>(
      `${this.apiUrl}/reorder`,
      request
    );
  }
}
