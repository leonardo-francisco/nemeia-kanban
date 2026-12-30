import {
  Component,
  inject,
  signal,
  HostListener
} from '@angular/core';

import { RouterOutlet } from '@angular/router';

import {
  LucideAngularModule,
  LayoutDashboard,
  Bell,
  ChevronDown,
  LogOut,
  UserRound
} from 'lucide-angular';

import {
  AuthService,
  NotificationService
} from '../../core/services';

import {
  AvatarComponent
} from '../../shared/components';

@Component({
  selector: 'app-main-layout',
  standalone: true,
  imports: [
    RouterOutlet,
    LucideAngularModule,
    AvatarComponent
  ],
  templateUrl: './main-layout.component.html',
  styleUrl: './main-layout.component.scss'
})
export class MainLayoutComponent {

  readonly authService = inject(AuthService);

  private readonly notification =
    inject(NotificationService);

  readonly menuOpen = signal(false);

  readonly logoIcon = LayoutDashboard;
  readonly bellIcon = Bell;
  readonly chevronIcon = ChevronDown;
  readonly logoutIcon = LogOut;
  readonly userIcon = UserRound;

  toggleMenu(): void {
    this.menuOpen.update(value => !value);
  }

  showNotifications(): void {
    this.notification.info('No new notifications.');
  }

  logout(): void {
    this.menuOpen.set(false);
    this.authService.logout();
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
