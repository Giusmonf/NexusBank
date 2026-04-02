import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { FinanceService } from '../../services/finance.service';
import { EurCurrencyPipe } from '../../pipes/currency.pipe';
import { Account } from '../../models/finance.models';
import { ibanValidator, amountRangeValidator } from '../../validators/iban.validator';

@Component({
  selector: 'app-transfers',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, EurCurrencyPipe],
  templateUrl: './transfers.component.html',
  styleUrl: './transfers.component.scss'
})
export class TransfersComponent implements OnInit {
  accounts: Account[] = [];
  transferForm!: FormGroup;
  submitting = false;
  success = false;
  lastTransactionId = '';

  constructor(
    private finance: FinanceService,
    private fb: FormBuilder
  ) {}

  ngOnInit(): void {
    this.transferForm = this.fb.group({
      fromAccountId: ['', Validators.required],
      beneficiaryName: ['', [Validators.required, Validators.minLength(2), Validators.maxLength(70)]],
      toIban: ['', [Validators.required, ibanValidator()]],
      amount: [null, [Validators.required, amountRangeValidator(0.01, 50000)]],
      currency: ['EUR', Validators.required],
      description: ['', [Validators.required, Validators.minLength(3), Validators.maxLength(140)]]
    });

    this.finance.getAccounts().subscribe(a => {
      this.accounts = a.filter(acc => acc.type !== 'credit' && acc.status === 'active');
    });
  }

  get selectedAccount(): Account | undefined {
    return this.accounts.find(a => a.id === this.transferForm.get('fromAccountId')?.value);
  }

  getError(field: string): string | null {
    const control = this.transferForm.get(field);
    if (!control?.touched || !control.errors) return null;

    if (control.errors['required']) return 'This field is required';
    if (control.errors['minlength']) return `Minimum ${control.errors['minlength'].requiredLength} characters`;
    if (control.errors['maxlength']) return `Maximum ${control.errors['maxlength'].requiredLength} characters`;
    if (control.errors['iban']) return control.errors['iban'].message;
    if (control.errors['amountRange']) return control.errors['amountRange'].message;
    return null;
  }

  submitTransfer(): void {
    this.transferForm.markAllAsTouched();
    if (this.transferForm.invalid || this.submitting) return;

    this.submitting = true;
    this.success = false;

    this.finance.submitTransfer(this.transferForm.value).subscribe(result => {
      this.submitting = false;
      if (result.success) {
        this.success = true;
        this.lastTransactionId = result.transactionId;
        this.transferForm.reset({ currency: 'EUR' });
        this.finance.getAccounts().subscribe(a => {
          this.accounts = a.filter(acc => acc.type !== 'credit' && acc.status === 'active');
        });
      }
    });
  }
}
