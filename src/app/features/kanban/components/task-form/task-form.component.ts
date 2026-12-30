import {
  Component,
  input,
  output,
  inject,
  effect
} from '@angular/core';

import {
  NonNullableFormBuilder,
  ReactiveFormsModule,
  Validators
} from '@angular/forms';

import {
  KanbanCard,
  KanbanColumn,
  Priority
} from '../../../../core/models';

import {
  ModalComponent,
  InputComponent,
  ButtonComponent
} from '../../../../shared/components';

export interface TaskFormValue {
  title: string;
  description: string;
  priority: Priority;
  columnId: string;
  dueDate: string | null;
}

@Component({
  selector: 'app-task-form',
  standalone: true,
  imports: [
    ReactiveFormsModule,
    ModalComponent,
    InputComponent,
    ButtonComponent
  ],
  templateUrl: './task-form.component.html',
  styleUrl: './task-form.component.scss'
})
export class TaskFormComponent {

  private readonly fb =
    inject(NonNullableFormBuilder);

  readonly isOpen = input(false);

  readonly card =
    input<KanbanCard | null>(null);

  readonly columns =
    input<KanbanColumn[]>([]);

  readonly selectedColumnId = input('');

  readonly saved = output<TaskFormValue>();
  readonly closed = output<void>();

  readonly priorities = [
    { value: Priority.Low, label: 'Low' },
    { value: Priority.Medium, label: 'Medium' },
    { value: Priority.High, label: 'High' }
  ];

  readonly taskForm = this.fb.group({

    title: [
      '',
      [
        Validators.required,
        Validators.maxLength(150),
        Validators.pattern(/\S/)
      ]
    ],

    description: [
      '',
      Validators.maxLength(2000)
    ],

    priority: [
      Priority.Medium,
      Validators.required
    ],

    columnId: [
      '',
      Validators.required
    ],

    dueDate: ['']

  });

  constructor() {

    effect(() => {

      if (!this.isOpen()) {
        return;
      }

      const card = this.card();

      const columnId =
        card?.columnId ||
        this.selectedColumnId() ||
        this.columns()[0]?.id ||
        '';

      this.taskForm.reset({

        title: card?.title ?? '',

        description: card?.description ?? '',

        priority: card?.priority ?? Priority.Medium,

        columnId,

        dueDate: card?.dueDate?.slice(0, 10) ?? ''

      });
    });
  }

  get titleError(): string {

    const control = this.taskForm.controls.title;

    if (!control.touched) {
      return '';
    }

    if (
      control.hasError('required') ||
      control.hasError('pattern')
    ) {
      return 'Title is required.';
    }

    if (control.hasError('maxlength')) {
      return 'Title must have at most 150 characters.';
    }

    return '';
  }

  submit(): void {

    this.taskForm.controls.title.setValue(
      this.taskForm.controls.title.value.trim()
    );

    if (this.taskForm.invalid) {
      this.taskForm.markAllAsTouched();
      return;
    }

    const value = this.taskForm.getRawValue();

    this.saved.emit({
      ...value,
      dueDate: value.dueDate || null
    });
  }
}
