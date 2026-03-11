export function formatCurrency(amount: number): string {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
  }).format(amount);
}

export function formatDate(dateString: string, language?: string): string {
  return new Intl.DateTimeFormat(language === 'es' ? 'es-ES' : 'en-US', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
  }).format(new Date(dateString));
}

export function formatRelativeTime(dateString: string, language?: string): string {
  const now = new Date();
  const date = new Date(dateString);
  const diffMs = now.getTime() - date.getTime();
  const diffMins = Math.floor(diffMs / 60000);
  const diffHours = Math.floor(diffMs / 3600000);
  const diffDays = Math.floor(diffMs / 86400000);

  const isEs = language === 'es';

  if (diffMins < 1) return isEs ? 'Justo ahora' : 'Just now';
  if (diffMins < 60) return isEs ? `hace ${diffMins}m` : `${diffMins}m ago`;
  if (diffHours < 24) return isEs ? `hace ${diffHours}h` : `${diffHours}h ago`;
  if (diffDays < 7) return isEs ? `hace ${diffDays}d` : `${diffDays}d ago`;
  return formatDate(dateString, language);
}

export function classNames(...classes: (string | boolean | undefined | null)[]): string {
  return classes.filter(Boolean).join(' ');
}

export function getInitials(name: string): string {
  return name
    .split(' ')
    .map((n) => n[0])
    .join('')
    .toUpperCase()
    .slice(0, 2);
}

export function generateId(): string {
  return Math.random().toString(36).substring(2, 11);
}

export function calculatePlatformFee(amount: number, feePercent: number): { platformFee: number; providerPayout: number } {
  const platformFee = Math.round(amount * feePercent) / 100;
  const providerPayout = amount - platformFee;
  return { platformFee, providerPayout };
}
