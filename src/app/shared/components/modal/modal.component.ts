import {
  Component,
  input,
  output,
  viewChild,
  ElementRef,
  effect
} from '@angular/core';

import {
  LucideAngularModule,
  X
} from 'lucide-angular';

@Component({
  selector: 'app-modal',
  standalone: true,
  imports: [LucideAngularModule],
  templateUrl: './modal.component.html',
  styleUrl: './modal.component.scss'
})
export class ModalComponent {

  readonly title = input('');
  readonly isOpen = input(false);

  readonly size = input<'sm' | 'md' | 'lg' | 'xl'>('md');

  readonly closeOnBackdrop = input(true);
  readonly closeOnEscape = input(true);
  readonly showCloseButton = input(true);

  readonly closed = output<void>();

  readonly closeIcon = X;

  private readonly dialog =
    viewChild<ElementRef<HTMLDialogElement>>('dialog');

  constructor() {

    effect(() => {

      const element = this.dialog()?.nativeElement;

      if (!element) {
        return;
      }

      if (this.isOpen() && !element.open) {
        element.showModal();
      }

      if (!this.isOpen() && element.open) {
        element.close();
      }
    });
  }

  requestClose(): void {
    this.closed.emit();
  }

  handleCancel(event: Event): void {

    event.preventDefault();

    if (this.closeOnEscape()) {
      this.requestClose();
    }
  }

  handleBackdrop(event: MouseEvent): void {

    if (
      this.closeOnBackdrop() &&
      event.target === this.dialog()?.nativeElement
    ) {
      this.requestClose();
    }
  }
}
