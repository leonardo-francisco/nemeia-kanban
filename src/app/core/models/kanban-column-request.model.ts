export interface CreateKanbanColumnRequest {
  boardId: string;
  name: string;
  color: string;
  position: number;
}

export interface UpdateKanbanColumnRequest {
  name: string;
  color: string;
}

export interface ReorderKanbanColumnsRequest {
  boardId: string;
  columns: ColumnPosition[];
}

export interface ColumnPosition {
  columnId: string;
  position: number;
}
