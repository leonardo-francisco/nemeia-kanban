import {
  Injectable,
  signal
} from '@angular/core';

import {
  Notification,
  NotificationType
} from '../models';

@Injectable({
  providedIn: 'root'
})
export class NotificationService {

  private readonly notificationsSignal =
    signal<Notification[]>([]);

  private readonly timers = new Map<
    string,
    ReturnType<typeof setTimeout>
  >();

  readonly notifications =
    this.notificationsSignal.asReadonly();

  success(message: string, duration = 4000): void {
    this.show(message, 'success', duration);
  }

  error(message: string, duration = 6000): void {
    this.show(message, 'error', duration);
  }

  warning(message: string, duration = 5000): void {
    this.show(message, 'warning', duration);
  }

  info(message: string, duration = 4000): void {
    this.show(message, 'info', duration);
  }

  show(
    message: string,
    type: NotificationType,
    duration: number = 4000
  ): void {

    const notification: Notification = {
      id: crypto.randomUUID(),
      message,
      type,
      duration
    };

    this.notificationsSignal.update(
      notifications => [...notifications, notification]
    );

    if (duration > 0) {

      const timer = setTimeout(() => {
        this.remove(notification.id);
      }, duration);

      this.timers.set(notification.id, timer);
    }
  }

  remove(id: string): void {

    const timer = this.timers.get(id);

    if (timer !== undefined) {
      clearTimeout(timer);
      this.timers.delete(id);
    }

    this.notificationsSignal.update(
      notifications =>
        notifications.filter(item => item.id !== id)
    );
  }

  clear(): void {

    this.timers.forEach(timer => clearTimeout(timer));
    this.timers.clear();

    this.notificationsSignal.set([]);
  }
}
