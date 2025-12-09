---
theme: default
background: '#1a1a1a'
class: text-white
transition: slide-left
mdc: true
title: Angular Forms & Validations
info: |
  ## Angular Forms & Validations Workshop
  
  Building Robust Forms with Angular 18+
  
  Compatible with Angular 20+
fonts:
  sans: 'Fira Code'
  serif: 'Fira Code'
  mono: 'Fira Code'
highlighter: shiki
lineNumbers: true
drawings:
  persist: false
---

<style>
@import url('https://fonts.googleapis.com/css2?family=Fira+Code:wght@300;400;500;600;700&display=swap');

* {
  font-family: 'Fira Code', monospace !important;
}

h1, h2, h3, h4, h5, h6 {
  font-family: 'Fira Code', monospace !important;
}

p, li, span, div {
  font-family: 'Fira Code', monospace !important;
}

code, pre {
  font-family: 'Fira Code', monospace !important;
}
</style>

# Angular Forms & Validations

## Building Robust Forms with Angular 18+

**Compatible with Angular 20+**

---
layout: default
---

# What You'll Learn

<div class="grid grid-cols-2 gap-8">

<div>

## Topics Covered

- Template-Driven Forms
- Reactive Forms
- Built-in Validators
- Custom Validators
- Form State Management
- Error Handling & Display
- Form Arrays & Groups
- Best Practices

</div>

<div>

## Prerequisites

- Basic Angular knowledge
- TypeScript fundamentals
- Understanding of components
- Familiarity with RxJS (helpful)

</div>

</div>

---
layout: center
class: text-center
---

# Template-Driven Forms
# one way communication vs 2 way communication?

The simplest way to create forms in Angular

---
layout: default
---

# Template-Driven Forms

Angular's template-driven approach uses directives in the template to create and manage forms.

<div class="grid grid-cols-2 gap-8 mt-4">

<div>

## Key Features

- Simple and intuitive
- Less code in component
- Two-way data binding
- Automatic form object creation

</div>

<div>

## Use Cases

- Simple forms
- Quick prototypes
- Forms with basic validation
- When you prefer template-based logic

</div>

</div>

---
layout: default
---

# Template-Driven Forms: Basic Setup

```typescript {*}{maxHeight: '400px'}
// app.component.ts
import { Component } from '@angular/core';
import { FormsModule, NgForm } from '@angular/forms';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [FormsModule, CommonModule],
  template: `
    <form #myForm="ngForm" (ngSubmit)="onSubmit(myForm)">
      <input 
        name="username" 
        ngModel 
        required 
        minlength="3"
        #username="ngModel"
      />
      <div *ngIf="username.invalid && username.touched">
        <p *ngIf="username.errors?.['required']">Username is required</p>
        <p *ngIf="username.errors?.['minlength']">Min 3 characters</p>
      </div>
      <button type="submit" [disabled]="myForm.invalid">Submit</button>
    </form>
  `
})
export class AppComponent {
  onSubmit(form: NgForm) {
    console.log(form.value);
  }
}
```

**Note:** Uses standalone components (Angular 14+) - compatible with Angular 18+ and Angular 20+

---
layout: default
---

# Template-Driven Forms: Component

```typescript {*}{maxHeight: '400px'}
// app.component.ts
import { Component } from '@angular/core';
import { FormsModule, NgForm } from '@angular/forms';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [FormsModule, CommonModule],
  template: `...`, // See next slide
  styles: [`...`]  // See next slide
})
export class AppComponent {
  submitted = false;
  formData: any = {};

  onSubmit(form: NgForm) {
    if (form.valid) {
      this.formData = form.value;
      this.submitted = true;
      console.log('Form submitted:', form.value);
    }
  }
}
```

---
layout: default
---

# Template-Driven Forms: Template

