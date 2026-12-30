import {
  Component,
  inject,
  signal,
  DestroyRef
} from '@angular/core';

import {
  NonNullableFormBuilder,
  ReactiveFormsModule,
  Validators
} from '@angular/forms';

import {
  Router,
  RouterLink,
  ActivatedRoute
} from '@angular/router';

import {
  takeUntilDestroyed
} from '@angular/core/rxjs-interop';

import { finalize } from 'rxjs';

import {
  LucideAngularModule,
  Mail,
  LockKeyhole,
  ArrowRight
} from 'lucide-angular';

import {
  ButtonComponent,
  InputComponent
} from '../../../shared/components';

import {
  AuthService,
  NotificationService
} from '../../../core/services';

import { Login } from '../../../core/models';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [
    ReactiveFormsModule,
    RouterLink,
    LucideAngularModule,
    ButtonComponent,
    InputComponent
  ],
  templateUrl: './login.component.html',
  styleUrl: './login.component.scss'
})
export class LoginComponent {

  private readonly fb = inject(NonNullableFormBuilder);
  private readonly authService = inject(AuthService);
  private readonly notification = inject(NotificationService);

  private readonly router = inject(Router);
  private readonly route = inject(ActivatedRoute);
  private readonly destroyRef = inject(DestroyRef);

  readonly isLoading = signal(false);

  readonly mailIcon = Mail;
  readonly lockIcon = LockKeyhole;
  readonly arrowIcon = ArrowRight;

  readonly loginForm = this.fb.group({

    email: [
      '',
      [
        Validators.required,
        Validators.email
      ]
    ],

    password: [
      '',
      Validators.required
    ],

    rememberMe: [false]

  });

  get emailError(): string {

    const control = this.loginForm.controls.email;

    if (!control.touched) {
      return '';
    }

    if (control.hasError('required')) {
      return 'Email is required.';
    }

    if (control.hasError('email')) {
      return 'Please enter a valid email address.';
    }

    return '';
  }

  get passwordError(): string {

    const control = this.loginForm.controls.password;

    if (!control.touched) {
      return '';
    }

    if (control.hasError('required')) {
      return 'Password is required.';
    }

    return '';
  }

  onSubmit(): void {

    if (this.isLoading()) {
      return;
    }

    if (this.loginForm.invalid) {
      this.loginForm.markAllAsTouched();
      return;
    }

    this.isLoading.set(true);

    const request: Login = this.loginForm.getRawValue();

    request.email = request.email.trim();

    this.authService
      .login(request)
      .pipe(
        takeUntilDestroyed(this.destroyRef),
        finalize(() => this.isLoading.set(false))
      )
      .subscribe({

        next: response => {

          this.notification.success(
            `Welcome back, ${response.user.fullName}!`
          );

          void this.router.navigateByUrl(
            this.getReturnUrl()
          );
        },

        error: () => {
          // Errors handled by ErrorInterceptor.
        }

      });
  }

  private getReturnUrl(): string {

    const returnUrl =
      this.route.snapshot.queryParamMap.get('returnUrl');

    if (
      returnUrl === '/kanban' ||
      returnUrl?.startsWith('/kanban/') ||
      returnUrl?.startsWith('/kanban?')
    ) {
      return returnUrl;
    }

    return '/kanban';
  }

}
