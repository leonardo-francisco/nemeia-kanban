import { Priority } from './priority';

export interface CreateKanbanCardRequest {
  columnId: string;
  title: string;
  description?: string;
  priority: Priority;
  position: number;
  dueDate?: string | null;
  assignedUserId?: string | null;
}

export interface UpdateKanbanCardRequest {
  title: string;
  description?: string;
  priority: Priority;
  dueDate?: string | null;
  assignedUserId?: string | null;
}

export interface MoveKanbanCardRequest {
  targetColumnId: string;
  targetPosition: number;
}