```html {*}{maxHeight: '400px'}
<div class="container">
  <h1>Template-Driven Form</h1>
  
  <form #myForm="ngForm" (ngSubmit)="onSubmit(myForm)">
    <div class="form-group">
      <label>Username</label>
      <input 
        name="username" 
        ngModel 
        required 
        minlength="3"
        #username="ngModel"
        [class.error]="username.invalid && username.touched"
      />
      
      <div *ngIf="username.invalid && username.touched" class="error">
        <p *ngIf="username.errors?.['required']">Username is required</p>
        <p *ngIf="username.errors?.['minlength']">Min 3 characters</p>
      </div>
    </div>
    
    <div class="form-group">
      <label>Email</label>
      <input 
        name="email"
        type="email"
        ngModel
        required
        email
        #email="ngModel"
        [class.error]="email.invalid && email.touched"
      />
      
      <div *ngIf="email.invalid && email.touched" class="error">
        <p *ngIf="email.errors?.['required']">Email is required</p>
        <p *ngIf="email.errors?.['email']">Invalid email format</p>
      </div>
    </div>
    
    <button type="submit" [disabled]="myForm.invalid">
      Submit
    </button>
  </form>
  
  <div *ngIf="submitted">
    <h3>Form Submitted!</h3>
    <pre>{{ formData | json }}</pre>
  </div>
</div>
```

---
layout: default
---

# Template-Driven Forms: Styles

```css {*}{maxHeight: '400px'}
.container { 
  max-width: 600px; 
  margin: 0 auto; 
  padding: 20px; 
}

.form-group { 
  margin-bottom: 20px; 
}

label { 
  display: block; 
  margin-bottom: 5px; 
  font-weight: 500; 
}

input { 
  width: 100%; 
  padding: 10px; 
  border: 2px solid #ddd; 
  border-radius: 4px; 
}

input.error { 
  border-color: #f44336; 
}

.error { 
  color: #f44336; 
  font-size: 14px; 
  margin-top: 5px; 
}

button { 
  background: #1976d2; 
  color: white; 
  padding: 12px 24px; 
  border: none; 
  border-radius: 4px; 
  cursor: pointer; 
}

button:disabled { 
  background: #ccc; 
  cursor: not-allowed; 
}
```

---
layout: center
class: text-center
---

# Reactive Forms

More control and power for complex forms

---
layout: default
---

# Reactive Forms

Reactive forms provide a model-driven approach with explicit form control management.

<div class="grid grid-cols-2 gap-8 mt-4">

<div>

## Advantages

- Type-safe
- Testable
- Dynamic form creation
- Better for complex forms
- Immutable data flow

</div>

<div>

## Key Classes

- `FormControl` - single input
- `FormGroup` - group of controls
- `FormArray` - array of controls
- `FormBuilder` - helper service

</div>

</div>

---
layout: default
---

# Reactive Forms: Basic Setup

```typescript {*}{maxHeight: '400px'}
// app.component.ts
import { Component, inject } from '@angular/core';
import { ReactiveFormsModule, FormBuilder, Validators } from '@angular/forms';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [ReactiveFormsModule],
  template: `
    <form [formGroup]="loginForm" (ngSubmit)="onSubmit()">
      <input 
        formControlName="email"
        type="email"
        [class.error]="emailControl.invalid && emailControl.touched"
      />
      
      <div *ngIf="emailControl.invalid && emailControl.touched">
        <p *ngIf="emailControl.hasError('required')">Email is required</p>
        <p *ngIf="emailControl.hasError('email')">Invalid email format</p>
      </div>
      
      <input 
        formControlName="password"
        type="password"
        [class.error]="passwordControl.invalid && passwordControl.touched"
      />
      
      <button type="submit" [disabled]="loginForm.invalid">
        Login
      </button>
    </form>
  `
})
```

---
layout: default
---

# Reactive Forms: Component Logic

```typescript {*}{maxHeight: '400px'}
export class AppComponent {
  private fb = inject(FormBuilder);
  
  loginForm = this.fb.group({
    email: ['', [Validators.required, Validators.email]],
    password: ['', [Validators.required, Validators.minLength(8)]]
  });
  
  get emailControl() {
    return this.loginForm.get('email')!;
  }
  
  get passwordControl() {
    return this.loginForm.get('password')!;
  }
  
  onSubmit() {
    if (this.loginForm.valid) {
      console.log('Form submitted:', this.loginForm.value);
    } else {
      this.loginForm.markAllAsTouched();
    }
  }
}
```

**Note:** Using inject() is the modern Angular 14+ way - compatible with Angular 18+ and Angular 20+

---
layout: center
class: text-center
---

# Built-in Validators

Angular's powerful validation system

---
layout: default
---

# Built-in Validators

