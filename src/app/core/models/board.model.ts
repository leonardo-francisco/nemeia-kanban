import { KanbanColumn } from './kanban-column.model';

export interface Board {
  id: string;
  userId: string;
  name: string;
  description?: string;
  columns: KanbanColumn[];
  createdAt: string;
  updatedAt?: string | null;
}
