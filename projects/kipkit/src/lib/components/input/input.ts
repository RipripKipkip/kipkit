
import {
  ChangeDetectionStrategy,
  Component,
  computed,
  input,
  model
} from '@angular/core';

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
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class Input {
  readonly label = input('Champ');
  readonly placeholder = input('');
  readonly type = input<InputType>('text');

  readonly value = model('');

  readonly disabled = input(false);
  readonly required = input(false);

  readonly hint = input('');
  readonly error = input('');

  readonly id = input('');

  private readonly generatedId = `kip-input-${++nextInputId}`;

  readonly controlId = computed(
    () => this.id() || this.generatedId
  );

  readonly describedBy = computed(() => {
    if (this.error()) {
      return `${this.controlId()}-error`;
    }

    if (this.hint()) {
      return `${this.controlId()}-hint`;
    }

    return null;
  });

  onInput(event: Event): void {
    const element = event.target as HTMLInputElement;
    this.value.set(element.value);
  }
}
