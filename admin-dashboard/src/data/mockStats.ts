import type { StatCard, Activity, ChartDataPoint } from '../types';

export const parentStats: StatCard[] = [
  { title: 'stats.activeRequests', value: '3', change: 2, changeLabel: 'stats.newThisMonth', icon: 'ClipboardList' },
  { title: 'stats.completed', value: '4', change: 12, changeLabel: 'stats.vsLastMonth', icon: 'CheckCircle' },
  { title: 'stats.totalSpent', value: '$6,650', change: -8, changeLabel: 'stats.vsLastMonth', icon: 'DollarSign' },
  { title: 'stats.avgRating', value: '4.8', change: 5, changeLabel: 'stats.improvement', icon: 'Star' },
];

export const providerStats: StatCard[] = [
  { title: 'stats.activeJobs', value: '4', change: 15, changeLabel: 'stats.vsLastMonth', icon: 'Briefcase' },
  { title: 'stats.completedJobs', value: '12', change: 20, changeLabel: 'stats.vsLastMonth', icon: 'CheckCircle' },
  { title: 'stats.totalEarnings', value: '$18,400', change: 25, changeLabel: 'stats.vsLastMonth', icon: 'DollarSign' },
  { title: 'stats.avgRating', value: '4.9', change: 3, changeLabel: 'stats.improvement', icon: 'Star' },
];

export const adminStats: StatCard[] = [
  { title: 'stats.totalRequests', value: '10', change: 18, changeLabel: 'stats.vsLastMonth', icon: 'ClipboardList' },
  { title: 'stats.activeUsers', value: '9', change: 10, changeLabel: 'stats.newThisMonth', icon: 'Users' },
  { title: 'stats.revenue', value: '$387', change: 22, changeLabel: 'stats.vsLastMonth', icon: 'DollarSign' },
  { title: 'stats.providers', value: '5', change: 8, changeLabel: 'stats.vsLastMonth', icon: 'Hammer' },
];

export const mockStats = adminStats;

export const mockChartData: ChartDataPoint[] = [
  { name: 'Sep', payments: 4200, requests: 8, fees: 630 },
  { name: 'Oct', payments: 5100, requests: 11, fees: 765 },
  { name: 'Nov', payments: 3800, requests: 7, fees: 570 },
  { name: 'Dec', payments: 4800, requests: 9, fees: 720 },
  { name: 'Jan', payments: 6200, requests: 14, fees: 930 },
  { name: 'Feb', payments: 5400, requests: 10, fees: 810 },
];

export const mockActivities: Activity[] = [
  { id: '1', user: 'María López', action: 'activity.submittedRequest', target: 'Art Therapy Session', roles: ['parent', 'admin'], timestamp: new Date(Date.now() - 1 * 3600000).toISOString() },
  { id: '2', user: 'Carlos Martínez', action: 'activity.submittedEvidence', target: 'Social Skills Group', roles: ['provider', 'admin'], timestamp: new Date(Date.now() - 4 * 3600000).toISOString() },
  { id: '3', user: 'Sofía Ramos', action: 'activity.submittedEvidence', target: 'Music Enrichment', roles: ['provider', 'admin'], timestamp: new Date(Date.now() - 8 * 3600000).toISOString() },
  { id: '4', user: 'Ana López', action: 'activity.submittedQuote', target: 'Cognitive Games Session', roles: ['provider', 'admin'], timestamp: new Date(Date.now() - 24 * 3600000).toISOString() },
  { id: '5', user: 'Roberto Colón', action: 'activity.approvedAndPaid', target: 'Physical Activities', roles: ['parent', 'admin'], timestamp: new Date(Date.now() - 48 * 3600000).toISOString() },
  { id: '6', user: 'Pedro Díaz', action: 'activity.startedWork', target: 'Life Skills Training', roles: ['provider', 'admin'], timestamp: new Date(Date.now() - 2 * 3600000).toISOString() },
  { id: '7', user: 'Roberto Colón', action: 'activity.submittedRequest', target: 'Executive Function Games', roles: ['parent', 'admin'], timestamp: new Date(Date.now() - 30 * 3600000).toISOString() },
];
