import { useRequests } from '../../hooks/useRequests';
import { formatCurrency, formatRelativeTime } from '../../utils/helpers';
import { REQUEST_STATUS_COLORS, CATEGORY_COLORS } from '../../utils/constants';
import Table from '../UI/Table';
import type { ServiceRequest } from '../../types';
import { useLanguage } from '../../hooks/useLanguage';

export default function RecentRequests() {
  const { language, t } = useLanguage();
  const { requests } = useRequests();
  const recentRequests = requests.slice(0, 5);

  const columns = [
    {
      key: 'id',
      header: t('table.requestId'),
      render: (req: ServiceRequest) => (
        <span className="font-medium text-gray-900 dark:text-white">{req.id}</span>
      ),
    },
    {
      key: 'title',
      header: t('table.service'),
      render: (req: ServiceRequest) => (
        <div>
          <p className="font-medium text-gray-900 dark:text-white">{req.titleKey ? t(req.titleKey) : req.title}</p>
          <p className="text-xs text-gray-500 dark:text-gray-400">{req.parentName}</p>
        </div>
      ),
    },
    {
      key: 'category',
      header: t('table.category'),
      render: (req: ServiceRequest) => (
        <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium capitalize ${CATEGORY_COLORS[req.category]}`}>
          {t(`category.${req.category}`)}
        </span>
      ),
      className: 'hidden md:table-cell',
    },
    {
      key: 'amount',
      header: t('table.amount'),
      render: (req: ServiceRequest) => (
        <span className="font-medium">{formatCurrency(req.estimatedAmount)}</span>
      ),
    },
    {
      key: 'status',
      header: t('table.status'),
      render: (req: ServiceRequest) => (
        <span
          className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${REQUEST_STATUS_COLORS[req.status]}`}
        >
          {t(`status.${req.status}`)}
        </span>
      ),
    },
    {
      key: 'date',
      header: t('table.date'),
      render: (req: ServiceRequest) => (
        <span className="text-gray-500 dark:text-gray-400 text-xs">
          {formatRelativeTime(req.createdAt, language)}
        </span>
      ),
      className: 'hidden lg:table-cell',
    },
  ];

  return (
    <Table<ServiceRequest>
      columns={columns}
      data={recentRequests}
      keyExtractor={(req) => req.id}
    />
  );
}
