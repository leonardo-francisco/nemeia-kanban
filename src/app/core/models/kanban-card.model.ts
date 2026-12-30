import { Priority } from './priority';

export interface KanbanCard {
  id: string;
  columnId: string;
  title: string;
  description?: string;
  priority: Priority;
  position: number;
  dueDate?: string | null;
  assignedUserId?: string | null;
  createdAt: string;
  updatedAt?: string | null;
}
