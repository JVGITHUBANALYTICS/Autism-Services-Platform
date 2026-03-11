import { useState, useMemo } from 'react';
import { Link } from 'react-router-dom';
import {
  Plus, Search, DollarSign, Calendar,
  LayoutGrid, List, ClipboardList, MessageSquareQuote,
} from 'lucide-react';
import Card from '../components/UI/Card';
import Button from '../components/UI/Button';
import Input from '../components/UI/Input';
import Modal from '../components/UI/Modal';
import Table from '../components/UI/Table';
import { useAuth } from '../hooks/useAuth';
import { useLanguage } from '../hooks/useLanguage';
import { useRequests } from '../hooks/useRequests';
import type { ServiceRequest } from '../types';
import {
  REQUEST_STATUS_COLORS,
  CATEGORY_COLORS,
  SERVICE_CATEGORIES,
} from '../utils/constants';
import { formatCurrency, formatDate } from '../utils/helpers';

const CATEGORY_BORDER_COLORS: Record<string, string> = {
  cognitive_academic: '#3b82f6',
  creative_arts: '#ec4899',
  physical_outdoor: '#22c55e',
  social_interaction: '#f59e0b',
  life_skills: '#8b5cf6',
  executive_function: '#06b6d4',
  general: '#6b7280',
};

const STATUS_FILTERS = [
  { value: 'all' },
  { value: 'pending' },
  { value: 'quoted' },
  { value: 'contracted' },
  { value: 'in_progress' },
  { value: 'evidence_submitted' },
  { value: 'completed' },
  { value: 'paid' },
  { value: 'cancelled' },
];

