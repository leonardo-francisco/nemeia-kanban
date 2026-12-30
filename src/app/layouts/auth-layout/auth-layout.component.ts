import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';

import {
  LucideAngularModule,
  LayoutDashboard
} from 'lucide-angular';

@Component({
  selector: 'app-auth-layout',
  standalone: true,
  imports: [
    RouterOutlet,
    LucideAngularModule
  ],
  templateUrl: './auth-layout.component.html',
  styleUrl: './auth-layout.component.scss'
})
export class AuthLayoutComponent {

  readonly logoIcon = LayoutDashboard;
  readonly currentYear = new Date().getFullYear();

}