Angular provides a comprehensive set of validators out of the box.

<div class="grid grid-cols-2 gap-8 mt-4">

<div>

## Common Validators

- `Validators.required`
- `Validators.email`
- `Validators.minLength(n)`
- `Validators.maxLength(n)`
- `Validators.min(n)`
- `Validators.max(n)`
- `Validators.pattern(regex)`

</div>

<div>

## Usage

```typescript {*}{maxHeight: '400px'}
this.form = this.fb.group({
  name: ['', Validators.required],
  email: ['', [
    Validators.required,
    Validators.email
  ]],
  age: [0, [
    Validators.required,
    Validators.min(18),
    Validators.max(100)
  ]]
});
```

</div>

</div>

---
layout: default
---

# Validator Examples

```typescript {*}{maxHeight: '400px'}
// Pattern validation
phone: ['', [
  Validators.required,
  Validators.pattern(/^[0-9]{10}$/)
]]

// Multiple validators
password: ['', [
  Validators.required,
  Validators.minLength(8),
  Validators.pattern(/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)/)
]]

// Conditional validation
email: ['', [
  Validators.required,
  Validators.email,
  this.customEmailValidator.bind(this)
]]
```

---
layout: default
---

# Error Checking

```typescript {*}{maxHeight: '400px'}
// Check if control has error
if (control.hasError('required')) { }

// Get error object
const errors = control.errors;
// { required: true } or { minlength: { requiredLength: 8, actualLength: 5 } }
```

---
layout: center
---

# Custom Validators

Build your own validation logic

---
layout: default
---

# Custom Validators

Create reusable validators for your specific business logic.

<div class="grid grid-cols-2 gap-8 mt-4">

<div>

## Validator Function

```typescript {*}{maxHeight: '400px'}
function myValidator(
  control: AbstractControl
): ValidationErrors | null {
  return condition ? null : { errorKey: true };
}
```

</div>

<div>

## Async Validator

```typescript {*}{maxHeight: '400px'}
function asyncValidator(
  control: AbstractControl
): Observable<ValidationErrors | null> {
  return this.service.check(control.value)
    .pipe(map(isValid => 
      isValid ? null : { exists: true }
    ));
}
```

</div>

</div>

---
layout: default
---

# Custom Validator: Example

```typescript {*}{maxHeight: '400px'}
// validators.ts
import { AbstractControl, ValidationErrors, ValidatorFn } from '@angular/forms';

export function passwordStrengthValidator(): ValidatorFn {
  return (control: AbstractControl): ValidationErrors | null => {
    if (!control.value) {
      return null; // Don't validate empty values
    }
    
    const value = control.value;
    const hasUpperCase = /[A-Z]/.test(value);
    const hasLowerCase = /[a-z]/.test(value);
    const hasNumeric = /[0-9]/.test(value);
    const hasSpecialChar = /[!@#$%^&*]/.test(value);
    
    const passwordValid = 
      hasUpperCase && 
      hasLowerCase && 
      hasNumeric && 
      hasSpecialChar;
    
    return passwordValid 
      ? null 
      : { passwordStrength: {
          message: 'Password must contain uppercase, lowercase, number, and special character'
        }};
  };
}

// Usage
password: ['', [
  Validators.required,
  passwordStrengthValidator()
]]
```

---
layout: default
---

# Async Validator: Example

```typescript {*}{maxHeight: '400px'}
// validators.ts
import { Injectable, inject } from '@angular/core';
import { AbstractControl, AsyncValidatorFn } from '@angular/forms';
import { UserService } from './user.service';
import { map, catchError } from 'rxjs/operators';
import { of } from 'rxjs';

@Injectable({ providedIn: 'root' })
export class CustomValidators {
  private userService = inject(UserService);
  
  uniqueEmailValidator(): AsyncValidatorFn {
    return (control: AbstractControl) => {
      if (!control.value) {
        return of(null);
      }
      
      return this.userService.checkEmailExists(control.value).pipe(
        map(exists => exists ? { emailExists: true } : null),
        catchError(() => of(null))
      );
    };
  }
}

// Usage in component
email: ['', 
  [Validators.required, Validators.email],
  [this.validators.uniqueEmailValidator()]
]
```

---
layout: center
---

# Form Arrays & Dynamic Forms

Handle dynamic form fields

