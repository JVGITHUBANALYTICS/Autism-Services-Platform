import { useMemo } from 'react';
import { Link } from 'react-router-dom';
import { DollarSign, Clock, CheckCircle, ArrowRight, Wallet, TrendingUp } from 'lucide-react';
import Card, { CardHeader } from '../components/UI/Card';
import Table from '../components/UI/Table';
import type { ServiceRequest } from '../types';
import { REQUEST_STATUS_COLORS, PLATFORM_FEE_PERCENT } from '../utils/constants';
import { formatCurrency, formatDate, calculatePlatformFee } from '../utils/helpers';
import { useRequests } from '../hooks/useRequests';
import { useAuth } from '../hooks/useAuth';
import { useLanguage } from '../hooks/useLanguage';

function getContractorPayout(r: ServiceRequest): number {
  if (r.payment?.providerPayout != null) return r.payment.providerPayout;
  // Fallback: calculate from amount
  const amount = r.payment?.amount || r.estimatedAmount;
  return calculatePlatformFee(amount, PLATFORM_FEE_PERCENT).providerPayout;
}

function getEstimatedPayout(amount: number): number {
  return calculatePlatformFee(amount, PLATFORM_FEE_PERCENT).providerPayout;
}

export default function Earnings() {
  const { user } = useAuth();
  const { language, t } = useLanguage();
  const { requests: allRequests } = useRequests();

  const myRequests = useMemo(() => {
    return allRequests.filter((r) => r.providerId === user?.id);
  }, [allRequests, user?.id]);

  const paidRequests = useMemo(() => myRequests.filter((r) => r.status === 'paid'), [myRequests]);
  const pendingPayoutRequests = useMemo(() => myRequests.filter((r) => r.status === 'evidence_submitted' || r.status === 'completed'), [myRequests]);

  const summary = useMemo(() => {
    const totalEarned = paidRequests.reduce((sum, r) => sum + getContractorPayout(r), 0);
    const totalFees = paidRequests.reduce((sum, r) => sum + (r.payment?.platformFee || calculatePlatformFee(r.payment?.amount || r.estimatedAmount, PLATFORM_FEE_PERCENT).platformFee), 0);
    const pendingPayouts = pendingPayoutRequests.reduce((sum, r) => sum + getEstimatedPayout(r.estimatedAmount), 0);
    return { totalEarned, totalFees, pendingPayouts, jobsCompleted: paidRequests.length };
  }, [paidRequests, pendingPayoutRequests]);

  const summaryCards = [
    {
      icon: DollarSign,
      gradient: 'gradient-stat-1',
      label: t('earnings.totalEarned'),
      value: formatCurrency(summary.totalEarned),
      subtitle: t('earnings.afterFees'),
    },
    {
      icon: Clock,
      gradient: 'gradient-stat-3',
      label: t('earnings.pendingPayouts'),
      value: formatCurrency(summary.pendingPayouts),
      subtitle: `${pendingPayoutRequests.length} ${pendingPayoutRequests.length !== 1 ? t('earnings.pendingJobsPlural') : t('earnings.pendingJobs')}`,
    },
    {
      icon: TrendingUp,
      gradient: 'gradient-stat-2',
      label: t('earnings.jobsCompleted'),
      value: String(summary.jobsCompleted),
      subtitle: t('earnings.paidInFull'),
    },
  ];

  const paidColumns = [
    {
      key: 'service',
      header: t('table.service'),
      render: (r: ServiceRequest) => (
        <Link to={`/requests/${r.id}`} className="font-medium text-primary-600 hover:text-primary-800 dark:text-primary-400">
          {r.title}
        </Link>
      ),
    },
    {
      key: 'parent',
      header: t('table.parent'),
      render: (r: ServiceRequest) => <span className="text-gray-600 dark:text-gray-400">{r.parentName}</span>,
    },
    {
      key: 'total',
      header: t('platform.totalCharged'),
      render: (r: ServiceRequest) => (
        <span className="text-gray-500 dark:text-gray-400">{formatCurrency(r.payment?.amount || r.estimatedAmount)}</span>
      ),
    },
    {
      key: 'fee',
      header: `${t('platform.fee')} (${PLATFORM_FEE_PERCENT}%)`,
      render: (r: ServiceRequest) => (
        <span className="text-amber-600 dark:text-amber-400">-{formatCurrency(r.payment?.platformFee || calculatePlatformFee(r.payment?.amount || r.estimatedAmount, PLATFORM_FEE_PERCENT).platformFee)}</span>
      ),
    },
    {
      key: 'payout',
      header: t('platform.yourPayout'),
      render: (r: ServiceRequest) => (
        <div className="flex items-center gap-1.5">
          <CheckCircle size={14} className="text-green-500" />
          <span className="font-semibold text-green-700 dark:text-green-400">{formatCurrency(getContractorPayout(r))}</span>
        </div>
      ),
    },
    {
      key: 'date',
      header: t('table.datePaid'),
      render: (r: ServiceRequest) => (
        <span className="text-gray-600 dark:text-gray-400">{r.payment?.paidAt ? formatDate(r.payment.paidAt, language) : formatDate(r.updatedAt, language)}</span>
      ),
    },
  ];

  const pendingColumns = [
    {
      key: 'service',
      header: t('table.service'),
      render: (r: ServiceRequest) => (
        <Link to={`/requests/${r.id}`} className="font-medium text-primary-600 hover:text-primary-800 dark:text-primary-400">
          {r.title}
        </Link>
      ),
    },
    {
      key: 'parent',
      header: t('table.parent'),
      render: (r: ServiceRequest) => <span className="text-gray-600 dark:text-gray-400">{r.parentName}</span>,
    },
    {
      key: 'amount',
      header: t('table.expectedAmount'),
      render: (r: ServiceRequest) => (
        <div>
          <span className="font-semibold text-gray-900 dark:text-white">{formatCurrency(getEstimatedPayout(r.estimatedAmount))}</span>
          <p className="text-[11px] text-gray-400 dark:text-gray-500">{t('earnings.afterFees')}</p>
        </div>
      ),
    },
    {
      key: 'status',
      header: t('table.status'),
      render: (r: ServiceRequest) => (
        <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${REQUEST_STATUS_COLORS[r.status]}`}>
          {t(`status.${r.status}`)}
        </span>
      ),
    },
    {
      key: 'date',
      header: t('table.submitted'),
      render: (r: ServiceRequest) => <span className="text-gray-600 dark:text-gray-400">{formatDate(r.updatedAt, language)}</span>,
    },
  ];

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold text-gray-900 dark:text-white">{t('earnings.title')}</h2>
        <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">{t('earnings.subtitle')}</p>
      </div>

      {/* Platform fee notice */}
      <div className="flex items-center gap-3 bg-amber-50 dark:bg-amber-900/20 border border-amber-200 dark:border-amber-700 rounded-xl px-5 py-3">
        <DollarSign className="w-5 h-5 text-amber-600 dark:text-amber-400 flex-shrink-0" />
        <p className="text-sm text-amber-800 dark:text-amber-300">
          {t('platform.feeNotice').replace('{percent}', String(PLATFORM_FEE_PERCENT))}
        </p>
      </div>

      {/* Summary Cards with Gradients */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        {summaryCards.map((item) => (
          <Card key={item.label}>
            <div className="flex items-center">
              <div className={`flex-shrink-0 rounded-xl p-3 ${item.gradient}`}>
                <item.icon className="h-6 w-6 text-white" />
              </div>
              <div className="ml-4">
                <p className="text-sm font-medium text-gray-500 dark:text-gray-400">{item.label}</p>
                <p className="text-2xl font-bold text-gray-900 dark:text-white">{item.value}</p>
                <p className="text-xs text-gray-400 dark:text-gray-500">{item.subtitle}</p>
              </div>
            </div>
          </Card>
        ))}
      </div>

      {/* Paid Earnings */}
      <Card padding={false}>
        <div className="p-6 pb-0">
          <CardHeader title={t('earnings.paidEarnings')} subtitle={t('earnings.paidEarningsSubtitle')} />
        </div>
        {paidRequests.length === 0 ? (
          <div className="py-16 text-center">
            <div className="mx-auto w-16 h-16 rounded-full bg-gray-100 dark:bg-gray-700 flex items-center justify-center mb-4">
              <Wallet className="h-8 w-8 text-gray-400 dark:text-gray-500" />
            </div>
            <h3 className="text-lg font-semibold text-gray-900 dark:text-white">{t('earnings.noEarningsTitle')}</h3>
            <p className="mt-2 text-sm text-gray-500 dark:text-gray-400 max-w-sm mx-auto">
              {t('earnings.noEarningsDesc')}
            </p>
            <Link
              to="/jobs"
              className="inline-flex items-center gap-1.5 mt-4 text-sm font-medium text-primary-600 hover:text-primary-700 dark:text-primary-400"
            >
              {t('earnings.browseJobs')} <ArrowRight size={14} />
            </Link>
          </div>
        ) : (
          <Table<ServiceRequest> columns={paidColumns} data={paidRequests} keyExtractor={(r) => r.id} />
        )}
      </Card>

      {/* Pending Payouts */}
      <Card padding={false}>
        <div className="p-6 pb-0">
          <CardHeader title={t('earnings.pendingPayoutsTitle')} subtitle={t('earnings.pendingPayoutsSubtitle')} />
        </div>
        {pendingPayoutRequests.length === 0 ? (
          <div className="py-12 text-center">
            <Clock className="mx-auto h-10 w-10 text-gray-300 dark:text-gray-600" />
            <h3 className="mt-3 text-sm font-medium text-gray-900 dark:text-white">{t('earnings.noPendingTitle')}</h3>
            <p className="mt-1 text-xs text-gray-500 dark:text-gray-400">{t('earnings.noPendingDesc')}</p>
          </div>
        ) : (
          <Table<ServiceRequest> columns={pendingColumns} data={pendingPayoutRequests} keyExtractor={(r) => r.id} />
        )}
      </Card>
    </div>
  );
}