export default function MyRequests() {
  const { user } = useAuth();
  const { language, t } = useLanguage();
  const { requests: allRequests, addRequest } = useRequests();
  const isAdmin = user?.role === 'admin';
  const isParent = user?.role === 'parent';

  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState<string>('all');
  const [viewMode, setViewMode] = useState<'cards' | 'table'>(isAdmin ? 'table' : 'cards');
  const [isNewRequestModalOpen, setIsNewRequestModalOpen] = useState(false);
  const [newRequest, setNewRequest] = useState({
    title: '',
    category: '',
    description: '',
    address: '',
    estimatedBudget: '',
    preferredDate: '',
  });

  const filteredRequests = useMemo(() => {
    let requests = allRequests;

    if (!isAdmin && user) {
      requests = requests.filter((r: ServiceRequest) => r.parentId === user.id);
    }

    if (searchQuery.trim()) {
      const query = searchQuery.toLowerCase();
      requests = requests.filter(
        (r: ServiceRequest) =>
          r.title.toLowerCase().includes(query) ||
          r.description.toLowerCase().includes(query) ||
          r.id.toLowerCase().includes(query)
      );
    }

    if (statusFilter !== 'all') {
      requests = requests.filter((r: ServiceRequest) => r.status === statusFilter);
    }

    return requests;
  }, [allRequests, user, isAdmin, searchQuery, statusFilter]);

  const handleNewRequestChange = (field: string, value: string) => {
    setNewRequest((prev) => ({ ...prev, [field]: value }));
  };

  const handleSubmitNewRequest = (e: React.FormEvent) => {
    e.preventDefault();
    if (!user || !newRequest.title || !newRequest.category) return;

    const now = new Date().toISOString();
    const newId = `SR-${String(allRequests.length + 1).padStart(3, '0')}`;

    const request: ServiceRequest = {
      id: newId,
      title: newRequest.title,
      description: newRequest.description,
      category: newRequest.category as ServiceRequest['category'],
      parentId: user.id,
      parentName: user.name,
      status: 'pending',
      estimatedAmount: parseFloat(newRequest.estimatedBudget) || 0,
      address: newRequest.address,
      scheduledDate: newRequest.preferredDate || undefined,
      createdAt: now,
      updatedAt: now,
    };

    addRequest(request);
    setNewRequest({ title: '', category: '', description: '', address: '', estimatedBudget: '', preferredDate: '' });
    setIsNewRequestModalOpen(false);
  };

  const columns = [
    {
      key: 'id',
      header: t('table.requestId'),
      render: (request: ServiceRequest) => (
        <Link to={`/requests/${request.id}`} className="text-primary-600 hover:text-primary-800 dark:text-primary-400 font-medium hover:underline">
          {request.id}
        </Link>
      ),
    },
    {
      key: 'title',
      header: t('table.service'),
      render: (request: ServiceRequest) => (
        <div>
          <p className="font-medium text-gray-900 dark:text-white">{request.titleKey ? t(request.titleKey) : request.title}</p>
          <p className="text-xs text-gray-500 dark:text-gray-400 truncate max-w-xs">{request.descriptionKey ? t(request.descriptionKey) : request.description}</p>
        </div>
      ),
    },
    {
      key: 'category',
      header: t('table.category'),
      render: (request: ServiceRequest) => (
        <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium capitalize ${CATEGORY_COLORS[request.category]}`}>
          {t('category.' + request.category)}
        </span>
      ),
      className: 'hidden md:table-cell',
    },
    {
      key: 'amount',
      header: t('table.amount'),
      render: (request: ServiceRequest) => (
        <span className="font-medium text-gray-900 dark:text-white">{formatCurrency(request.estimatedAmount)}</span>
      ),
    },
    {
      key: 'quotes',
      header: t('table.quotes'),
      render: (request: ServiceRequest) => {
        const count = request.quotes?.length || 0;
        if (count === 0) return <span className="text-gray-400 dark:text-gray-500">—</span>;
        return (
          <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-xs font-medium bg-orange-100 text-orange-700 dark:bg-orange-900/30 dark:text-orange-400">
            <MessageSquareQuote size={10} />
            {count}
          </span>
        );
      },
      className: 'hidden md:table-cell',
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
      key: 'date',
      header: t('table.date'),
      render: (request: ServiceRequest) => (
        <span className="text-gray-500 dark:text-gray-400 text-sm">{formatDate(request.createdAt, language)}</span>
      ),
      className: 'hidden lg:table-cell',
    },
  ];

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h2 className="text-2xl font-bold text-gray-900 dark:text-white">
            {isAdmin ? t('myRequests.adminTitle') : t('myRequests.title')}
          </h2>
          <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">
            {isAdmin ? t('myRequests.adminSubtitle') : t('myRequests.subtitle')}
          </p>
        </div>
        <div className="flex items-center gap-3">
          {/* View Toggle */}
          <div className="flex items-center bg-gray-100 dark:bg-gray-800 rounded-lg p-0.5">
            <button
              onClick={() => setViewMode('cards')}
              className={`p-2 rounded-md transition-colors ${
                viewMode === 'cards'
                  ? 'bg-white dark:bg-gray-700 text-primary-600 dark:text-primary-400 shadow-sm'
                  : 'text-gray-500 dark:text-gray-400 hover:text-gray-700 dark:hover:text-gray-300'
              }`}
              title="Card view"
            >
              <LayoutGrid size={18} />
            </button>
            <button
              onClick={() => setViewMode('table')}
              className={`p-2 rounded-md transition-colors ${
                viewMode === 'table'
                  ? 'bg-white dark:bg-gray-700 text-primary-600 dark:text-primary-400 shadow-sm'
                  : 'text-gray-500 dark:text-gray-400 hover:text-gray-700 dark:hover:text-gray-300'
              }`}
              title="Table view"
            >
              <List size={18} />
            </button>
          </div>

          {isParent && (
            <Button size="sm" onClick={() => setIsNewRequestModalOpen(true)}>
              <Plus size={16} />
              {t('myRequests.newRequest')}
            </Button>
          )}
        </div>
      </div>

      {/* Filter Bar */}
      <Card>
        <div className="flex flex-col gap-4">
          <div className="flex flex-col sm:flex-row gap-3">
            <div className="flex-1">
              <Input
                placeholder={t('myRequests.searchPlaceholder')}
                icon={<Search size={18} />}
                value={searchQuery}
                onChange={(e: React.ChangeEvent<HTMLInputElement>) => setSearchQuery(e.target.value)}
              />
            </div>
          </div>

          {/* Status Pill Filters */}
          <div className="flex items-center gap-2 overflow-x-auto pb-1 -mb-1 scrollbar-hide">
            {STATUS_FILTERS.map((sf) => (
              <button
                key={sf.value}
                onClick={() => setStatusFilter(sf.value)}
                className={`
                  flex-shrink-0 px-3.5 py-1.5 rounded-full text-xs font-medium transition-all duration-200
                  ${statusFilter === sf.value
                    ? 'bg-primary-500 text-white shadow-sm'
                    : 'bg-gray-100 dark:bg-gray-700 text-gray-600 dark:text-gray-400 hover:bg-gray-200 dark:hover:bg-gray-600'
                  }
                `}
              >
                {t('status.' + sf.value)}
              </button>
            ))}
          </div>

          <p className="text-xs text-gray-500 dark:text-gray-400">
            {t('myRequests.showing')} {filteredRequests.length} {filteredRequests.length !== 1 ? t('myRequests.requests') : t('myRequests.request')}
          </p>
        </div>
      </Card>

      {/* Content */}
      {filteredRequests.length > 0 ? (
        viewMode === 'cards' ? (
          /* Card View */
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {filteredRequests.map((request) => (
              <Link
                key={request.id}
                to={`/requests/${request.id}`}
                className="block"
              >
                <div
                  className="bg-white dark:bg-gray-800 rounded-xl border border-gray-200 dark:border-gray-700 p-5 card-hover h-full flex flex-col"
                  style={{ borderLeft: `4px solid ${CATEGORY_BORDER_COLORS[request.category] || '#6b7280'}` }}
                >
                  {/* Card Top: Category Badge + Quotes */}
                  <div className="flex items-center justify-between mb-3">
                    <div className="flex items-center gap-2">
                      <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium capitalize ${CATEGORY_COLORS[request.category]}`}>
                        {t('category.' + request.category)}
                      </span>
                      {request.quotes && request.quotes.length > 0 && ['pending', 'quoted'].includes(request.status) && (
                        <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-xs font-medium bg-orange-100 text-orange-700 dark:bg-orange-900/30 dark:text-orange-400">
                          <MessageSquareQuote size={10} />
                          {request.quotes.length}
                        </span>
                      )}
                    </div>
                    <span className="text-xs text-gray-400 dark:text-gray-500">
                      {request.id}
                    </span>
                  </div>

                  {/* Title */}
                  <h3 className="font-semibold text-gray-900 dark:text-white mb-1.5 line-clamp-1">
                    {request.titleKey ? t(request.titleKey) : request.title}
                  </h3>

                  {/* Description - 2 line truncate */}
                  <p className="text-sm text-gray-500 dark:text-gray-400 line-clamp-2 mb-4 flex-1">
                    {request.descriptionKey ? t(request.descriptionKey) : request.description}
                  </p>

                  {/* Footer Row */}
                  <div className="flex items-center justify-between pt-3 border-t border-gray-100 dark:border-gray-700">
                    <span className="text-sm font-semibold text-gray-900 dark:text-white">
                      {formatCurrency(request.estimatedAmount)}
                    </span>
                    <span className={`inline-flex items-center px-2 py-0.5 rounded-full text-xs font-medium ${REQUEST_STATUS_COLORS[request.status]}`}>
                      {t('status.' + request.status)}
                    </span>
                    <span className="text-xs text-gray-400 dark:text-gray-500">
                      {formatDate(request.createdAt, language)}
                    </span>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        ) : (
          /* Table View */
          <Card padding={false}>
            <Table<ServiceRequest>
              columns={columns}
              data={filteredRequests}
              keyExtractor={(r) => r.id}
            />
          </Card>
        )
      ) : (
        /* Empty State */
        <Card>
          <div className="py-16 text-center">
            <div className="w-20 h-20 mx-auto mb-6 bg-gray-100 dark:bg-gray-800 rounded-full flex items-center justify-center">
              <ClipboardList className="w-10 h-10 text-gray-300 dark:text-gray-600" />
            </div>
            <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">
              {searchQuery || statusFilter !== 'all'
                ? t('myRequests.noMatching')
                : t('myRequests.noRequestsYet')}
            </h3>
            <p className="text-sm text-gray-500 dark:text-gray-400 mb-6 max-w-sm mx-auto">
              {searchQuery || statusFilter !== 'all'
                ? t('myRequests.adjustFilters')
                : t('myRequests.readyToStart')}
            </p>
            {isParent && !(searchQuery || statusFilter !== 'all') && (
              <Button onClick={() => setIsNewRequestModalOpen(true)}>
                <Plus size={16} />
                {t('myRequests.createFirst')}
              </Button>
            )}
          </div>
        </Card>
      )}

      {/* New Request Modal */}
      <Modal isOpen={isNewRequestModalOpen} onClose={() => setIsNewRequestModalOpen(false)} title={t('myRequests.createNewRequest')} size="lg">
        <form onSubmit={handleSubmitNewRequest} className="space-y-4">
          <Input
            label={t('myRequests.titleField')}
            placeholder={t('myRequests.titlePlaceholder')}
            value={newRequest.title}
            onChange={(e: React.ChangeEvent<HTMLInputElement>) => handleNewRequestChange('title', e.target.value)}
          />

          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1.5">{t('myRequests.category')}</label>
            <select
              value={newRequest.category}
              onChange={(e: React.ChangeEvent<HTMLSelectElement>) => handleNewRequestChange('category', e.target.value)}
              className="w-full px-4 py-2.5 text-sm rounded-lg border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-900 text-gray-700 dark:text-gray-300 focus:outline-none focus:ring-2 focus:ring-primary-500"
            >
              <option value="">{t('myRequests.selectCategory')}</option>
              {SERVICE_CATEGORIES.map((cat) => (
                <option key={cat.value} value={cat.value}>{t('category.' + cat.value)}</option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1.5">{t('myRequests.description')}</label>
            <textarea
              value={newRequest.description}
              onChange={(e: React.ChangeEvent<HTMLTextAreaElement>) => handleNewRequestChange('description', e.target.value)}
              placeholder={t('myRequests.descriptionPlaceholder')}
              rows={4}
              className="w-full px-4 py-2.5 text-sm rounded-lg border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-900 text-gray-700 dark:text-gray-300 focus:outline-none focus:ring-2 focus:ring-primary-500 resize-none"
            />
          </div>

          <Input
            label={t('myRequests.address')}
            placeholder={t('myRequests.addressPlaceholder')}
            value={newRequest.address}
            onChange={(e: React.ChangeEvent<HTMLInputElement>) => handleNewRequestChange('address', e.target.value)}
          />

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <Input
              label={t('myRequests.estimatedBudget')}
              placeholder="0.00"
              icon={<DollarSign size={16} />}
              value={newRequest.estimatedBudget}
              onChange={(e: React.ChangeEvent<HTMLInputElement>) => handleNewRequestChange('estimatedBudget', e.target.value)}
            />
            <Input
              label={t('myRequests.preferredDate')}
              placeholder="YYYY-MM-DD"
              icon={<Calendar size={16} />}
              value={newRequest.preferredDate}
              onChange={(e: React.ChangeEvent<HTMLInputElement>) => handleNewRequestChange('preferredDate', e.target.value)}
            />
          </div>

          <div className="flex justify-end gap-3 pt-2">
            <Button variant="secondary" type="button" onClick={() => setIsNewRequestModalOpen(false)}>{t('myRequests.cancel')}</Button>
            <Button type="submit">{t('myRequests.submitRequest')}</Button>
          </div>
        </form>
      </Modal>
    </div>
  );
}
