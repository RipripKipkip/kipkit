
import { Component, signal } from '@angular/core';
import {
  ComponentFixture,
  TestBed
} from '@angular/core/testing';

import {
  FormControl,
  FormGroup,
  FormsModule,
  ReactiveFormsModule
} from '@angular/forms';

import { Input } from './input';

@Component({
  imports: [Input, ReactiveFormsModule],
  template: `
    <kip-input
      label="Adresse e-mail"
      [formControl]="email"
      [required]="true"
      hint="Saisissez une adresse valide."
      [error]="error()"
    />
  `
})
class TestHost {
  email = new FormControl('', {
    nonNullable: true
  });

  error = signal('');
}

describe('Input', () => {
  let fixture: ComponentFixture<TestHost>;
  let host: TestHost;
  let input: HTMLInputElement;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [TestHost]
    }).compileComponents();

    fixture = TestBed.createComponent(TestHost);
    host = fixture.componentInstance;

    fixture.detectChanges();

    input = fixture.nativeElement.querySelector('input');
  });

  it('receives a value from Angular Forms', () => {
    host.email.setValue('bonjour@kipkit.fr');

    fixture.detectChanges();

    expect(input.value).toBe('bonjour@kipkit.fr');
  });

  it('updates the FormControl when typing', () => {
    input.value = 'test@kipkit.fr';

    input.dispatchEvent(
      new Event('input', { bubbles: true })
    );

    fixture.detectChanges();

    expect(host.email.value).toBe('test@kipkit.fr');
  });

  it('marks the control as touched on blur', () => {
    expect(host.email.touched).toBe(false);

    input.dispatchEvent(new Event('blur'));

    expect(host.email.touched).toBe(true);
  });

  it('supports the disabled state', () => {
    host.email.disable();

    fixture.detectChanges();

    expect(input.disabled).toBe(true);

    host.email.enable();

    fixture.detectChanges();

    expect(input.disabled).toBe(false);
  });

  it('associates the label and messages', () => {
    const element = fixture.nativeElement as HTMLElement;
    const label = element.querySelector('label')!;

    expect(label.htmlFor).toBe(input.id);
    expect(input.required).toBe(true);
    expect(input.getAttribute('aria-required')).toBe('true');

    const hint = element.querySelector('.kip-field__hint')!;

    expect(
      input.getAttribute('aria-describedby')
    ).toContain(hint.id);

    host.error.set('Adresse e-mail invalide.');

    fixture.detectChanges();

    const error = element.querySelector('.kip-field__error')!;

    expect(error.textContent).toContain(
      'Adresse e-mail invalide.'
    );

    expect(input.getAttribute('aria-invalid')).toBe('true');

    expect(
      input.getAttribute('aria-describedby')
    ).toContain(error.id);
  });
});

@Component({
  imports: [Input, ReactiveFormsModule],
  template: `
    <form [formGroup]="form">
      <kip-input
        label="Nom"
        formControlName="name"
      />
    </form>
  `
})
class FormGroupTestHost {
  form = new FormGroup({
    name: new FormControl('', {
      nonNullable: true
    })
  });
}

@Component({
  imports: [Input, FormsModule],
  template: `
    <kip-input
      label="Nom"
      [(ngModel)]="name"
    />
  `
})
class NgModelTestHost {
  name = 'Kipkit';
}

describe('Input - Angular Forms integration', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [FormGroupTestHost, NgModelTestHost]
    }).compileComponents();
  });

  it('supports formControlName', () => {
    const fixture = TestBed.createComponent(
      FormGroupTestHost
    );

    fixture.detectChanges();

    const control = fixture.componentInstance
      .form.controls.name;

    const input = fixture.nativeElement
      .querySelector('input') as HTMLInputElement;

    control.setValue('Kipkit');
    fixture.detectChanges();

    expect(input.value).toBe('Kipkit');

    input.value = 'Kipxel';
    input.dispatchEvent(
      new Event('input', { bubbles: true })
    );

    expect(control.value).toBe('Kipxel');
  });

  it('supports ngModel', async () => {
    const fixture = TestBed.createComponent(
      NgModelTestHost
    );

    fixture.detectChanges();
    await fixture.whenStable();
    fixture.detectChanges();

    const input = fixture.nativeElement
      .querySelector('input') as HTMLInputElement;

    expect(input.value).toBe('Kipkit');

    input.value = 'Kipxel';
    input.dispatchEvent(
      new Event('input', { bubbles: true })
    );

    fixture.detectChanges();
    await fixture.whenStable();

    expect(fixture.componentInstance.name)
      .toBe('Kipxel');
  });
});
