import { Component, Input, OnInit, ElementRef, ViewChild, AfterViewInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MonthlyData } from '../../models/finance.models';

@Component({
  selector: 'app-chart-card',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './chart-card.component.html',
  styleUrl: './chart-card.component.scss'
})
export class ChartCardComponent implements AfterViewInit {
  @Input() data: MonthlyData[] = [];
  @Input() title = '';
  @ViewChild('canvas') canvasRef!: ElementRef<HTMLCanvasElement>;

  ngAfterViewInit(): void {
    this.drawChart();
  }

  private drawChart(): void {
    const canvas = this.canvasRef.nativeElement;
    const ctx = canvas.getContext('2d');
    if (!ctx || this.data.length === 0) return;

    const dpr = window.devicePixelRatio || 1;
    const rect = canvas.getBoundingClientRect();
    canvas.width = rect.width * dpr;
    canvas.height = rect.height * dpr;
    ctx.scale(dpr, dpr);

    const w = rect.width;
    const h = rect.height;
    const padding = { top: 20, right: 20, bottom: 40, left: 50 };
    const chartW = w - padding.left - padding.right;
    const chartH = h - padding.top - padding.bottom;

    const maxVal = Math.max(...this.data.flatMap(d => [d.income, d.expenses])) * 1.15;
    const barGroupWidth = chartW / this.data.length;
    const barWidth = barGroupWidth * 0.3;
    const gap = barGroupWidth * 0.08;

    // Grid lines
    ctx.strokeStyle = '#f0f0f0';
    ctx.lineWidth = 1;
    for (let i = 0; i <= 4; i++) {
      const y = padding.top + (chartH / 4) * i;
      ctx.beginPath();
      ctx.moveTo(padding.left, y);
      ctx.lineTo(w - padding.right, y);
      ctx.stroke();

      ctx.fillStyle = '#9ca3af';
      ctx.font = '11px Inter, sans-serif';
      ctx.textAlign = 'right';
      const val = maxVal - (maxVal / 4) * i;
      ctx.fillText(`${(val / 1000).toFixed(1)}k`, padding.left - 8, y + 4);
    }

    // Bars
    this.data.forEach((d, i) => {
      const x = padding.left + barGroupWidth * i + barGroupWidth * 0.15;
      const incomeH = (d.income / maxVal) * chartH;
      const expenseH = (d.expenses / maxVal) * chartH;

      // Income bar
      const gradient1 = ctx.createLinearGradient(0, padding.top + chartH - incomeH, 0, padding.top + chartH);
      gradient1.addColorStop(0, '#3b82f6');
      gradient1.addColorStop(1, '#2563eb');
      ctx.fillStyle = gradient1;
      this.roundRect(ctx, x, padding.top + chartH - incomeH, barWidth, incomeH, 4);

      // Expense bar
      const gradient2 = ctx.createLinearGradient(0, padding.top + chartH - expenseH, 0, padding.top + chartH);
      gradient2.addColorStop(0, '#f97316');
      gradient2.addColorStop(1, '#ea580c');
      ctx.fillStyle = gradient2;
      this.roundRect(ctx, x + barWidth + gap, padding.top + chartH - expenseH, barWidth, expenseH, 4);

      // Month label
      ctx.fillStyle = '#6b7280';
      ctx.font = '12px Inter, sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText(d.month, x + barWidth + gap / 2, h - padding.bottom + 20);
    });
  }

  private roundRect(ctx: CanvasRenderingContext2D, x: number, y: number, w: number, h: number, r: number): void {
    ctx.beginPath();
    ctx.moveTo(x + r, y);
    ctx.lineTo(x + w - r, y);
    ctx.quadraticCurveTo(x + w, y, x + w, y + r);
    ctx.lineTo(x + w, y + h);
    ctx.lineTo(x, y + h);
    ctx.lineTo(x, y + r);
    ctx.quadraticCurveTo(x, y, x + r, y);
    ctx.closePath();
    ctx.fill();
  }
}
