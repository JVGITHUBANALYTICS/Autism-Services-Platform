import React, { useState, useMemo } from 'react';
import {
  Search, MapPin, DollarSign, Clock, Briefcase, CheckCircle,
  Sparkles, MessageSquareQuote, Send, Calendar, Shield, Wrench,
  Package,
} from 'lucide-react';
import Card from '../components/UI/Card';
import Button from '../components/UI/Button';
import Input from '../components/UI/Input';
import Modal from '../components/UI/Modal';
import { ServiceCategory } from '../types';
import { CATEGORY_COLORS, SERVICE_CATEGORIES } from '../utils/constants';
import { formatCurrency, formatRelativeTime } from '../utils/helpers';
import { useRequests } from '../hooks/useRequests';
import { useAuth } from '../hooks/useAuth';
import { useLanguage } from '../hooks/useLanguage';

const DURATION_OPTION_KEYS = [
  'duration.1-2hours',
  'duration.2-4hours',
  'duration.4-8hours',
  'duration.1-2days',
  'duration.3-5days',
];

const WARRANTY_OPTIONS = [7, 15, 30, 60, 90];

const PAYMENT_SCHEDULE_KEYS = [
  'on_completion',
  'half_upfront',
  'milestone',
] as const;

const AvailableJobs: React.FC = () => {
  const { user } = useAuth();
  const { language, t } = useLanguage();
  const { requests: allRequests, updateRequest } = useRequests();
  const [searchQuery, setSearchQuery] = useState('');
  const [categoryFilter, setCategoryFilter] = useState<ServiceCategory | 'all'>('all');
  const [submittedQuotes, setSubmittedQuotes] = useState<Set<string>>(new Set());

  // Quote modal state
  const [quoteModalRequestId, setQuoteModalRequestId] = useState<string | null>(null);
  const [quoteLaborCost, setQuoteLaborCost] = useState('');
  const [quoteMaterialsCost, setQuoteMaterialsCost] = useState('');
  const [quoteMaterialsDesc, setQuoteMaterialsDesc] = useState('');
  const [quoteDuration, setQuoteDuration] = useState('duration.2-4hours');
  const [quoteStartDate, setQuoteStartDate] = useState('');
  const [quoteWarranty, setQuoteWarranty] = useState(30);
  const [quotePaymentSchedule, setQuotePaymentSchedule] = useState<'on_completion' | 'half_upfront' | 'milestone'>('on_completion');
  const [quoteNotes, setQuoteNotes] = useState('');
  const [submitting, setSubmitting] = useState(false);

  const totalQuoteAmount = (parseFloat(quoteLaborCost) || 0) + (parseFloat(quoteMaterialsCost) || 0);

  const availableRequests = useMemo(() => {
    return allRequests.filter((request) => {
      if (request.status !== 'pending' && request.status !== 'quoted') return false;
      if (categoryFilter !== 'all' && request.category !== categoryFilter) return false;
      if (user && request.quotes?.some((q) => q.providerId === user.id)) return false;
      if (submittedQuotes.has(request.id)) return false;

      if (searchQuery) {
        const query = searchQuery.toLowerCase();
        return (
          request.title.toLowerCase().includes(query) ||
          request.description.toLowerCase().includes(query) ||
          request.address.toLowerCase().includes(query)
        );
      }
      return true;
    });
  }, [allRequests, searchQuery, categoryFilter, user, submittedQuotes]);

  const handleOpenQuoteModal = (requestId: string) => {
    setQuoteModalRequestId(requestId);
    setQuoteLaborCost('');
    setQuoteMaterialsCost('');
    setQuoteMaterialsDesc('');
    setQuoteDuration('duration.2-4hours');
    setQuoteStartDate('');
    setQuoteWarranty(30);
    setQuotePaymentSchedule('on_completion');
    setQuoteNotes('');
  };

  const handleSubmitQuote = (e: React.FormEvent) => {
    e.preventDefault();
    if (!quoteModalRequestId || !user) return;
    setSubmitting(true);

    setTimeout(() => {
      const request = allRequests.find((r) => r.id === quoteModalRequestId);
      if (request) {
        const laborCost = parseFloat(quoteLaborCost) || 0;
        const materialsCost = parseFloat(quoteMaterialsCost) || 0;
        const newQuote = {
          id: `Q-${quoteModalRequestId}-${Date.now()}`,
          providerId: user.id,
          providerName: user.name,
          amount: laborCost + materialsCost,
          laborCost,
          materialsCost,
          materialsDescription: quoteMaterialsDesc || undefined,
          notes: quoteNotes,
          estimatedDuration: t(quoteDuration),
          proposedStartDate: quoteStartDate || undefined,
          warrantyDays: quoteWarranty,
          paymentSchedule: quotePaymentSchedule,
          submittedAt: new Date().toISOString(),
        };
        const existingQuotes = request.quotes || [];
        updateRequest(quoteModalRequestId, {
          quotes: [...existingQuotes, newQuote],
          status: 'quoted',
          updatedAt: new Date().toISOString(),
        });
      }
      setSubmittedQuotes((prev) => new Set(prev).add(quoteModalRequestId));
      setQuoteModalRequestId(null);
      setSubmitting(false);
    }, 600);
  };

  const quoteModalRequest = quoteModalRequestId
    ? allRequests.find((r) => r.id === quoteModalRequestId)
    : null;

  const inputClass = 'w-full px-4 py-2.5 text-sm rounded-lg border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-900 text-gray-700 dark:text-gray-300 focus:outline-none focus:ring-2 focus:ring-primary-500';

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-gray-900 dark:text-white">{t('availableJobs.title')}</h1>
          <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">
            {t('availableJobs.subtitle')}
          </p>
        </div>
        <div className="flex items-center gap-2 text-sm text-primary-600 dark:text-primary-400 font-medium">
          <Sparkles size={16} />
          {availableRequests.length} {availableRequests.length !== 1 ? t('common.jobs') : t('common.job')} {t('availableJobs.available')}
        </div>
      </div>

      {/* Pill Category Filters */}
      <div className="flex flex-wrap gap-2">
        <button
          onClick={() => setCategoryFilter('all')}
          className={`px-4 py-1.5 rounded-full text-sm font-medium transition-all ${
            categoryFilter === 'all'
              ? 'bg-primary-600 text-white shadow-md'
              : 'bg-gray-100 text-gray-600 hover:bg-gray-200 dark:bg-gray-700 dark:text-gray-300 dark:hover:bg-gray-600'
          }`}
        >
          {t('availableJobs.allCategories')}
        </button>
        {SERVICE_CATEGORIES.map((cat) => (
          <button
            key={cat.value}
            onClick={() => setCategoryFilter(cat.value as ServiceCategory)}
            className={`px-4 py-1.5 rounded-full text-sm font-medium transition-all ${
              categoryFilter === cat.value
                ? 'bg-primary-600 text-white shadow-md'
                : 'bg-gray-100 text-gray-600 hover:bg-gray-200 dark:bg-gray-700 dark:text-gray-300 dark:hover:bg-gray-600'
            }`}
          >
            {t(`category.${cat.value}`)}
          </button>
        ))}
      </div>

      {/* Search */}
      <div className="max-w-md">
        <Input
          placeholder={t('availableJobs.searchPlaceholder')}
          icon={<Search className="h-4 w-4" />}
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
        />
      </div>

      {/* Job Cards Grid */}
      {availableRequests.length === 0 ? (
        <Card>
          <div className="py-16 text-center">
            <div className="mx-auto w-16 h-16 rounded-full bg-gray-100 dark:bg-gray-700 flex items-center justify-center mb-4">
              <Briefcase className="h-8 w-8 text-gray-400 dark:text-gray-500" />
            </div>
            <h3 className="text-lg font-semibold text-gray-900 dark:text-white">{t('availableJobs.noJobsTitle')}</h3>
            <p className="mt-2 text-sm text-gray-500 dark:text-gray-400 max-w-sm mx-auto">
              {t('availableJobs.noJobsDesc')}
            </p>
          </div>
        </Card>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {availableRequests.map((request) => {
            const quoteCount = request.quotes?.length || 0;

            return (
              <div
                key={request.id}
                className="relative bg-white dark:bg-gray-800 rounded-xl border border-gray-200 dark:border-gray-700 overflow-hidden card-hover transition-all duration-300"
              >
                {/* Category color top border */}
                <div className={`h-1.5 category-border-${request.category}`} />

                <div className="p-5 space-y-3">
                  {/* Category Badge + Quote Count */}
                  <div className="flex items-center justify-between">
                    <span
                      className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${
                        CATEGORY_COLORS[request.category] || 'bg-gray-100 text-gray-800'
                      }`}
                    >
                      {t(`category.${request.category}`)}
                    </span>
                    {quoteCount > 0 && (
                      <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-xs font-medium bg-orange-100 text-orange-700 dark:bg-orange-900/30 dark:text-orange-400">
                        <MessageSquareQuote size={12} />
                        {quoteCount} {quoteCount !== 1 ? t('table.quotes').toLowerCase() : t('requestDetail.quoteReceived')}
                      </span>
                    )}
                  </div>

                  {/* Title */}
                  <h3 className="text-lg font-semibold text-gray-900 dark:text-white">{request.titleKey ? t(request.titleKey) : request.title}</h3>

                  {/* Description */}
                  <p className="text-sm text-gray-600 dark:text-gray-400 line-clamp-2">{request.descriptionKey ? t(request.descriptionKey) : request.description}</p>

                  {/* Details */}
                  <div className="space-y-2 pt-2 border-t border-gray-100 dark:border-gray-700">
                    <div className="flex items-center text-sm text-gray-500 dark:text-gray-400">
                      <MapPin className="h-4 w-4 mr-2 flex-shrink-0 text-gray-400" />
                      <span className="truncate">{request.address}</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <div className="flex items-center text-sm">
                        <DollarSign className="h-4 w-4 mr-1 text-green-500" />
                        <span className="font-medium text-gray-700 dark:text-gray-300">
                          {t('availableJobs.budget')} {formatCurrency(request.estimatedAmount)}
                        </span>
                      </div>
                      <span className="text-xs text-gray-400 dark:text-gray-500">
                        {formatRelativeTime(request.createdAt, language)}
                      </span>
                    </div>
                  </div>
                </div>

                {/* Submit Quote Button */}
                <div className="px-5 pb-5 pt-1">
                  <Button
                    variant="primary"
                    size="md"
                    className="w-full"
                    onClick={() => handleOpenQuoteModal(request.id)}
                  >
                    <Send size={16} /> {t('availableJobs.submitQuote')}
                  </Button>
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* Quote Submission Modal */}
      <Modal
        isOpen={!!quoteModalRequestId}
        onClose={() => setQuoteModalRequestId(null)}
        title={t('availableJobs.submitYourQuote')}
        size="lg"
      >
        {quoteModalRequest && (
          <form onSubmit={handleSubmitQuote} className="space-y-5">
            {/* Request summary */}
            <div className="bg-gray-50 dark:bg-gray-700/50 rounded-lg p-4">
              <p className="text-sm font-medium text-gray-900 dark:text-white">{quoteModalRequest.titleKey ? t(quoteModalRequest.titleKey) : quoteModalRequest.title}</p>
              <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">{quoteModalRequest.address}</p>
              <div className="mt-2 flex items-center gap-1 text-xs text-gray-500 dark:text-gray-400">
                <DollarSign size={12} />
                {t('availableJobs.parentBudget')} <span className="font-medium text-gray-700 dark:text-gray-300">{formatCurrency(quoteModalRequest.estimatedAmount)}</span>
              </div>
            </div>

            {/* ── Cost Breakdown ── */}
            <div>
              <h4 className="text-sm font-semibold text-gray-800 dark:text-gray-200 mb-3 flex items-center gap-2">
                <DollarSign size={15} className="text-primary-500" />
                {t('quote.costBreakdown')}
              </h4>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1.5">
                    {t('quote.laborCost')}
                  </label>
                  <div className="relative">
                    <DollarSign className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />
                    <input
                      type="number"
                      min="0"
                      step="0.01"
                      required
                      value={quoteLaborCost}
                      onChange={(e) => setQuoteLaborCost(e.target.value)}
                      placeholder="0.00"
                      className={`${inputClass} pl-10`}
                    />
                  </div>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1.5">
                    {t('quote.materialsCost')}
                  </label>
                  <div className="relative">
                    <DollarSign className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />
                    <input
                      type="number"
                      min="0"
                      step="0.01"
                      value={quoteMaterialsCost}
                      onChange={(e) => setQuoteMaterialsCost(e.target.value)}
                      placeholder="0.00"
                      className={`${inputClass} pl-10`}
                    />
                  </div>
                </div>
              </div>

              {/* Total */}
              {(quoteLaborCost || quoteMaterialsCost) && (
                <div className="mt-3 flex items-center justify-between bg-gray-50 dark:bg-gray-700/50 rounded-lg px-4 py-2.5">
                  <span className="text-sm font-medium text-gray-600 dark:text-gray-400">{t('quote.totalAmount')}</span>
                  <span className="text-lg font-bold text-gray-900 dark:text-white">{formatCurrency(totalQuoteAmount)}</span>
                </div>
              )}
            </div>

            {/* ── Materials Description ── */}
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1.5 flex items-center gap-2">
                <Package size={14} className="text-gray-400" />
                {t('quote.materialsDescription')}
              </label>
              <input
                type="text"
                value={quoteMaterialsDesc}
                onChange={(e) => setQuoteMaterialsDesc(e.target.value)}
                placeholder={t('quote.materialsPlaceholder')}
                className={inputClass}
              />
            </div>

            {/* ── Duration & Start Date ── */}
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1.5 flex items-center gap-2">
                  <Clock size={14} className="text-gray-400" />
                  {t('availableJobs.estimatedDuration')}
                </label>
                <select
                  value={quoteDuration}
                  onChange={(e) => setQuoteDuration(e.target.value)}
                  className={`${inputClass} appearance-none`}
                >
                  {DURATION_OPTION_KEYS.map((d) => (
                    <option key={d} value={d}>{t(d)}</option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1.5 flex items-center gap-2">
                  <Calendar size={14} className="text-gray-400" />
                  {t('quote.proposedStartDate')}
                </label>
                <input
                  type="date"
                  value={quoteStartDate}
                  onChange={(e) => setQuoteStartDate(e.target.value)}
                  className={inputClass}
                />
              </div>
            </div>

            {/* ── Warranty & Payment Schedule ── */}
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1.5 flex items-center gap-2">
                  <Shield size={14} className="text-gray-400" />
                  {t('quote.warranty')}
                </label>
                <select
                  value={quoteWarranty}
                  onChange={(e) => setQuoteWarranty(Number(e.target.value))}
                  className={`${inputClass} appearance-none`}
                >
                  {WARRANTY_OPTIONS.map((days) => (
                    <option key={days} value={days}>{days} {t('quote.days')}</option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1.5 flex items-center gap-2">
                  <Wrench size={14} className="text-gray-400" />
                  {t('quote.paymentSchedule')}
                </label>
                <select
                  value={quotePaymentSchedule}
                  onChange={(e) => setQuotePaymentSchedule(e.target.value as typeof quotePaymentSchedule)}
                  className={`${inputClass} appearance-none`}
                >
                  {PAYMENT_SCHEDULE_KEYS.map((key) => (
                    <option key={key} value={key}>{t(`quote.paySchedule.${key}`)}</option>
                  ))}
                </select>
              </div>
            </div>

            {/* ── Scope & Notes ── */}
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1.5">
                {t('availableJobs.scopeNotes')}
              </label>
              <textarea
                required
                value={quoteNotes}
                onChange={(e) => setQuoteNotes(e.target.value)}
                placeholder={t('availableJobs.scopePlaceholder')}
                rows={3}
                className={`${inputClass} resize-none`}
              />
            </div>

            {/* Price comparison hint */}
            {totalQuoteAmount > 0 && quoteModalRequest && (
              <div className={`rounded-lg p-3 text-sm ${
                totalQuoteAmount <= quoteModalRequest.estimatedAmount
                  ? 'bg-green-50 dark:bg-green-900/20 text-green-700 dark:text-green-400'
                  : 'bg-amber-50 dark:bg-amber-900/20 text-amber-700 dark:text-amber-400'
              }`}>
                {totalQuoteAmount <= quoteModalRequest.estimatedAmount
                  ? <span className="flex items-center gap-1.5"><CheckCircle size={14} /> {t('availableJobs.withinBudget')}</span>
                  : <span className="flex items-center gap-1.5"><DollarSign size={14} /> {t('availableJobs.exceedsBudget')} {formatCurrency(totalQuoteAmount - quoteModalRequest.estimatedAmount)}</span>
                }
              </div>
            )}

            <div className="flex justify-end gap-3 pt-2">
              <Button variant="secondary" type="button" onClick={() => setQuoteModalRequestId(null)}>{t('common.cancel')}</Button>
              <Button type="submit" isLoading={submitting}>
                <Send size={16} /> {t('availableJobs.submitQuote')}
              </Button>
            </div>
          </form>
        )}
      </Modal>
    </div>
  );
};

export default AvailableJobs;
