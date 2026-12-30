import {
  Component,
  input,
  signal,
  computed,
  forwardRef
} from '@angular/core';

import {
  ControlValueAccessor,
  NG_VALUE_ACCESSOR
} from '@angular/forms';

@Component({
  selector: 'app-input',
  standalone: true,
  templateUrl: './input.component.html',
  styleUrl: './input.component.scss',
  providers: [
    {
      provide: NG_VALUE_ACCESSOR,
      useExisting: forwardRef(() => InputComponent),
      multi: true
    }
  ]
})
export class InputComponent implements ControlValueAccessor {

  readonly inputId = input.required<string>();

  readonly label = input('');
  readonly placeholder = input('');
  readonly type = input('text');
  readonly error = input('');
  readonly hint = input('');
  readonly required = input(false);
  readonly autocomplete = input('off');

  readonly value = signal('');
  readonly disabled = signal(false);
  readonly showPassword = signal(false);

  readonly actualType = computed(() =>
    this.type() === 'password' && this.showPassword()
      ? 'text'
      : this.type()
  );

  private onChange: (value: string) => void = () => {};
  private onTouched: () => void = () => {};

  writeValue(value: string | null): void {
    this.value.set(value ?? '');
  }

  registerOnChange(fn: (value: string) => void): void {
    this.onChange = fn;
  }

  registerOnTouched(fn: () => void): void {
    this.onTouched = fn;
  }

  setDisabledState(disabled: boolean): void {
    this.disabled.set(disabled);
  }

  handleInput(event: Event): void {

    const element = event.target as HTMLInputElement;

    this.value.set(element.value);
    this.onChange(element.value);
  }

  handleBlur(): void {
    this.onTouched();
  }

  togglePassword(): void {
    this.showPassword.update(value => !value);
  }
}