---
layout: default
---

# Form Arrays

Use `FormArray` to manage dynamic lists of form controls.

<div class="grid grid-cols-2 gap-8 mt-4">

<div>

## Use Cases

- Dynamic list of inputs
- Adding/removing fields
- Nested form structures
- Repeating form sections

</div>

<div>

## Key Methods

- `push()` - Add control
- `removeAt()` - Remove control
- `at()` - Get control at index
- `length` - Get array length

</div>

</div>

---
layout: default
---

# Form Array: Component

```typescript {*}{maxHeight: '400px'}
// app.component.ts
import { Component, inject } from '@angular/core';
import { ReactiveFormsModule, FormBuilder, FormArray, Validators } from '@angular/forms';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [ReactiveFormsModule, CommonModule],
  template: `...`, // See next slide
})
export class AppComponent {
  private fb = inject(FormBuilder);
  
  form = this.fb.group({
    name: ['', Validators.required],
    hobbies: this.fb.array([
      this.fb.control('', Validators.required)
    ])
  });
  
  get hobbies() {
    return this.form.get('hobbies') as FormArray;
  }
  
  addHobby() {
    this.hobbies.push(this.fb.control('', Validators.required));
  }
  
  removeHobby(index: number) {
    this.hobbies.removeAt(index);
  }
  
  onSubmit() {
    if (this.form.valid) {
      console.log('Form submitted:', this.form.value);
    }
  }
}
```

---
layout: default
---

# Form Array: Template

```html {*}{maxHeight: '400px'}
<form [formGroup]="form" (ngSubmit)="onSubmit()">
  <input formControlName="name" placeholder="Name" />
  
  <div formArrayName="hobbies">
    <h3>Hobbies</h3>
    
    <div *ngFor="let hobby of hobbies.controls; let i = index">
      <input 
        [formControlName]="i" 
        [placeholder]="'Hobby ' + (i + 1)" 
      />
      <button 
        type="button" 
        (click)="removeHobby(i)"
        [disabled]="hobbies.length === 1"
      >
        Remove
      </button>
    </div>
    
    <button type="button" (click)="addHobby()">
      Add Hobby
    </button>
  </div>
  
  <button type="submit" [disabled]="form.invalid">Submit</button>
</form>
```

---
layout: center
---

# Form State Management

Understanding form states and lifecycle

---
layout: default
---

# Form States

Angular forms have several important states you can track.

<div class="grid grid-cols-2 gap-8 mt-4">

<div>

## Control States

- `pristine` - Not modified
- `dirty` - Modified
- `touched` - Focused then blurred
- `untouched` - Never focused
- `valid` - Passes validation
- `invalid` - Fails validation
- `pending` - Async validation running

</div>

<div>

## Form States

- `status` - 'VALID' | 'INVALID' | 'PENDING' | 'DISABLED'
- `value` - Current form value
- `valueChanges` - Observable of value changes
- `statusChanges` - Observable of status changes

</div>

</div>

---
layout: default
---

# State Management: Example

```typescript {*}{maxHeight: '400px'}
export class FormStateComponent {
  form = this.fb.group({
    email: ['', [Validators.required, Validators.email]],
    password: ['', Validators.required]
  });
  
  ngOnInit() {
    // Watch value changes
    this.form.valueChanges.subscribe(value => {
      console.log('Form value:', value);
    });
    
    // Watch status changes
    this.form.statusChanges.subscribe(status => {
      console.log('Form status:', status);
    });
    
    // Watch specific control
    this.form.get('email')?.valueChanges.subscribe(email => {
      console.log('Email changed:', email);
    });
  }
  
  // Check states
  isFormDirty() {
    return this.form.dirty;
  }
  
  canDeactivate(): boolean {
    return !this.form.dirty || confirm('You have unsaved changes');
  }
}
```

---
layout: center
---

# Error Handling & Display

Best practices for showing validation errors

---
layout: default
---

# Error Display: Best Practices

<div class="grid grid-cols-2 gap-8 mt-4">

<div>

## When to Show Errors

- After user touches field
- After form submission attempt
- On blur (better UX)
- Don't show on initial load

</div>

<div>

## Error Display Patterns

- Show errors below input
- Use clear, actionable messages
- Highlight invalid fields
- Group related errors
- Show summary at top (optional)

