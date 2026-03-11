import { useMemo } from 'react';
import { Link } from 'react-router-dom';
import { FileText, Download } from 'lucide-react';
import Card from '../components/UI/Card';
import Table from '../components/UI/Table';
import { useAuth } from '../hooks/useAuth';
import { useLanguage } from '../hooks/useLanguage';
import { useRequests } from '../hooks/useRequests';
import type { ServiceRequest } from '../types';
import { REQUEST_STATUS_COLORS } from '../utils/constants';
import { formatCurrency, formatDate } from '../utils/helpers';
import { generateContractDocument } from '../utils/contractGenerator';

export default function Contracts() {
  const { user } = useAuth();
  const { language, t } = useLanguage();
  const { requests: allRequests } = useRequests();

  const contracts = useMemo(() => {
    let requests = allRequests.filter((r: ServiceRequest) => r.approvedQuoteId);

    if (user?.role === 'parent') {
      requests = requests.filter((r: ServiceRequest) => r.parentId === user.id);
    } else if (user?.role === 'provider') {
      requests = requests.filter((r: ServiceRequest) => r.providerId === user.id);
    }
    // admin sees all

    return requests;
  }, [allRequests, user]);

  const getApprovedQuote = (request: ServiceRequest) => {
    return request.quotes?.find((q) => q.id === request.approvedQuoteId);
  };

  const getContractAmount = (request: ServiceRequest): number => {
    if (request.finalAmount) return request.finalAmount;
    const approvedQuote = getApprovedQuote(request);
    return approvedQuote?.amount || request.estimatedAmount;
  };

  const handleDownloadContract = (request: ServiceRequest) => {
    const approvedQuote = getApprovedQuote(request);
    if (approvedQuote) {
      generateContractDocument(request, approvedQuote, language, t);
    }
  };

  const columns = [
    {
      key: 'id',
      header: t('contracts.contractId'),
      render: (request: ServiceRequest) => (
        <Link to={`/requests/${request.id}`} className="text-primary-600 hover:text-primary-800 dark:text-primary-400 font-medium hover:underline">
          {request.id}
        </Link>
      ),
    },
    {
      key: 'title',
      header: t('contracts.service'),
      render: (request: ServiceRequest) => (
        <p className="font-medium text-gray-900 dark:text-white">
          {request.titleKey ? t(request.titleKey) : request.title}
        </p>
      ),
    },
    {
      key: 'provider',
      header: t('contracts.provider'),
      render: (request: ServiceRequest) => (
        <span className="text-gray-700 dark:text-gray-300">{request.providerName || '—'}</span>
      ),
      className: 'hidden md:table-cell',
    },
    {
      key: 'parent',
      header: t('contracts.parent'),
      render: (request: ServiceRequest) => (
        <span className="text-gray-700 dark:text-gray-300">{request.parentName || '—'}</span>
      ),
      className: 'hidden md:table-cell',
    },
    {
      key: 'amount',
      header: t('contracts.amount'),
      render: (request: ServiceRequest) => (
        <span className="font-medium text-gray-900 dark:text-white">{formatCurrency(getContractAmount(request))}</span>
      ),
    },
    {
      key: 'status',
      header: t('contracts.status'),
      render: (request: ServiceRequest) => (
        <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${REQUEST_STATUS_COLORS[request.status]}`}>
          {t('status.' + request.status)}
        </span>
      ),
    },
    {
      key: 'date',
      header: t('contracts.date'),
      render: (request: ServiceRequest) => (
        <span className="text-gray-500 dark:text-gray-400 text-sm">{formatDate(request.createdAt, language)}</span>
      ),
      className: 'hidden lg:table-cell',
    },
    {
      key: 'download',
      header: '',
      render: (request: ServiceRequest) => (
        <button
          onClick={(e) => { e.preventDefault(); handleDownloadContract(request); }}
          className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium rounded-lg text-teal-700 dark:text-teal-400 bg-teal-50 dark:bg-teal-900/20 hover:bg-teal-100 dark:hover:bg-teal-900/40 border border-teal-200 dark:border-teal-700 transition-colors"
          title={t('contracts.download')}
        >
          <Download size={14} />
          <span className="hidden sm:inline">{t('contracts.download')}</span>
        </button>
      ),
    },
  ];

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div>
        <h2 className="text-2xl font-bold text-gray-900 dark:text-white">
          {t('contracts.title')}
        </h2>
        <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">
          {t('contracts.subtitle')}
        </p>
      </div>

      {/* Content */}
      {contracts.length > 0 ? (
        <Card padding={false}>
          <Table<ServiceRequest>
            columns={columns}
            data={contracts}
            keyExtractor={(r) => r.id}
          />
        </Card>
      ) : (
        <Card>
          <div className="py-16 text-center">
            <div className="w-20 h-20 mx-auto mb-6 bg-gray-100 dark:bg-gray-800 rounded-full flex items-center justify-center">
              <FileText className="w-10 h-10 text-gray-300 dark:text-gray-600" />
            </div>
            <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">
              {t('contracts.noContracts')}
            </h3>
          </div>
        </Card>
      )}
    </div>
  );
}
