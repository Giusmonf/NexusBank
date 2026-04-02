import { AbstractControl, ValidationErrors, ValidatorFn } from '@angular/forms';

export function ibanValidator(): ValidatorFn {
  return (control: AbstractControl): ValidationErrors | null => {
    const value = control.value?.replace(/\s/g, '');
    if (!value) return null;

    // Basic IBAN structure: 2 letter country code + 2 check digits + up to 30 alphanumeric
    const ibanRegex = /^[A-Z]{2}\d{2}[A-Z0-9]{11,30}$/;

    if (value.length < 15 || value.length > 34) {
      return { iban: { message: 'IBAN must be between 15 and 34 characters' } };
    }

    if (!ibanRegex.test(value.toUpperCase())) {
      return { iban: { message: 'Invalid IBAN format' } };
    }

    return null;
  };
}

export function amountRangeValidator(min: number, max: number): ValidatorFn {
  return (control: AbstractControl): ValidationErrors | null => {
    const value = control.value;
    if (value == null || value === '') return null;

    if (value < min) {
      return { amountRange: { message: `Minimum amount is ${min.toFixed(2)} EUR` } };
    }
    if (value > max) {
      return { amountRange: { message: `Maximum amount is ${max.toFixed(2)} EUR` } };
    }

    return null;
  };
}
