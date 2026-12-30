import {
  Injectable,
  signal,
  computed,
  effect,
  inject
} from '@angular/core';

import {
  Board,
  KanbanCard,
  KanbanColumn,
  Priority,
  CreateKanbanCardRequest,
  UpdateKanbanCardRequest
} from '../../../core/models';

import {
  AuthService
} from '../../../core/services';

@Injectable({
  providedIn: 'root'
})
export class KanbanStoreService {

  private readonly authService = inject(AuthService);

  private readonly boardSignal =
    signal<Board | null>(null);

  private readonly activeStorageKey =
    signal<string | null>(null);

  readonly board = this.boardSignal.asReadonly();

  readonly columns = computed(() =>
    this.board()?.columns ?? []
  );

  readonly totalTasks = computed(() =>
    this.columns().reduce(
      (total, column) => total + column.cards.length,
      0
    )
  );

  readonly completedTasks = computed(() =>
    this.columns()
      .filter(column => column.name === 'Done')
      .reduce(
        (total, column) => total + column.cards.length,
        0
      )
  );

  readonly progress = computed(() => {

    const total = this.totalTasks();

    return total === 0
      ? 0
      : Math.round(
          this.completedTasks() / total * 100
        );
  });

  constructor() {

    effect(() => {

      const board = this.boardSignal();
      const key = this.activeStorageKey();

      if (board && key) {
        try {
          localStorage.setItem(
            key,
            JSON.stringify(board)
          );
        } catch {
          console.warn('Unable to persist board.');
        }
      }

    });
  }

  initialize(): void {

    const userId =
      this.authService.getCurrentUser()?.id ?? 'demo';

    const key = `nemeia.kanban.board.${userId}`;

    if (
      this.activeStorageKey() === key &&
      this.boardSignal()
    ) {
      return;
    }

    const board =
      this.loadBoard(key) ?? this.createMockBoard(userId);

    this.boardSignal.set(board);
    this.activeStorageKey.set(key);
  }

  createCard(
    request: CreateKanbanCardRequest
  ): void {

    const card: KanbanCard = {
      ...request,
      id: crypto.randomUUID(),
      createdAt: new Date().toISOString()
    };

    this.updateColumns(columns =>
      columns.map(column => {

        if (column.id !== request.columnId) {
          return column;
        }

        return {
          ...column,
          cards: this.normalizeCards([
            ...column.cards,
            card
          ], column.id)
        };

      })
    );
  }

  updateCard(
    id: string,
    request: UpdateKanbanCardRequest
  ): void {

    this.updateColumns(columns =>
      columns.map(column => ({
        ...column,
        cards: column.cards.map(card =>
          card.id === id
            ? {
                ...card,
                ...request,
                updatedAt: new Date().toISOString()
              }
            : card
        )
      }))
    );
  }

  deleteCard(id: string): void {

    this.updateColumns(columns =>
      columns.map(column => ({
        ...column,
        cards: this.normalizeCards(
          column.cards.filter(card => card.id !== id),
          column.id
        )
      }))
    );
  }

  moveCard(
    cardId: string,
    targetColumnId: string,
    targetPosition: number
  ): void {

    this.updateColumns(columns => {

      const sourceColumn = columns.find(column =>
        column.cards.some(card => card.id === cardId)
      );

      const targetColumn = columns.find(column =>
        column.id === targetColumnId
      );

      const card = sourceColumn?.cards.find(
        item => item.id === cardId
      );

      if (!sourceColumn || !targetColumn || !card) {
        return columns;
      }

      return columns.map(column => {

        if (
          column.id !== sourceColumn.id &&
          column.id !== targetColumnId
        ) {
          return column;
        }

        const cards = column.cards.filter(
          item => item.id !== cardId
        );

        if (column.id === targetColumnId) {

          const position = Math.max(
            0,
            Math.min(targetPosition, cards.length)
          );

          cards.splice(position, 0, {
            ...card,
            columnId: targetColumnId,
            updatedAt: new Date().toISOString()
          });
        }

        return {
          ...column,
          cards: this.normalizeCards(cards, column.id)
        };

      });
    });
  }

  private updateColumns(
    updater: (columns: KanbanColumn[]) => KanbanColumn[]
  ): void {

    this.boardSignal.update(board => {

      if (!board) {
        return null;
      }

      return {
        ...board,
        columns: updater(board.columns),
        updatedAt: new Date().toISOString()
      };

    });
  }

  private normalizeCards(
    cards: KanbanCard[],
    columnId: string
  ): KanbanCard[] {

    return cards.map((card, index) => ({
      ...card,
      columnId,
      position: index
    }));
  }

  private loadBoard(key: string): Board | null {

    try {

      const stored = localStorage.getItem(key);

      if (!stored) {
        return null;
      }

      const board = JSON.parse(stored) as Board;

      return Array.isArray(board.columns)
        ? board
        : null;

    } catch {
      return null;
    }
  }

  private createMockBoard(userId: string): Board {

    const boardId = crypto.randomUUID();
    const createdAt = new Date().toISOString();

    const createColumn = (
      name: string,
      color: string,
      position: number,
      tasks: {
        title: string;
        priority: Priority;
      }[]
    ): KanbanColumn => {

      const columnId = crypto.randomUUID();

      return {
        id: columnId,
        boardId,
        name,
        color,
        position,

        cards: tasks.map((task, index) => ({
          id: crypto.randomUUID(),
          columnId,
          title: task.title,
          priority: task.priority,
          position: index,
          createdAt
        }))
      };
    };

    return {
      id: boardId,
      userId,
      name: 'Meu projeto',
      description: 'Nemeia.Kanban development board',
      createdAt,

      columns: [

        createColumn('To Do', '#94a3b8', 0, [
          {
            title: 'Criar autenticação',
            priority: Priority.High
          },
          {
            title: 'Configurar banco',
            priority: Priority.Medium
          },
          {
            title: 'Criar entidades',
            priority: Priority.Low
          }
        ]),

        createColumn('In Progress', '#60a5fa', 1, [
          {
            title: 'Layout Angular',
            priority: Priority.High
          },
          {
            title: 'Implementar JWT',
            priority: Priority.Medium
          }
        ]),

        createColumn('Done', '#4ade80', 2, [
          {
            title: 'Criar Solution',
            priority: Priority.Low
          },
          {
            title: 'Configurar Scalar',
            priority: Priority.Low
          }
        ])

      ]
    };
  }
}
