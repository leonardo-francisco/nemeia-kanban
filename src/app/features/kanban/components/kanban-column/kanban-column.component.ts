import {
  Component,
  input,
  output
} from '@angular/core';

import {
  CdkDropList,
  CdkDrag,
  CdkDragDrop
} from '@angular/cdk/drag-drop';

import {
  LucideAngularModule,
  Plus
} from 'lucide-angular';

import {
  KanbanCard,
  KanbanColumn
} from '../../../../core/models';

import {
  KanbanCardComponent
} from '../kanban-card/kanban-card.component';

@Component({
  selector: 'app-kanban-column',
  standalone: true,
  imports: [
    CdkDropList,
    CdkDrag,
    LucideAngularModule,
    KanbanCardComponent
  ],
  templateUrl: './kanban-column.component.html',
  styleUrl: './kanban-column.component.scss'
})
export class KanbanColumnComponent {

  readonly column = input.required<KanbanColumn>();

  readonly added = output<string>();
  readonly edited = output<KanbanCard>();
  readonly deleted = output<KanbanCard>();

  readonly dropped =
    output<CdkDragDrop<
      KanbanCard[],
      KanbanCard[],
      KanbanCard
    >>();

  readonly plusIcon = Plus;
}
