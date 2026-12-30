import { Component, inject } from '@angular/core';

import {
  LucideAngularModule,
  CircleCheck,
  CircleX,
  TriangleAlert,
  Info,
  X
} from 'lucide-angular';

import {
  NotificationService
} from '../../../core/services/notification.service';

import {
  NotificationType
} from '../../../core/models';

@Component({
  selector: 'app-notification',
  standalone: true,
  imports: [LucideAngularModule],
  templateUrl: './notification.component.html',
  styleUrl: './notification.component.scss'
})
export class NotificationComponent {

  readonly notificationService = inject(NotificationService);

  readonly closeIcon = X;

  readonly icons = {
    success: CircleCheck,
    error: CircleX,
    warning: TriangleAlert,
    info: Info
  };

  readonly titles: Record<NotificationType, string> = {
    success: 'Success',
    error: 'Error',
    warning: 'Warning',
    info: 'Information'
  };

  remove(id: string): void {
    this.notificationService.remove(id);
  }
}
