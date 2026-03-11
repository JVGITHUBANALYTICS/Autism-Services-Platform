import { useMemo } from 'react';
import { DollarSign, CreditCard, Receipt, TrendingUp, CheckCircle, ArrowRight, Percent } from 'lucide-react';
import { Link } from 'react-router-dom';
import Card, { CardHeader } from '../components/UI/Card';
import Table from '../components/UI/Table';
import type { ServiceRequest } from '../types';
import { PLATFORM_FEE_PERCENT } from '../utils/constants';
import { formatCurrency, formatDate, calculatePlatformFee } from '../utils/helpers';
import { useRequests } from '../hooks/useRequests';
import { useAuth } from '../hooks/useAuth';
import { useLanguage } from '../hooks/useLanguage';

export default function Payments() {
  const { user } = useAuth();
  const { language, t } = useLanguage();
  const { requests: allRequests } = useRequests();
  const isAdmin = user?.role === 'admin';

  const paidRequests = useMemo(() => {
    return allRequests.filter((r) => {
      if (!r.payment) return false;
      if (user?.role === 'parent') return r.parentId === user.id;
      return true;
    });
  }, [allRequests, user]);

  const summary = useMemo(() => {
    const totalPaid = paidRequests.reduce((sum, r) => sum + (r.payment?.amount || 0), 0);
    const totalFees = paidRequests.reduce((sum, r) => sum + (r.payment?.platformFee || calculatePlatformFee(r.payment?.amount || 0, PLATFORM_FEE_PERCENT).platformFee), 0);
    const totalPayouts = paidRequests.reduce((sum, r) => sum + (r.payment?.providerPayout || calculatePlatformFee(r.payment?.amount || 0, PLATFORM_FEE_PERCENT).providerPayout), 0);
    const count = paidRequests.length;
    const average = count > 0 ? totalPaid / count : 0;
    return { totalPaid, totalFees, totalPayouts, count, average };
  }, [paidRequests]);

  const parentColumns = [
    {
      key: 'txn',
      header: t('table.transactionId'),
      render: (r: ServiceRequest) => (
        <span className="font-mono text-sm text-gray-900 dark:text-white">{r.payment?.transactionId}</span>
      ),
    },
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
      key: 'amount',
      header: t('table.amount'),
      render: (r: ServiceRequest) => (
        <div className="flex items-center gap-1.5">
          <CheckCircle size={14} className="text-green-500" />
          <span className="font-semibold text-gray-900 dark:text-white">{formatCurrency(r.payment?.amount || 0)}</span>
        </div>
      ),
    },
    {
      key: 'method',
      header: t('table.method'),
      render: (r: ServiceRequest) => (
        <div className="flex items-center text-gray-600 dark:text-gray-400">
          <CreditCard className="h-4 w-4 mr-2" />
          {r.payment?.method}
        </div>
      ),
      className: 'hidden md:table-cell',
    },
    {
      key: 'date',
      header: t('table.datePaid'),
      render: (r: ServiceRequest) => (
        <span className="text-gray-600 dark:text-gray-400">{r.payment?.paidAt ? formatDate(r.payment.paidAt, language) : '—'}</span>
      ),
    },
    {
      key: 'status',
      header: t('table.status'),
      render: () => (
        <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-400">
          {t('common.paid')}
        </span>
      ),
    },
  ];

  const adminColumns = [
    {
      key: 'txn',
      header: t('table.transactionId'),
      render: (r: ServiceRequest) => (
        <span className="font-mono text-sm text-gray-900 dark:text-white">{r.payment?.transactionId}</span>
      ),
    },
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
      key: 'total',
      header: t('platform.totalCharged'),
      render: (r: ServiceRequest) => (
        <span className="text-gray-900 dark:text-white font-semibold">{formatCurrency(r.payment?.amount || 0)}</span>
      ),
    },
    {
      key: 'fee',
      header: `${t('platform.fee')} (${PLATFORM_FEE_PERCENT}%)`,
      render: (r: ServiceRequest) => (
        <span className="text-amber-600 dark:text-amber-400 font-medium">
          {formatCurrency(r.payment?.platformFee || calculatePlatformFee(r.payment?.amount || 0, PLATFORM_FEE_PERCENT).platformFee)}
        </span>
      ),
    },
    {
      key: 'payout',
      header: t('platform.providerPayout'),
      render: (r: ServiceRequest) => (
        <span className="text-green-700 dark:text-green-400 font-medium">
          {formatCurrency(r.payment?.providerPayout || calculatePlatformFee(r.payment?.amount || 0, PLATFORM_FEE_PERCENT).providerPayout)}
        </span>
      ),
    },
    {
      key: 'method',
      header: t('table.method'),
      render: (r: ServiceRequest) => (
        <div className="flex items-center text-gray-600 dark:text-gray-400">
          <CreditCard className="h-4 w-4 mr-2" />
          {r.payment?.method}
        </div>
      ),
      className: 'hidden md:table-cell',
    },
    {
      key: 'date',
      header: t('table.datePaid'),
      render: (r: ServiceRequest) => (
        <span className="text-gray-600 dark:text-gray-400">{r.payment?.paidAt ? formatDate(r.payment.paidAt, language) : '—'}</span>
      ),
    },
  ];

  const summaryCards = isAdmin
    ? [
        {
          icon: DollarSign,
          gradient: 'gradient-stat-1',
          label: t('platform.totalRevenue'),
          value: formatCurrency(summary.totalPaid),
        },
        {
          icon: Percent,
          gradient: 'gradient-stat-3',
          label: t('platform.totalFees'),
          value: formatCurrency(summary.totalFees),
        },
        {
          icon: TrendingUp,
          gradient: 'gradient-stat-2',
          label: t('platform.totalPayouts'),
          value: formatCurrency(summary.totalPayouts),
        },
        {
          icon: Receipt,
          gradient: 'gradient-stat-4',
          label: t('payments.transactions'),
          value: String(summary.count),
        },
      ]
    : [
        {
          icon: DollarSign,
          gradient: 'gradient-stat-1',
          label: t('payments.totalPaid'),
          value: formatCurrency(summary.totalPaid),
        },
        {
          icon: Receipt,
          gradient: 'gradient-stat-2',
          label: t('payments.transactions'),
          value: String(summary.count),
        },
        {
          icon: TrendingUp,
          gradient: 'gradient-stat-3',
          label: t('payments.averagePayment'),
          value: formatCurrency(summary.average),
        },
      ];

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold text-gray-900 dark:text-white">{t('payments.title')}</h2>
        <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">
          {user?.role === 'parent' ? t('payments.parentSubtitle') : t('payments.adminSubtitle')}
        </p>
      </div>

      {/* Platform fee notice for admin */}
      {isAdmin && (
        <div className="flex items-center gap-3 bg-amber-50 dark:bg-amber-900/20 border border-amber-200 dark:border-amber-700 rounded-xl px-5 py-3">
          <DollarSign className="w-5 h-5 text-amber-600 dark:text-amber-400 flex-shrink-0" />
          <p className="text-sm text-amber-800 dark:text-amber-300">
            {t('platform.feeNotice').replace('{percent}', String(PLATFORM_FEE_PERCENT))}
          </p>
        </div>
      )}

      {/* Summary Cards with Gradients */}
      <div className={`grid grid-cols-1 gap-4 ${isAdmin ? 'sm:grid-cols-4' : 'sm:grid-cols-3'}`}>
        {summaryCards.map((item) => (
          <Card key={item.label}>
            <div className="flex items-center">
              <div className={`flex-shrink-0 rounded-xl p-3 ${item.gradient}`}>
                <item.icon className="h-6 w-6 text-white" />
              </div>
              <div className="ml-4">
                <p className="text-sm font-medium text-gray-500 dark:text-gray-400">{item.label}</p>
                <p className="text-2xl font-bold text-gray-900 dark:text-white">{item.value}</p>
              </div>
            </div>
          </Card>
        ))}
      </div>

      {/* Payments Table */}
      {paidRequests.length === 0 ? (
        <Card>
          <div className="py-16 text-center">
            <div className="mx-auto w-16 h-16 rounded-full bg-gray-100 dark:bg-gray-700 flex items-center justify-center mb-4">
              <Receipt className="h-8 w-8 text-gray-400 dark:text-gray-500" />
            </div>
            <h3 className="text-lg font-semibold text-gray-900 dark:text-white">{t('payments.noPaymentsTitle')}</h3>
            <p className="mt-2 text-sm text-gray-500 dark:text-gray-400 max-w-sm mx-auto">
              {t('payments.noPaymentsDesc')}
            </p>
            <Link
              to="/requests"
              className="inline-flex items-center gap-1.5 mt-4 text-sm font-medium text-primary-600 hover:text-primary-700 dark:text-primary-400"
            >
              {t('payments.viewRequests')} <ArrowRight size={14} />
            </Link>
          </div>
        </Card>
      ) : (
        <Card padding={false}>
          <div className="p-6 pb-0">
            <CardHeader title={t('payments.allTransactions')} subtitle={`${summary.count} ${summary.count !== 1 ? t('common.payments') : t('common.payment')} ${t('payments.processed')}`} />
          </div>
          <Table<ServiceRequest>
            columns={isAdmin ? adminColumns : parentColumns}
            data={paidRequests}
            keyExtractor={(r) => r.id}
          />
        </Card>
      )}
    </div>
  );
}
