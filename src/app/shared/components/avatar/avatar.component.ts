import {
  Component,
  input,
  computed,
  signal
} from '@angular/core';

@Component({
  selector: 'app-avatar',
  standalone: true,
  templateUrl: './avatar.component.html',
  styleUrl: './avatar.component.scss'
})
export class AvatarComponent {

  readonly name = input('');
  readonly imageUrl = input<string | null>(null);

  readonly size = input<'xs' | 'sm' | 'md' | 'lg' | 'xl'>('md');

  readonly failedUrl = signal<string | null>(null);

  readonly showImage = computed(() =>
    !!this.imageUrl() &&
    this.imageUrl() !== this.failedUrl()
  );

  readonly initials = computed(() => {

    const name = this.name().trim();

    if (!name) {
      return '?';
    }

    return name
      .split(/\s+/)
      .slice(0, 2)
      .map(part => part.charAt(0))
      .join('')
      .toUpperCase();
  });

  handleImageError(): void {
    this.failedUrl.set(this.imageUrl());
  }
}
