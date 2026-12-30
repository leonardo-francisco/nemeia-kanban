import { KanbanCard } from './kanban-card.model';

export interface KanbanColumn {
  id: string;
  boardId: string;
  name: string;
  color: string;
  position: number;
  cards: KanbanCard[];
}