</div>

</div>

---
layout: default
---

# Error Display: Helper Methods

```typescript {*}{maxHeight: '400px'}
// Helper methods in your component
shouldShowError(control: AbstractControl): boolean {
  return control.invalid && (control.dirty || control.touched);
}

getErrorMessage(control: AbstractControl): string {
  if (control.hasError('required')) {
    return 'This field is required';
  }
  if (control.hasError('email')) {
    return 'Invalid email format';
  }
  if (control.hasError('minlength')) {
    const requiredLength = control.errors?.['minlength'].requiredLength;
    return `Minimum length is ${requiredLength} characters`;
  }
  return 'Invalid value';
}
```

---
layout: default
---

# Error Display: Template Usage

```html {*}{maxHeight: '400px'}
<form [formGroup]="form" (ngSubmit)="onSubmit()">
  <div class="form-group">
    <label>Email</label>
    <input 
      formControlName="email"
      type="email"
      [class.error]="shouldShowError(emailControl)"
    />
    <div *ngIf="shouldShowError(emailControl)" class="error-message">
      {{ getErrorMessage(emailControl) }}
    </div>
  </div>
  
  <div class="form-group">
    <label>Password</label>
    <input 
      formControlName="password"
      type="password"
      [class.error]="shouldShowError(passwordControl)"
    />
    <div *ngIf="shouldShowError(passwordControl)" class="error-message">
      {{ getErrorMessage(passwordControl) }}
    </div>
  </div>
  
  <button type="submit" [disabled]="form.invalid">Submit</button>
</form>
```

---
layout: center
---

# Best Practices & Tips

Pro tips for building great forms

---
layout: default
---

# Best Practices

<div class="grid grid-cols-2 gap-8 mt-4">

<div>

## Form Design

- Use appropriate input types
- Provide clear labels
- Show validation errors clearly
- Disable submit when invalid
- Provide helpful error messages
- Use autocomplete attributes

</div>

<div>

## Code Organization

- Extract validators to separate files
- Create reusable form components
- Use FormBuilder service
- Type your form values
- Handle async operations properly
- Clean up subscriptions

</div>

</div>

---
layout: default
---

# Typed Forms (Angular 14+)

Use typed forms for better type safety!

```typescript {*}{maxHeight: '400px'}
interface LoginForm {
  email: string;
  password: string;
  rememberMe: boolean;
}

export class TypedFormComponent {
  private fb = inject(FormBuilder);
  
  // Typed form group
  loginForm = this.fb.group<LoginForm>({
    email: this.fb.control('', {
      validators: [Validators.required, Validators.email],
      nonNullable: true
    }),
    password: this.fb.control('', {
      validators: [Validators.required],
      nonNullable: true
    }),
    rememberMe: this.fb.control(false, { nonNullable: true })
  });
  
  onSubmit() {
    // Type-safe access
    const value: LoginForm = this.loginForm.value;
    // Or use getRawValue() for nonNullable controls
    const rawValue = this.loginForm.getRawValue();
  }
}
```

---
layout: default
---

# Performance Tips

<div class="grid grid-cols-2 gap-8 mt-4">

<div>

## Optimization

- Use `OnPush` change detection
- Unsubscribe from observables
- Debounce async validators
- Use `markForCheck()` when needed
- Avoid complex validators in template

</div>

<div>

## Example: Debounced Validator

```typescript {*}{maxHeight: '400px'}
// In validator service
uniqueEmailValidator(): AsyncValidatorFn {
  return (control: AbstractControl) => {
    return of(control.value).pipe(
      debounceTime(500),
      distinctUntilChanged(),
      switchMap(value => 
        this.service.checkEmail(value)
      )
    );
  };
}
```

</div>

</div>

---
layout: default
---

# Common Patterns

<div class="grid grid-cols-2 gap-8 mt-4">

<div>

## Conditional Validation

```typescript {*}{maxHeight: '400px'}
this.form = this.fb.group({
  email: ['', Validators.required],
  phone: [''],
  contactMethod: ['email']
});

this.form.get('contactMethod')?.valueChanges
  .subscribe(method => {
    const phoneControl = this.form.get('phone');
    if (method === 'phone') {
      phoneControl?.setValidators([Validators.required]);
    } else {
      phoneControl?.clearValidators();
    }
    phoneControl?.updateValueAndValidity();
  });
```

