import { Pipe, PipeTransform } from '@angular/core';

@Pipe({ name: 'eurCurrency', standalone: true })
export class EurCurrencyPipe implements PipeTransform {
  transform(value: number | null | undefined, showSign = false): string {
    if (value == null) return '';
    const sign = showSign && value > 0 ? '+' : '';
    return `${sign}${value.toLocaleString('it-IT', {
      style: 'currency',
      currency: 'EUR',
      minimumFractionDigits: 2
    })}`;
  }
}
