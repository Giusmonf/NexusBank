import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { FinanceService } from '../../services/finance.service';
import { EurCurrencyPipe } from '../../pipes/currency.pipe';
import { Claim, Policy } from '../../models/finance.models';
import { amountRangeValidator } from '../../validators/iban.validator';

@Component({
  selector: 'app-claims',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, EurCurrencyPipe],
  templateUrl: './claims.component.html',
  styleUrl: './claims.component.scss'
})
export class ClaimsComponent implements OnInit {
  claims: Claim[] = [];
  policies: Policy[] = [];
  showNewClaimForm = false;
  claimForm!: FormGroup;

  constructor(
    private finance: FinanceService,
    private fb: FormBuilder
  ) {}

  ngOnInit(): void {
    this.claimForm = this.fb.group({
      policyId: ['', Validators.required],
      amount: [null, [Validators.required, amountRangeValidator(1, 500000)]],
      description: ['', [Validators.required, Validators.minLength(10), Validators.maxLength(500)]]
    });

    this.finance.getClaims().subscribe(c => this.claims = c);
    this.finance.getPolicies().subscribe(p => this.policies = p.filter(po => po.status === 'active'));
  }

  getStatusLabel(status: Claim['status']): string {
    const labels: Record<string, string> = {
      submitted: 'Submitted',
      under_review: 'Under Review',
      approved: 'Approved',
      rejected: 'Rejected',
      paid: 'Paid'
    };
    return labels[status] || status;
  }

  get selectedPolicyType(): Policy['type'] | '' {
    const policyId = this.claimForm.get('policyId')?.value;
    const policy = this.policies.find(p => p.id === policyId);
    return policy?.type ?? '';
  }

  getError(field: string): string | null {
    const control = this.claimForm.get(field);
    if (!control?.touched || !control.errors) return null;

    if (control.errors['required']) return 'This field is required';
    if (control.errors['minlength']) return `Minimum ${control.errors['minlength'].requiredLength} characters`;
    if (control.errors['maxlength']) return `Maximum ${control.errors['maxlength'].requiredLength} characters`;
    if (control.errors['amountRange']) return control.errors['amountRange'].message;
    return null;
  }

  toggleForm(): void {
    this.showNewClaimForm = !this.showNewClaimForm;
    if (this.showNewClaimForm) {
      this.claimForm.reset();
    }
  }

  submitClaim(): void {
    this.claimForm.markAllAsTouched();
    if (this.claimForm.invalid) return;

    const formValue = this.claimForm.value;
    this.finance.submitClaim({
      policyId: formValue.policyId,
      policyType: this.selectedPolicyType as Policy['type'],
      amount: formValue.amount,
      description: formValue.description,
      dateResolved: undefined,
    }).subscribe(claim => {
      this.claims = [claim, ...this.claims];
      this.showNewClaimForm = false;
      this.claimForm.reset();
    });
  }
}