</div>

<div>

## Form Reset

```typescript {*}{maxHeight: '400px'}
// Reset to initial values
this.form.reset();

// Reset with new values
this.form.reset({
  email: '',
  password: ''
});

// Reset specific control
this.form.get('email')?.reset();

// Reset and mark as pristine
this.form.reset();
this.form.markAsPristine();
this.form.markAsUntouched();
```

</div>

</div>

---
layout: center
---

# Hands-On Exercise

Let's build a complete form together!

---
layout: default
---

# Exercise: User Registration Form

Build a registration form with:

<div class="grid grid-cols-2 gap-8 mt-4">

<div>

## Requirements

- Full name (required, min 2 words)
- Email (required, valid email, unique)
- Password (required, min 8 chars, strength)
- Confirm password (must match)
- Age (required, 18+)
- Terms acceptance (required)
- Dynamic phone numbers (FormArray)
- Proper error display

</div>

<div>

## Features

- Show/hide password toggle
- Real-time validation
- Submit button disabled when invalid
- Success message on submit
- Form reset after submission
- Responsive design

</div>

</div>

**Let's code it together!**

---
layout: default
---

# Exercise: Solution Overview

## Component

```typescript {*}{maxHeight: '400px'}
// app.component.ts
import { Component, inject } from '@angular/core';
import { ReactiveFormsModule, FormBuilder, FormArray, Validators, AbstractControl } from '@angular/forms';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [ReactiveFormsModule, CommonModule],
  template: `...`, // See template slide
})
export class RegistrationComponent {
  private fb = inject(FormBuilder);
  
  registrationForm = this.fb.group({
    fullName: ['', [Validators.required, this.fullNameValidator]],
    email: ['', [Validators.required, Validators.email]],
    password: ['', [Validators.required, Validators.minLength(8), this.passwordStrengthValidator]],
    confirmPassword: ['', Validators.required],
    age: ['', [Validators.required, Validators.min(18)]],
    terms: [false, Validators.requiredTrue],
    phones: this.fb.array([this.fb.control('', Validators.required)])
  }, { validators: this.passwordMatchValidator });
  
  get phones() {
    return this.registrationForm.get('phones') as FormArray;
  }
  
  addPhone() {
    this.phones.push(this.fb.control('', Validators.required));
  }
  
  removePhone(index: number) {
    this.phones.removeAt(index);
  }
  
  fullNameValidator(control: AbstractControl) {
    const value = control.value;
    if (!value) return null;
    const words = value.trim().split(/\s+/);
    return words.length >= 2 ? null : { fullName: true };
  }
  
  passwordStrengthValidator(control: AbstractControl) {
    const value = control.value;
    if (!value) return null;
    const hasUpper = /[A-Z]/.test(value);
    const hasLower = /[a-z]/.test(value);
    const hasNumber = /[0-9]/.test(value);
    const hasSpecial = /[!@#$%^&*]/.test(value);
    return (hasUpper && hasLower && hasNumber && hasSpecial) 
      ? null 
      : { passwordStrength: true };
  }
  
  passwordMatchValidator(control: AbstractControl) {
    const password = control.get('password')?.value;
    const confirmPassword = control.get('confirmPassword')?.value;
    return password === confirmPassword ? null : { passwordMismatch: true };
  }
  
  shouldShowError(control: AbstractControl | null): boolean {
    return control ? control.invalid && (control.dirty || control.touched) : false;
  }
  
  getErrorMessage(control: AbstractControl | null): string {
    if (!control) return '';
    if (control.hasError('required')) return 'This field is required';
    if (control.hasError('email')) return 'Invalid email format';
    if (control.hasError('minlength')) return 'Minimum 8 characters required';
    if (control.hasError('min')) return 'Must be at least 18 years old';
    if (control.hasError('fullName')) return 'Full name must contain at least 2 words';
    if (control.hasError('passwordStrength')) return 'Password must contain uppercase, lowercase, number, and special character';
    if (control.hasError('requiredTrue')) return 'You must accept the terms';
    return 'Invalid value';
  }
  
  onSubmit() {
    if (this.registrationForm.valid) {
      console.log('Form submitted:', this.registrationForm.value);
      this.registrationForm.reset();
    } else {
      this.registrationForm.markAllAsTouched();
    }
  }
}
```

