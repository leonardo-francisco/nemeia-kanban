import {
  Component,
  input,
  output
} from '@angular/core';

import {
  LucideAngularModule,
  LucideIconData,
  ClipboardList,
  Plus
} from 'lucide-angular';

import {
  ButtonComponent
} from '../button/button.component';

@Component({
  selector: 'app-empty-state',
  standalone: true,
  imports: [
    LucideAngularModule,
    ButtonComponent
  ],
  templateUrl: './empty-state.component.html',
  styleUrl: './empty-state.component.scss'
})
export class EmptyStateComponent {

  readonly title = input('Nothing here yet');
  readonly description = input('');
  readonly actionText = input('');

  readonly icon = input<LucideIconData>(ClipboardList);

  readonly action = output<void>();

  readonly plusIcon = Plus;
}
