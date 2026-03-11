import { useMemo } from 'react';
import { Link } from 'react-router-dom';
import { DollarSign, TrendingUp, Users, Percent, ArrowRight, Receipt } from 'lucide-react';
import Card from '../UI/Card';
import { useRequests } from '../../hooks/useRequests';
import { useLanguage } from '../../hooks/useLanguage';
import { PLATFORM_FEE_PERCENT } from '../../utils/constants';
import { formatCurrency, calculatePlatformFee } from '../../utils/helpers';

export default function PlatformEarnings() {
  const { t } = useLanguage();
  const { requests } = useRequests();

  const metrics = useMemo(() => {
    const paidRequests = requests.filter((r) => r.payment);
    const totalRevenue = paidRequests.reduce((sum, r) => sum + (r.payment?.amount || 0), 0);
    const feesCollected = paidRequests.reduce(
      (sum, r) =>
        sum +
        (r.payment?.platformFee ??
          calculatePlatformFee(r.payment?.amount || 0, PLATFORM_FEE_PERCENT).platformFee),
      0
    );
    const providerPayouts = paidRequests.reduce(
      (sum, r) =>
        sum +
        (r.payment?.providerPayout ??
          calculatePlatformFee(r.payment?.amount || 0, PLATFORM_FEE_PERCENT).providerPayout),
      0
    );
    const count = paidRequests.length;
    const avgTransaction = count > 0 ? totalRevenue / count : 0;

    return { totalRevenue, feesCollected, providerPayouts, count, avgTransaction };
  }, [requests]);

  const cards = [
    {
      icon: DollarSign,
      gradient: 'gradient-stat-1',
      label: t('platform.totalRevenue'),
      value: formatCurrency(metrics.totalRevenue),
    },
    {
      icon: TrendingUp,
      gradient: 'gradient-stat-3',
      label: t('dashboard.feesCollected'),
      value: formatCurrency(metrics.feesCollected),
    },
    {
      icon: Users,
      gradient: 'gradient-stat-2',
      label: t('platform.providerPayout'),
      value: formatCurrency(metrics.providerPayouts),
    },
  ];

  return (
    <div className="space-y-3">
      <div className="flex items-center justify-between">
        <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
          {t('dashboard.platformEarnings')}
        </h3>
        <Link
          to="/payments"
          className="inline-flex items-center gap-1 text-sm font-medium text-primary-600 hover:text-primary-700 dark:text-primary-400"
        >
          {t('dashboard.viewAllPayments')} <ArrowRight size={14} />
        </Link>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        {cards.map((item) => (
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

      <div className="flex items-center justify-between bg-gray-50 dark:bg-gray-800/50 rounded-xl border border-gray-200 dark:border-gray-700 px-5 py-3">
        <div className="flex items-center gap-2 text-sm">
          <Percent size={14} className="text-amber-500" />
          <span className="text-gray-500 dark:text-gray-400">{t('dashboard.feeRate')}:</span>
          <span className="font-semibold text-gray-900 dark:text-white">{PLATFORM_FEE_PERCENT}%</span>
        </div>
        <div className="flex items-center gap-2 text-sm">
          <DollarSign size={14} className="text-teal-500" />
          <span className="text-gray-500 dark:text-gray-400">{t('dashboard.avgTransaction')}:</span>
          <span className="font-semibold text-gray-900 dark:text-white">{formatCurrency(metrics.avgTransaction)}</span>
        </div>
        <div className="flex items-center gap-2 text-sm">
          <Receipt size={14} className="text-indigo-500" />
          <span className="text-gray-500 dark:text-gray-400">{t('payments.transactions')}:</span>
          <span className="font-semibold text-gray-900 dark:text-white">{metrics.count}</span>
        </div>
      </div>
    </div>
  );
}