---
layout: default
---

# Exercise: Solution Template

```html {*}{maxHeight: '400px'}
<form [formGroup]="registrationForm" (ngSubmit)="onSubmit()">
  <div class="form-group">
    <label>Full Name</label>
    <input formControlName="fullName" [class.error]="shouldShowError(registrationForm.get('fullName'))" />
    <div *ngIf="shouldShowError(registrationForm.get('fullName'))" class="error">
      {{ getErrorMessage(registrationForm.get('fullName')) }}
    </div>
  </div>
  
  <div class="form-group">
    <label>Email</label>
    <input type="email" formControlName="email" [class.error]="shouldShowError(registrationForm.get('email'))" />
    <div *ngIf="shouldShowError(registrationForm.get('email'))" class="error">
      {{ getErrorMessage(registrationForm.get('email')) }}
    </div>
  </div>
  
  <div class="form-group">
    <label>Password</label>
    <input type="password" formControlName="password" [class.error]="shouldShowError(registrationForm.get('password'))" />
    <div *ngIf="shouldShowError(registrationForm.get('password'))" class="error">
      {{ getErrorMessage(registrationForm.get('password')) }}
    </div>
  </div>
  
  <div class="form-group">
    <label>Confirm Password</label>
    <input type="password" formControlName="confirmPassword" [class.error]="shouldShowError(registrationForm.get('confirmPassword')) || registrationForm.hasError('passwordMismatch')" />
    <div *ngIf="shouldShowError(registrationForm.get('confirmPassword'))" class="error">
      {{ getErrorMessage(registrationForm.get('confirmPassword')) }}
    </div>
    <div *ngIf="registrationForm.hasError('passwordMismatch') && registrationForm.get('confirmPassword')?.touched" class="error">
      Passwords do not match
    </div>
  </div>
  
  <div class="form-group">
    <label>Age</label>
    <input type="number" formControlName="age" [class.error]="shouldShowError(registrationForm.get('age'))" />
    <div *ngIf="shouldShowError(registrationForm.get('age'))" class="error">
      {{ getErrorMessage(registrationForm.get('age')) }}
    </div>
  </div>
  
  <div formArrayName="phones">
    <h3>Phone Numbers</h3>
    <div *ngFor="let phone of phones.controls; let i = index" class="form-group">
      <input [formControlName]="i" placeholder="Phone {{ i + 1 }}" />
      <button type="button" (click)="removePhone(i)" [disabled]="phones.length === 1">Remove</button>
    </div>
    <button type="button" (click)="addPhone()">Add Phone</button>
  </div>
  
  <div class="form-group">
    <label>
      <input type="checkbox" formControlName="terms" />
      I accept the terms and conditions
    </label>
    <div *ngIf="shouldShowError(registrationForm.get('terms'))" class="error">
      {{ getErrorMessage(registrationForm.get('terms')) }}
    </div>
  </div>
  
  <button type="submit" [disabled]="registrationForm.invalid">Register</button>
</form>
```

---
layout: center
---

# Resources & Next Steps

Continue your learning journey

---
layout: default
---

# Resources

<div class="grid grid-cols-2 gap-8 mt-4">

<div>

## Official Docs

- [Angular Forms Guide](https://angular.io/guide/forms)
- [Reactive Forms](https://angular.io/guide/reactive-forms)
- [Form Validation](https://angular.io/guide/form-validation)
- [FormBuilder API](https://angular.io/api/forms/FormBuilder)

</div>

<div>

## Additional Learning

- Angular University
- ng-conf talks
- "Angular: The Complete Guide" (Udemy)
- Angular.dev examples
- Angular Twitter community

</div>

</div>

---
layout: default
---

# Key Takeaways

<div class="grid grid-cols-2 gap-8 mt-4">

<div>

## Template-Driven

- Simple for basic forms
- Less boilerplate
- Good for prototypes
- Two-way binding

</div>

<div>

## Reactive Forms

- Better for complex forms
- Type-safe
- More testable
- Better control

</div>

</div>

## Choose the right approach for your use case!

---
layout: center
---

# Thank You!

## Questions?

Let's discuss and build amazing forms!

**Happy Coding!**
