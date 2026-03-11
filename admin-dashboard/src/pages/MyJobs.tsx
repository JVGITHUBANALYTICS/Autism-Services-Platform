import { useState, useMemo } from 'react';
import { Link } from 'react-router-dom';
import { Briefcase, Upload, Eye, Clock, CheckCircle2, ArrowRight } from 'lucide-react';
import Card from '../components/UI/Card';
import Table from '../components/UI/Table';
import type { ServiceRequest } from '../types';
import { REQUEST_STATUS_COLORS, CATEGORY_COLORS } from '../utils/constants';
import { formatCurrency, formatDate } from '../utils/helpers';
import { useRequests } from '../hooks/useRequests';
import { useAuth } from '../hooks/useAuth';
import { useLanguage } from '../hooks/useLanguage';

type TabKey = 'all' | 'active' | 'evidence' | 'completed';

const TAB_DEFS: { key: TabKey; labelKey: string; icon: React.ElementType; filter: (r: ServiceRequest) => boolean }[] = [
  { key: 'all', labelKey: 'myJobs.allJobs', icon: Briefcase, filter: () => true },
  { key: 'active', labelKey: 'myJobs.active', icon: Clock, filter: (r) => r.status === 'contracted' || r.status === 'in_progress' },
  { key: 'evidence', labelKey: 'myJobs.evidence', icon: Upload, filter: (r) => r.status === 'evidence_submitted' },
  { key: 'completed', labelKey: 'myJobs.completed', icon: CheckCircle2, filter: (r) => r.status === 'completed' || r.status === 'paid' },
];

export default function MyJobs() {
  const { user } = useAuth();
  const { language, t } = useLanguage();
  const { requests: allRequests } = useRequests();
  const [activeTab, setActiveTab] = useState<TabKey>('all');

  const myRequests = useMemo(() => {
    return allRequests.filter((r) => r.providerId === user?.id);
  }, [allRequests, user?.id]);

  const filteredRequests = useMemo(() => {
    const tab = TAB_DEFS.find((tb) => tb.key === activeTab);
    return tab ? myRequests.filter(tab.filter) : myRequests;
  }, [myRequests, activeTab]);

  const columns = [
    {
      key: 'id',
      header: t('table.requestId'),
      render: (request: ServiceRequest) => (
        <Link to={`/requests/${request.id}`} className="text-primary-600 hover:text-primary-800 dark:text-primary-400 font-medium">
          {request.id}
        </Link>
      ),
    },
    {
      key: 'title',
      header: t('table.service'),
      render: (request: ServiceRequest) => (
        <div>
          <span className="font-medium text-gray-900 dark:text-white">{request.titleKey ? t(request.titleKey) : request.title}</span>
          <span className={`ml-2 inline-flex items-center px-2 py-0.5 rounded-full text-[10px] font-medium ${CATEGORY_COLORS[request.category] || 'bg-gray-100 text-gray-600'}`}>
            {t('category.' + request.category)}
          </span>
        </div>
      ),
    },
    {
      key: 'parent',
      header: t('table.parent'),
      render: (request: ServiceRequest) => (
        <span className="text-gray-600 dark:text-gray-400">{request.parentName}</span>
      ),
    },
    {
      key: 'status',
      header: t('table.status'),
      render: (request: ServiceRequest) => (
        <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${REQUEST_STATUS_COLORS[request.status]}`}>
          {t('status.' + request.status)}
        </span>
      ),
    },
    {
      key: 'amount',
      header: t('table.amount'),
      render: (request: ServiceRequest) => (
        <span className="font-semibold text-gray-900 dark:text-white">{formatCurrency(request.estimatedAmount)}</span>
      ),
    },
    {
      key: 'scheduled',
      header: t('table.scheduled'),
      render: (request: ServiceRequest) => (
        <span className="text-gray-500 dark:text-gray-400">
          {request.scheduledDate ? formatDate(request.scheduledDate, language) : t('table.notScheduled')}
        </span>
      ),
      className: 'hidden md:table-cell',
    },
    {
      key: 'actions',
      header: '',
      render: (request: ServiceRequest) => {
        if (request.status === 'contracted' || request.status === 'in_progress') {
          return (
            <Link to={`/requests/${request.id}`} className="inline-flex items-center gap-1 text-sm text-accent-600 hover:text-accent-700 dark:text-accent-400 font-medium">
              <Upload size={14} /> {t('myJobs.submitEvidence')}
            </Link>
          );
        }
        return (
          <Link to={`/requests/${request.id}`} className="inline-flex items-center gap-1 text-sm text-gray-400 hover:text-gray-600 dark:text-gray-500 dark:hover:text-gray-300">
            <Eye size={14} /> {t('myJobs.view')}
          </Link>
        );
      },
    },
  ];

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold text-gray-900 dark:text-white">{t('myJobs.title')}</h2>
        <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">{t('myJobs.subtitle')}</p>
      </div>

      {/* Pill Tab Filters */}
      <div className="flex flex-wrap gap-2">
        {TAB_DEFS.map((tab) => {
          const count = myRequests.filter(tab.filter).length;
          const isActive = activeTab === tab.key;
          const Icon = tab.icon;
          return (
            <button
              key={tab.key}
              onClick={() => setActiveTab(tab.key)}
              className={`inline-flex items-center gap-1.5 px-4 py-2 rounded-full text-sm font-medium transition-all ${
                isActive
                  ? 'bg-primary-600 text-white shadow-md'
                  : 'bg-gray-100 text-gray-600 hover:bg-gray-200 dark:bg-gray-700 dark:text-gray-300 dark:hover:bg-gray-600'
              }`}
            >
              <Icon size={14} />
              {t(tab.labelKey)}
              <span className={`ml-1 rounded-full px-1.5 py-0.5 text-xs ${
                isActive ? 'bg-white/20 text-white' : 'bg-gray-200 text-gray-600 dark:bg-gray-600 dark:text-gray-300'
              }`}>
                {count}
              </span>
            </button>
          );
        })}
      </div>

      {/* Table */}
      {filteredRequests.length === 0 ? (
        <Card>
          <div className="py-16 text-center">
            <div className="mx-auto w-16 h-16 rounded-full bg-gray-100 dark:bg-gray-700 flex items-center justify-center mb-4">
              <Briefcase className="h-8 w-8 text-gray-400 dark:text-gray-500" />
            </div>
            <h3 className="text-lg font-semibold text-gray-900 dark:text-white">{t('myJobs.noJobsTitle')}</h3>
            <p className="mt-2 text-sm text-gray-500 dark:text-gray-400 max-w-sm mx-auto">
              {t('myJobs.noJobsDesc')}
            </p>
            <Link
              to="/jobs"
              className="inline-flex items-center gap-1.5 mt-4 text-sm font-medium text-primary-600 hover:text-primary-700 dark:text-primary-400"
            >
              {t('myJobs.browseJobs')} <ArrowRight size={14} />
            </Link>
          </div>
        </Card>
      ) : (
        <Card padding={false}>
          <Table<ServiceRequest>
            columns={columns}
            data={filteredRequests}
            keyExtractor={(r) => r.id}
          />
        </Card>
      )}
    </div>
  );
}
