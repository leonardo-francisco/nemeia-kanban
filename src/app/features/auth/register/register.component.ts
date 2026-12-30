import {
  Component,
  inject,
  signal,
  computed,
  DestroyRef
} from '@angular/core';

import {
  NonNullableFormBuilder,
  ReactiveFormsModule,
  Validators
} from '@angular/forms';

import {
  Router,
  RouterLink
} from '@angular/router';

import {
  takeUntilDestroyed,
  toSignal
} from '@angular/core/rxjs-interop';

import { finalize } from 'rxjs';

import {
  LucideAngularModule,
  UserRound,
  Mail,
  LockKeyhole,
  ArrowRight,
  Check,
  X
} from 'lucide-angular';

import {
  ButtonComponent,
  InputComponent
} from '../../../shared/components';

import {
  AuthService,
  NotificationService
} from '../../../core/services';

import { Register } from '../../../core/models';

import {
  passwordMatchValidator
} from '../../../core/validators/password-match.validator';

@Component({
  selector: 'app-register',
  standalone: true,
  imports: [
    ReactiveFormsModule,
    RouterLink,
    LucideAngularModule,
    ButtonComponent,
    InputComponent
  ],
  templateUrl: './register.component.html',
  styleUrl: './register.component.scss'
})
export class RegisterComponent {

  private readonly fb = inject(NonNullableFormBuilder);
  private readonly authService = inject(AuthService);
  private readonly notification = inject(NotificationService);
  private readonly router = inject(Router);
  private readonly destroyRef = inject(DestroyRef);

  readonly isLoading = signal(false);

  readonly userIcon = UserRound;
  readonly mailIcon = Mail;
  readonly lockIcon = LockKeyhole;
  readonly arrowIcon = ArrowRight;
  readonly checkIcon = Check;
  readonly xIcon = X;

  readonly registerForm = this.fb.group({

    fullName: [
      '',
      [
        Validators.required,
        Validators.minLength(3),
        Validators.maxLength(100),
        Validators.pattern(/\S/)
      ]
    ],

    email: [
      '',
      [
        Validators.required,
        Validators.email,
        Validators.maxLength(254)
      ]
    ],

    password: [
      '',
      [
        Validators.required,
        Validators.minLength(8),
        Validators.maxLength(128),
        Validators.pattern(
          /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[^a-zA-Z0-9\s]).+$/
        )
      ]
    ],

    confirmPassword: [
      '',
      Validators.required
    ]

  }, {
    validators: passwordMatchValidator()
  });

  readonly passwordValue = toSignal(
    this.registerForm.controls.password.valueChanges,
    { initialValue: '' }
  );

  readonly passwordRequirements = computed(() => {

    const password = this.passwordValue();

    return [

      {
        label: 'At least 8 characters',
        valid: password.length >= 8
      },

      {
        label: 'One uppercase letter',
        valid: /[A-Z]/.test(password)
      },

      {
        label: 'One lowercase letter',
        valid: /[a-z]/.test(password)
      },

      {
        label: 'One number',
        valid: /\d/.test(password)
      },

      {
        label: 'One special character',
        valid: /[^a-zA-Z0-9\s]/.test(password)
      }

    ];
  });

  readonly passwordStrength = computed(() =>
    this.passwordRequirements()
      .filter(requirement => requirement.valid)
      .length
  );

  readonly passwordStrengthLabel = computed(() => {

    if (!this.passwordValue()) {
      return '';
    }

    const strength = this.passwordStrength();

    if (strength <= 2) {
      return 'Weak';
    }

    if (strength <= 4) {
      return 'Medium';
    }

    return 'Strong';
  });

  readonly passwordStrengthColor = computed(() => {

    const strength = this.passwordStrength();

    if (strength <= 2) {
      return 'var(--error)';
    }

    if (strength <= 4) {
      return 'var(--warning)';
    }

    return 'var(--success)';
  });

  get fullNameError(): string {

    const control = this.registerForm.controls.fullName;

    if (!control.touched) {
      return '';
    }

    if (
      control.hasError('required') ||
      control.hasError('pattern')
    ) {
      return 'Full name is required.';
    }

    if (control.hasError('minlength')) {
      return 'Name must have at least 3 characters.';
    }

    if (control.hasError('maxlength')) {
      return 'Name must have at most 100 characters.';
    }

    return '';
  }

  get emailError(): string {

    const control = this.registerForm.controls.email;

    if (!control.touched) {
      return '';
    }

    if (control.hasError('required')) {
      return 'Email is required.';
    }

    if (control.hasError('email')) {
      return 'Please enter a valid email address.';
    }

    if (control.hasError('maxlength')) {
      return 'Email address is too long.';
    }

    return '';
  }

  get passwordError(): string {

    const control = this.registerForm.controls.password;

    if (!control.touched) {
      return '';
    }

    if (control.hasError('required')) {
      return 'Password is required.';
    }

    if (control.hasError('minlength')) {
      return 'Password must have at least 8 characters.';
    }

    if (control.hasError('maxlength')) {
      return 'Password must have at most 128 characters.';
    }

    if (control.hasError('pattern')) {
      return 'Password does not meet the requirements.';
    }

    return '';
  }

  get confirmPasswordError(): string {

    const control =
      this.registerForm.controls.confirmPassword;

    if (!control.touched) {
      return '';
    }

    if (control.hasError('required')) {
      return 'Please confirm your password.';
    }

    if (
      this.registerForm.hasError('passwordMismatch')
    ) {
      return 'Passwords do not match.';
    }

    return '';
  }

  onSubmit(): void {

    if (this.isLoading()) {
      return;
    }

    const nameControl = this.registerForm.controls.fullName;

    nameControl.setValue(nameControl.value.trim());

    if (this.registerForm.invalid) {
      this.registerForm.markAllAsTouched();
      return;
    }

    this.isLoading.set(true);

    const request: Register =
      this.registerForm.getRawValue();

    request.email = request.email.trim();

    this.authService
      .register(request)
      .pipe(
        takeUntilDestroyed(this.destroyRef),
        finalize(() => this.isLoading.set(false))
      )
      .subscribe({

        next: response => {

          this.notification.success(
            `Welcome to Nemeia.Kanban, ${response.user.fullName}!`
          );

          void this.router.navigate(['/kanban']);
        },

        error: () => {
          // Errors handled by ErrorInterceptor.
        }

      });
  }

}
