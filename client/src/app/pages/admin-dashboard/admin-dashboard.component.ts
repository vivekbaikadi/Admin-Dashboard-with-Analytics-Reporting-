
import {
  Component,
  OnInit,
  OnDestroy,
  ViewChild,
  ElementRef
} from '@angular/core';
import { CommonModule } from '@angular/common';
import { AnalyticsService } from '../../services/analytics.service';
import { Chart, registerables } from 'chart.js';

Chart.register(...registerables);

@Component({
  selector: 'app-admin-dashboard',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './admin-dashboard.component.html',
  styleUrls: ['./admin-dashboard.component.css']
})
export class AdminDashboardComponent implements OnInit, OnDestroy {

  totalUsers = 0;
  activeUsers = 0;
  todaySignups = 0;
  loading = true;
  reportGeneratedAt = '';

  private chart!: Chart;
  private intervalId!: any;

  @ViewChild('analyticsCanvas')
  analyticsCanvas!: ElementRef<HTMLCanvasElement>;

  constructor(private analyticsService: AnalyticsService) { }

  ngOnInit(): void {
    this.fetchAnalytics();
    this.intervalId = setInterval(() => {
      this.fetchAnalytics();
    }, 10000);
  }

  ngOnDestroy(): void {
    if (this.intervalId) clearInterval(this.intervalId);
    if (this.chart) this.chart.destroy();
  }

  fetchAnalytics(): void {
    this.analyticsService.getAnalytics().subscribe({
      next: (data) => {
        this.totalUsers = data.totalUsers;
        this.activeUsers = data.activeUsers;
        this.todaySignups = data.todaySignups;
        this.reportGeneratedAt = new Date().toLocaleString();
        this.loading = false;

        setTimeout(() => this.updateChart());
      },
      error: () => this.loading = false
    });
  }

  updateChart(): void {
    const ctx = this.analyticsCanvas.nativeElement.getContext('2d');
    if (!ctx) return;

    if (this.chart) {
      this.chart.data.datasets[0].data = [
        this.totalUsers,
        this.activeUsers,
        this.todaySignups
      ];
      this.chart.update();
      return;
    }

    this.chart = new Chart(ctx, {
      type: 'bar',
      data: {
        labels: ['Total Users', 'Active Users', 'Today Signups'],
        datasets: [
          {
            label: 'User Analytics',
            data: [
              this.totalUsers,
              this.activeUsers,
              this.todaySignups
            ],
            backgroundColor: [
              '#2563eb', // Total Users → blue
              '#16a34a', // Active Users → green
              '#f97316'  // Today Signups → orange
            ],
            borderRadius: 6
          }
        ]

      },
      options: { responsive: true, maintainAspectRatio: false }
    });
  }

  downloadReport(): void {
    const reportData = {
      generatedAt: this.reportGeneratedAt,
      analytics: {
        totalUsers: this.totalUsers,
        activeUsers: this.activeUsers,
        blockedUsers: this.totalUsers - this.activeUsers,
        todaySignups: this.todaySignups
      }
    };

    const blob = new Blob([JSON.stringify(reportData, null, 2)], {
      type: 'application/json'
    });

    const url = window.URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'analytics-report.json';
    a.click();
    window.URL.revokeObjectURL(url);
  }

}
