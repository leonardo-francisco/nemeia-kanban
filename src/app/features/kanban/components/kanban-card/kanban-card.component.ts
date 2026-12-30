import {
  Component,
  input,
  output,
  computed,
  signal,
  HostListener
} from '@angular/core';

import { DatePipe } from '@angular/common';

import {
  LucideAngularModule,
  Ellipsis,
  CalendarDays,
  CircleUserRound,
  Pencil,
  Trash2
} from 'lucide-angular';

import {
  KanbanCard,
  Priority
} from '../../../../core/models';

@Component({
  selector: 'app-kanban-card',
  standalone: true,
  imports: [
    DatePipe,
    LucideAngularModule
  ],
  templateUrl: './kanban-card.component.html',
  styleUrl: './kanban-card.component.scss'
})
export class KanbanCardComponent {

  readonly card = input.required<KanbanCard>();

  readonly edited = output<KanbanCard>();
  readonly deleted = output<KanbanCard>();

  readonly menuOpen = signal(false);

  readonly menuIcon = Ellipsis;
  readonly calendarIcon = CalendarDays;
  readonly userIcon = CircleUserRound;
  readonly editIcon = Pencil;
  readonly deleteIcon = Trash2;

  readonly priorityLabel = computed(() => {

    switch (this.card().priority) {
      case Priority.High:
        return 'High';

      case Priority.Medium:
        return 'Medium';

      default:
        return 'Low';
    }
  });

  readonly priorityClass = computed(() =>
    this.priorityLabel().toLowerCase()
  );

  toggleMenu(event: MouseEvent): void {

    event.stopPropagation();

    this.menuOpen.update(value => !value);
  }

  edit(): void {

    this.menuOpen.set(false);
    this.edited.emit(this.card());
  }

  delete(): void {

    this.menuOpen.set(false);
    this.deleted.emit(this.card());
  }

  @HostListener('document:click')
  closeMenu(): void {
    this.menuOpen.set(false);
  }

  @HostListener('document:keydown.escape')
  handleEscape(): void {
    this.menuOpen.set(false);
  }
}
