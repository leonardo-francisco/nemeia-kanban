import {
  Component,
  input,
  output
} from '@angular/core';

import {
  LucideAngularModule,
  TriangleAlert
} from 'lucide-angular';

import {
  ModalComponent
} from '../modal/modal.component';

import {
  ButtonComponent,
  ButtonVariant
} from '../button/button.component';

@Component({
  selector: 'app-confirm-dialog',
  standalone: true,
  imports: [
    ModalComponent,
    ButtonComponent,
    LucideAngularModule
  ],
  templateUrl: './confirm-dialog.component.html',
  styleUrl: './confirm-dialog.component.scss'
})
export class ConfirmDialogComponent {

  readonly isOpen = input(false);
  readonly loading = input(false);

  readonly title = input('Confirm action');
  readonly message = input('Are you sure?');

  readonly confirmText = input('Confirm');
  readonly cancelText = input('Cancel');

  readonly variant = input<ButtonVariant>('danger');

  readonly confirmed = output<void>();
  readonly cancelled = output<void>();

  readonly warningIcon = TriangleAlert;

  confirm(): void {

    if (!this.loading()) {
      this.confirmed.emit();
    }
  }

  cancel(): void {

    if (!this.loading()) {
      this.cancelled.emit();
    }
  }
}
