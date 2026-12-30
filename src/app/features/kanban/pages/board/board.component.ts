import {
  Component,
  inject,
  signal,
  OnInit
} from '@angular/core';

import {
  CdkDropListGroup,
  CdkDragDrop
} from '@angular/cdk/drag-drop';

import {
  LucideAngularModule,
  Plus,
  LayoutDashboard,
  ListTodo,
  CircleCheck
} from 'lucide-angular';

import {
  KanbanCard
} from '../../../../core/models';

import {
  NotificationService
} from '../../../../core/services';

import {
  ButtonComponent,
  ConfirmDialogComponent
} from '../../../../shared/components';

import {
  KanbanColumnComponent
} from '../../components/kanban-column/kanban-column.component';

import {
  TaskFormComponent,
  TaskFormValue
} from '../../components/task-form/task-form.component';

import {
  KanbanStoreService
} from '../../services/kanban-store.service';

@Component({
  selector: 'app-board',
  standalone: true,
  imports: [
    CdkDropListGroup,
    LucideAngularModule,
    ButtonComponent,
    ConfirmDialogComponent,
    KanbanColumnComponent,
    TaskFormComponent
  ],
  templateUrl: './board.component.html',
  styleUrl: './board.component.scss'
})
export class BoardComponent implements OnInit {

  readonly store = inject(KanbanStoreService);

  private readonly notification =
    inject(NotificationService);

  readonly plusIcon = Plus;
  readonly boardIcon = LayoutDashboard;
  readonly tasksIcon = ListTodo;
  readonly completedIcon = CircleCheck;

  readonly showTaskForm = signal(false);
  readonly showDeleteDialog = signal(false);

  readonly selectedColumnId = signal('');

  readonly editingCard =
    signal<KanbanCard | null>(null);

  readonly deletingCard =
    signal<KanbanCard | null>(null);

  ngOnInit(): void {
    this.store.initialize();
  }

  openCreateTask(columnId?: string): void {

    this.editingCard.set(null);

    this.selectedColumnId.set(
      columnId ?? this.store.columns()[0]?.id ?? ''
    );

    this.showTaskForm.set(true);
  }

  openEditTask(card: KanbanCard): void {

    this.editingCard.set(card);
    this.selectedColumnId.set(card.columnId);
    this.showTaskForm.set(true);
  }

  closeTaskForm(): void {

    this.showTaskForm.set(false);
    this.editingCard.set(null);
  }

  saveTask(value: TaskFormValue): void {

    const card = this.editingCard();

    const targetColumn = this.store.columns().find(
      column => column.id === value.columnId
    );

    if (!targetColumn) {
      this.notification.error('Invalid column.');
      return;
    }

    if (card) {

      this.store.updateCard(card.id, {

        title: value.title,
        description: value.description,
        priority: value.priority,
        dueDate: value.dueDate

      });

      if (card.columnId !== value.columnId) {

        this.store.moveCard(
          card.id,
          value.columnId,
          targetColumn.cards.length
        );
      }

      this.notification.success(
        'Task updated successfully!'
      );

    } else {

      this.store.createCard({

        ...value,
        position: targetColumn.cards.length

      });

      this.notification.success(
        'Task created successfully!'
      );
    }

    this.closeTaskForm();
  }

  openDeleteDialog(card: KanbanCard): void {

    this.deletingCard.set(card);
    this.showDeleteDialog.set(true);
  }

  closeDeleteDialog(): void {

    this.showDeleteDialog.set(false);
    this.deletingCard.set(null);
  }

  deleteTask(): void {

    const card = this.deletingCard();

    if (!card) {
      return;
    }

    this.store.deleteCard(card.id);

    this.notification.success(
      'Task deleted successfully!'
    );

    this.closeDeleteDialog();
  }

  drop(
    event: CdkDragDrop<
      KanbanCard[],
      KanbanCard[],
      KanbanCard
    >
  ): void {

    if (!event.isPointerOverContainer) {
      return;
    }

    if (
      event.previousContainer === event.container &&
      event.previousIndex === event.currentIndex
    ) {
      return;
    }

    this.store.moveCard(
      event.item.data.id,
      event.container.id,
      event.currentIndex
    );
  }
}
