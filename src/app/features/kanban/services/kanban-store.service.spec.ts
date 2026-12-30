import { TestBed } from '@angular/core/testing';

import { KanbanStoreService } from './kanban-store.service';

describe('KanbanStoreService', () => {
  let service: KanbanStoreService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(KanbanStoreService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
