
import {
  ChangeDetectionStrategy,
  Component,
  computed,
  forwardRef,
  input,
  model,
  signal
} from '@angular/core';

import {
  ControlValueAccessor,
  NG_VALUE_ACCESSOR
} from '@angular/forms';

let nextInputId = 0;

export type InputType =
  | 'text'
  | 'email'
  | 'password'
  | 'search'
  | 'tel'
  | 'url';

@Component({
  selector: 'kip-input',
  templateUrl: './input.html',
  styleUrl: './input.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
  providers: [
    {
      provide: NG_VALUE_ACCESSOR,
      useExisting: forwardRef(() => Input),
      multi: true
    }
  ]
})
export class Input implements ControlValueAccessor {
  readonly label = input('Champ');
  readonly placeholder = input('');
  readonly type = input<InputType>('text');

  readonly value = model('');

  readonly disabled = input(false);
  readonly required = input(false);

  readonly hint = input('');
  readonly error = input('');
  readonly id = input('');

  private readonly formDisabled = signal(false);

  readonly isDisabled = computed(
    () => this.disabled() || this.formDisabled()
  );

  private readonly generatedId = `kip-input-${++nextInputId}`;

  readonly controlId = computed(
    () => this.id() || this.generatedId
  );

  readonly describedBy = computed(() => {
    const ids: string[] = [];

    if (this.hint()) {
      ids.push(`${this.controlId()}-hint`);
    }

    if (this.error()) {
      ids.push(`${this.controlId()}-error`);
    }

    return ids.length ? ids.join(' ') : null;
  });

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
    this.formDisabled.set(disabled);
  }

  onInput(event: Event): void {
    const element = event.target as HTMLInputElement;
    const newValue = element.value;

    this.value.set(newValue);
    this.onChange(newValue);
  }

  onBlur(): void {
    this.onTouched();
  }
}
