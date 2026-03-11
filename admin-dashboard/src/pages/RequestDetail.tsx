import { useState, useMemo, useRef, useCallback } from 'react';
import { Link, useParams } from 'react-router-dom';
import {
  ArrowLeft, MapPin, Calendar, User, Wrench, DollarSign,
  Image, FileText, CreditCard, Upload, CheckCircle, XCircle,
  Clock, MessageSquareQuote, Shield, X, Paperclip, File,
  ChevronLeft, ChevronRight, Download, ZoomIn, ZoomOut,
  Package, Star,
} from 'lucide-react';
import type { EvidenceFile } from '../types';
import Card, { CardHeader } from '../components/UI/Card';
import Button from '../components/UI/Button';
import Modal from '../components/UI/Modal';
import StatusTimeline from '../components/UI/StatusTimeline';
import { useAuth } from '../hooks/useAuth';
import { useLanguage } from '../hooks/useLanguage';
import { useRequests } from '../hooks/useRequests';
import {
  REQUEST_STATUS_COLORS, REQUEST_STATUS_LABELS, CATEGORY_COLORS,
  PLATFORM_FEE_PERCENT,
} from '../utils/constants';
import { formatCurrency, formatDate, calculatePlatformFee } from '../utils/helpers';
import { generateContractDocument } from '../utils/contractGenerator';

const TIMELINE_STEP_KEYS = ['timeline.pending', 'timeline.quotes', 'timeline.contracted', 'timeline.inProgress', 'timeline.sessionSummary', 'timeline.completed', 'timeline.paid'];

const STATUS_TO_STEP: Record<string, number> = {
  pending: 0,
  quoted: 1,
  contracted: 2,
  in_progress: 3,
  evidence_submitted: 4,
  completed: 5,
  paid: 6,
  cancelled: -1,
};

export default function RequestDetail() {
  const { id } = useParams<{ id: string }>();
  const { user } = useAuth();
  const { language, t } = useLanguage();
  const { requests: allRequests, updateRequest } = useRequests();
  const [isPaymentModalOpen, setIsPaymentModalOpen] = useState(false);
  const [isEvidenceModalOpen, setIsEvidenceModalOpen] = useState(false);
  const [paymentMethod, setPaymentMethod] = useState('credit_card');
  const [evidenceNotes, setEvidenceNotes] = useState('');
  const [evidenceFiles, setEvidenceFiles] = useState<EvidenceFile[]>([]);
  const [isDragging, setIsDragging] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [approvedQuoteId, setApprovedQuoteId] = useState<string | null>(null);
  const [isReviewModalOpen, setIsReviewModalOpen] = useState(false);
  const [reviewRating, setReviewRating] = useState(0);
  const [reviewComment, setReviewComment] = useState('');

  // Preview lightbox state
  const [previewItem, setPreviewItem] = useState<{ type: 'image' | 'document'; src: string; name: string } | null>(null);
  const [previewIndex, setPreviewIndex] = useState(0);
  const [zoomLevel, setZoomLevel] = useState(1);

  const processFiles = useCallback((fileList: FileList) => {
    Array.from(fileList).forEach((file) => {
      const reader = new FileReader();
      reader.onload = () => {
        setEvidenceFiles((prev) => [
          ...prev,
          { name: file.name, type: file.type, dataUrl: reader.result as string },
        ]);
      };
      reader.readAsDataURL(file);
    });
  }, []);

  const handleDrop = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
    if (e.dataTransfer.files.length) processFiles(e.dataTransfer.files);
  }, [processFiles]);

  const removeFile = (index: number) => {
    setEvidenceFiles((prev) => prev.filter((_, i) => i !== index));
  };

  const request = useMemo(() => allRequests.find((r) => r.id === id), [allRequests, id]);

  if (!request) {
    return (
      <div className="space-y-6">
        <Link to="/requests" className="inline-flex items-center text-sm text-gray-500 dark:text-gray-400 hover:text-gray-700 dark:hover:text-gray-200">
          <ArrowLeft className="w-4 h-4 mr-1" /> {t('requestDetail.backToRequests')}
        </Link>
        <Card>
          <div className="p-12 text-center">
            <FileText className="w-12 h-12 text-gray-300 dark:text-gray-600 mx-auto mb-4" />
            <h3 className="text-lg font-medium text-gray-900 dark:text-white mb-1">{t('requestDetail.notFound')}</h3>
            <p className="text-sm text-gray-500 dark:text-gray-400">{t('requestDetail.notFoundDesc')}</p>
          </div>
        </Card>
      </div>
    );
  }

  const isParent = user?.role === 'parent';
  const isProvider = user?.role === 'provider';
  const isCancelled = request.status === 'cancelled';
  const isPaid = request.status === 'paid';
  const currentStep = STATUS_TO_STEP[request.status] ?? 0;

  const showEvidenceSection = ['evidence_submitted', 'completed', 'paid'].includes(request.status) && request.sessionSummary;
  const showApprovePayButton = request.status === 'evidence_submitted' && isParent;
  const showPaymentSection = ['completed', 'paid'].includes(request.status) && request.payment;
  const showSubmitEvidenceButton = ['contracted', 'in_progress'].includes(request.status) && isProvider;
  const showQuotesSection = request.quotes && request.quotes.length > 0;
  const canApproveQuotes = ['pending', 'quoted'].includes(request.status) && isParent;
  const canLeaveReview = isPaid && !request.review && isParent;

  // Find the approved quote for contract display
  const effectiveApprovedId = approvedQuoteId || request.approvedQuoteId;
  const approvedQuote = effectiveApprovedId
    ? request.quotes?.find((q) => q.id === effectiveApprovedId)
    : null;
  const showContractCard = approvedQuote && !['pending', 'quoted'].includes(request.status);

  // Determine the contract amount for payment
  const contractAmount = approvedQuote?.amount || request.estimatedAmount;

  const infoItems = [
    { icon: User, color: 'bg-blue-50 dark:bg-blue-900/20', iconColor: 'text-blue-600 dark:text-blue-400', label: t('requestDetail.parent'), value: request.parentName },
    { icon: Wrench, color: 'bg-orange-50 dark:bg-orange-900/20', iconColor: 'text-orange-600 dark:text-orange-400', label: t('requestDetail.provider'), value: request.providerName || t('requestDetail.awaitingQuotes') },
    { icon: MapPin, color: 'bg-green-50 dark:bg-green-900/20', iconColor: 'text-green-600 dark:text-green-400', label: t('requestDetail.address'), value: request.address },
    { icon: Calendar, color: 'bg-purple-50 dark:bg-purple-900/20', iconColor: 'text-purple-600 dark:text-purple-400', label: t('requestDetail.scheduledDate'), value: request.scheduledDate ? formatDate(request.scheduledDate, language) : t('table.notScheduled') },
    { icon: Calendar, color: 'bg-gray-100 dark:bg-gray-700', iconColor: 'text-gray-600 dark:text-gray-400', label: t('requestDetail.createdDate'), value: formatDate(request.createdAt, language) },
    { icon: DollarSign, color: 'bg-emerald-50 dark:bg-emerald-900/20', iconColor: 'text-emerald-600 dark:text-emerald-400', label: t('requestDetail.parentBudget'), value: formatCurrency(request.estimatedAmount) },
  ];

  return (
    <div className="space-y-6">
      {/* Back Button */}
      <Link to={isProvider ? '/my-jobs' : '/requests'} className="inline-flex items-center text-sm text-gray-500 dark:text-gray-400 hover:text-gray-700 dark:hover:text-gray-200">
        <ArrowLeft className="w-4 h-4 mr-1" /> {t('requestDetail.back')}
      </Link>

      {/* Paid Success Banner */}
      {isPaid && (
        <div className="flex items-center gap-3 bg-emerald-50 dark:bg-emerald-900/20 border border-emerald-200 dark:border-emerald-700 rounded-xl px-5 py-4">
          <CheckCircle className="w-6 h-6 text-emerald-600 dark:text-emerald-400 flex-shrink-0" />
          <p className="text-sm font-medium text-emerald-800 dark:text-emerald-300">
            {t('requestDetail.completedAndPaid')}
          </p>
        </div>
      )}

      {/* Cancelled Banner */}
      {isCancelled && (
        <div className="flex items-center gap-3 bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-700 rounded-xl px-5 py-4">
          <XCircle className="w-6 h-6 text-red-600 dark:text-red-400 flex-shrink-0" />
          <p className="text-sm font-medium text-red-800 dark:text-red-300">
            {t('requestDetail.cancelled')}
          </p>
        </div>
      )}

      {/* Approved Quote Notification (just approved) */}
      {approvedQuoteId && (
        <div className="flex items-center gap-3 bg-teal-50 dark:bg-teal-900/20 border border-teal-200 dark:border-teal-700 rounded-xl px-5 py-4">
          <Shield className="w-6 h-6 text-teal-600 dark:text-teal-400 flex-shrink-0" />
          <p className="text-sm font-medium text-teal-800 dark:text-teal-300">
            {t('requestDetail.quoteApproved')}
          </p>
        </div>
      )}

      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h2 className="text-2xl font-bold text-gray-900 dark:text-white">{request.titleKey ? t(request.titleKey) : request.title}</h2>
          <div className="mt-2 flex flex-wrap items-center gap-2">
            <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${REQUEST_STATUS_COLORS[approvedQuoteId ? 'contracted' : request.status]}`}>
              {approvedQuoteId ? t('status.contracted') : t(`status.${request.status}`)}
            </span>
            <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium capitalize ${CATEGORY_COLORS[request.category]}`}>
              {t(`category.${request.category}`)}
            </span>
          </div>
        </div>
        <div className="flex gap-3">
          {showApprovePayButton && (
            <Button onClick={() => setIsPaymentModalOpen(true)}>
              <CheckCircle size={16} /> {t('requestDetail.approveAndPay')}
            </Button>
          )}
          {showSubmitEvidenceButton && (
            <Button onClick={() => setIsEvidenceModalOpen(true)}>
              <Upload size={16} /> {t('requestDetail.submitEvidence')}
            </Button>
          )}
        </div>
      </div>

      {/* Status Timeline */}
      {!isCancelled && (
        <Card>
          <CardHeader title={t('requestDetail.progress')} />
          <StatusTimeline steps={TIMELINE_STEP_KEYS.map(k => t(k))} currentStep={approvedQuoteId ? 2 : currentStep} />
        </Card>
      )}

      {/* Description */}
      <Card>
        <CardHeader title={t('requestDetail.description')} />
        <p className="text-gray-700 dark:text-gray-300">{request.descriptionKey ? t(request.descriptionKey) : request.description}</p>
      </Card>

      {/* Consolidated Info Card */}
      <Card>
        <CardHeader title={t('requestDetail.requestDetails')} />
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-0">
          {infoItems.map((item, i) => (
            <div
              key={i}
              className={`flex items-start gap-3 p-4 ${
                i < infoItems.length - 1 ? 'border-b md:border-b lg:border-b-0' : ''
              } ${
                i % 3 !== 2 ? 'lg:border-r' : ''
              } ${
                i % 2 !== 1 ? 'md:border-r lg:border-r-0' : 'md:border-r-0'
              } ${
                i < infoItems.length - 2 ? 'md:border-b lg:border-b-0' : ''
              } ${
                i < infoItems.length - 3 ? 'lg:border-b' : ''
              } border-gray-100 dark:border-gray-700`}
            >
              <div className={`p-2 rounded-lg ${item.color} flex-shrink-0`}>
                <item.icon className={`w-5 h-5 ${item.iconColor}`} />
              </div>
              <div className="min-w-0">
                <p className="text-xs text-gray-500 dark:text-gray-400 mb-0.5">{item.label}</p>
                <p className="font-medium text-gray-900 dark:text-white text-sm">{item.value}</p>
              </div>
            </div>
          ))}
        </div>
      </Card>

      {/* Approved Contract Card */}
      {showContractCard && approvedQuote && (
        <Card>
          <div className="flex items-center gap-2 mb-4">
            <div className="p-2 rounded-lg bg-teal-50 dark:bg-teal-900/20">
              <Shield className="w-5 h-5 text-teal-600 dark:text-teal-400" />
            </div>
            <div>
              <h3 className="font-semibold text-gray-900 dark:text-white">{t('requestDetail.approvedContract')}</h3>
              <p className="text-xs text-gray-500 dark:text-gray-400">{t('requestDetail.contractSubtitle')}</p>
            </div>
          </div>
          <div className="bg-teal-50/50 dark:bg-teal-900/10 border border-teal-100 dark:border-teal-800 rounded-lg p-4 space-y-3">
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
              <div>
                <p className="text-xs text-gray-500 dark:text-gray-400">{t('requestDetail.provider')}</p>
                <p className="text-sm font-medium text-gray-900 dark:text-white">{approvedQuote.providerName}</p>
              </div>
              <div>
                <p className="text-xs text-gray-500 dark:text-gray-400">{t('requestDetail.agreedAmount')}</p>
                <p className="text-sm font-semibold text-teal-700 dark:text-teal-400">{formatCurrency(approvedQuote.amount)}</p>
                <p className="text-[11px] text-gray-400 dark:text-gray-500">
                  {t('quote.laborCost')}: {formatCurrency(approvedQuote.laborCost)} · {t('quote.materialsCost')}: {formatCurrency(approvedQuote.materialsCost)}
                </p>
              </div>
              <div>
                <p className="text-xs text-gray-500 dark:text-gray-400">{t('requestDetail.estimatedDuration')}</p>
                <p className="text-sm font-medium text-gray-900 dark:text-white">{approvedQuote.estimatedDuration}</p>
              </div>
              <div>
                <p className="text-xs text-gray-500 dark:text-gray-400">{t('quote.warranty')}</p>
                <p className="text-sm font-medium text-gray-900 dark:text-white">{approvedQuote.warrantyDays} {t('quote.days')}</p>
              </div>
            </div>
            {approvedQuote.materialsDescription && (
              <div>
                <p className="text-xs text-gray-500 dark:text-gray-400">{t('quote.materialsDescription')}</p>
                <p className="text-sm text-gray-700 dark:text-gray-300 mt-0.5">{approvedQuote.materialsDescription}</p>
              </div>
            )}
            <div>
              <p className="text-xs text-gray-500 dark:text-gray-400">{t('requestDetail.scopeOfWork')}</p>
              <p className="text-sm text-gray-700 dark:text-gray-300 mt-0.5">{approvedQuote.notes}</p>
            </div>
            <div className="flex flex-wrap gap-3 text-xs text-gray-500 dark:text-gray-400">
              {approvedQuote.proposedStartDate && (
                <span className="flex items-center gap-1"><Calendar size={12} /> {t('quote.starts')}: {formatDate(approvedQuote.proposedStartDate, language)}</span>
              )}
              <span className="flex items-center gap-1"><CreditCard size={12} /> {t(`quote.paySchedule.${approvedQuote.paymentSchedule}`)}</span>
            </div>
            <div className="flex items-center justify-between pt-2">
              <p className="text-xs text-gray-400 dark:text-gray-500">
                {t('requestDetail.contractedOn')} {formatDate(approvedQuote.submittedAt, language)}
              </p>
              <Button
                size="sm"
                variant="secondary"
                onClick={() => generateContractDocument(request, approvedQuote, language, t)}
              >
                <Download size={14} /> {t('contracts.download')}
              </Button>
            </div>
          </div>
        </Card>
      )}

      {/* Quotes Section */}
      {showQuotesSection && (
        <Card>
          <CardHeader
            title={t('requestDetail.quotes')}
            subtitle={`${request.quotes!.length} ${request.quotes!.length !== 1 ? t('requestDetail.quotesReceived') : t('requestDetail.quoteReceived')}`}
          />
          <div className="space-y-4">
            {canApproveQuotes && (
              <div className="bg-blue-50 dark:bg-blue-900/20 border border-blue-100 dark:border-blue-800 rounded-lg p-3">
                <p className="text-sm text-blue-700 dark:text-blue-400">
                  {t('requestDetail.reviewQuotes')}
                </p>
              </div>
            )}

            {request.quotes!.map((quote) => {
              const isUnderBudget = quote.amount <= request.estimatedAmount;
              const isApproved = effectiveApprovedId === quote.id;
              const isOwnQuote = isProvider && user?.id === quote.providerId;

              return (
                <div
                  key={quote.id}
                  className={`border rounded-xl p-4 transition-all ${
                    isApproved
                      ? 'border-teal-300 dark:border-teal-600 bg-teal-50/50 dark:bg-teal-900/10 ring-1 ring-teal-200 dark:ring-teal-700'
                      : 'border-gray-200 dark:border-gray-700'
                  }`}
                >
                  {/* Header row: name, badges, approve button */}
                  <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-3">
                    <div className="flex items-center gap-2 flex-wrap">
                      <span className="font-medium text-gray-900 dark:text-white">{quote.providerName}</span>
                      {isApproved && (
                        <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-xs font-medium bg-teal-100 text-teal-700 dark:bg-teal-900/30 dark:text-teal-400">
                          <CheckCircle size={12} /> {t('requestDetail.approved')}
                        </span>
                      )}
                      {isOwnQuote && !isApproved && (
                        <span className="inline-flex items-center px-2 py-0.5 rounded-full text-xs font-medium bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-400">
                          {t('requestDetail.yourQuote')}
                        </span>
                      )}
                    </div>
                    {canApproveQuotes && !approvedQuoteId && (
                      <div className="flex-shrink-0">
                        <Button
                          size="sm"
                          onClick={() => {
                            setApprovedQuoteId(quote.id);
                            updateRequest(request.id, {
                              approvedQuoteId: quote.id,
                              providerId: quote.providerId,
                              providerName: quote.providerName,
                              status: 'contracted',
                              updatedAt: new Date().toISOString(),
                            });
                          }}
                        >
                          <CheckCircle size={14} /> {t('requestDetail.approve')}
                        </Button>
                      </div>
                    )}
                  </div>

                  {/* Cost breakdown */}
                  <div className="grid grid-cols-3 gap-3 mt-3 pt-3 border-t border-gray-100 dark:border-gray-700">
                    <div className="bg-gray-50 dark:bg-gray-700/50 rounded-lg px-3 py-2">
                      <p className="text-[11px] text-gray-500 dark:text-gray-400 uppercase tracking-wide">{t('quote.laborCost')}</p>
                      <p className="text-sm font-semibold text-gray-900 dark:text-white">{formatCurrency(quote.laborCost)}</p>
                    </div>
                    <div className="bg-gray-50 dark:bg-gray-700/50 rounded-lg px-3 py-2">
                      <p className="text-[11px] text-gray-500 dark:text-gray-400 uppercase tracking-wide">{t('quote.materialsCost')}</p>
                      <p className="text-sm font-semibold text-gray-900 dark:text-white">{formatCurrency(quote.materialsCost)}</p>
                    </div>
                    <div className={`rounded-lg px-3 py-2 ${isUnderBudget ? 'bg-green-50 dark:bg-green-900/20' : 'bg-amber-50 dark:bg-amber-900/20'}`}>
                      <p className="text-[11px] text-gray-500 dark:text-gray-400 uppercase tracking-wide">{t('quote.totalAmount')}</p>
                      <p className={`text-sm font-bold ${isUnderBudget ? 'text-green-700 dark:text-green-400' : 'text-amber-700 dark:text-amber-400'}`}>{formatCurrency(quote.amount)}</p>
                    </div>
                  </div>

                  {/* Materials description */}
                  {quote.materialsDescription && (
                    <div className="mt-2 flex items-start gap-2 text-sm">
                      <Package size={14} className="text-gray-400 mt-0.5 flex-shrink-0" />
                      <p className="text-gray-600 dark:text-gray-400">{quote.materialsDescription}</p>
                    </div>
                  )}

                  {/* Details row */}
                  <div className="flex flex-wrap items-center gap-x-4 gap-y-1 mt-2 text-xs text-gray-500 dark:text-gray-400">
                    <span className="flex items-center gap-1">
                      <Clock size={12} /> {quote.estimatedDuration}
                    </span>
                    {quote.proposedStartDate && (
                      <span className="flex items-center gap-1">
                        <Calendar size={12} /> {t('quote.starts')}: {formatDate(quote.proposedStartDate, language)}
                      </span>
                    )}
                    <span className="flex items-center gap-1">
                      <Shield size={12} /> {quote.warrantyDays} {t('quote.daysWarranty')}
                    </span>
                    <span className="flex items-center gap-1">
                      <CreditCard size={12} /> {t(`quote.paySchedule.${quote.paymentSchedule}`)}
                    </span>
                  </div>

                  {/* Scope notes */}
                  <p className="text-sm text-gray-600 dark:text-gray-400 mt-2">{quote.notes}</p>

                  <p className="text-xs text-gray-400 dark:text-gray-500 mt-2">
                    {t('requestDetail.submittedOn')} {formatDate(quote.submittedAt, language)}
                  </p>
                </div>
              );
            })}
          </div>
        </Card>
      )}

      {/* Awaiting Quotes State */}
      {request.status === 'pending' && (!request.quotes || request.quotes.length === 0) && (
        <Card>
          <div className="py-10 text-center">
            <div className="mx-auto w-14 h-14 rounded-full bg-yellow-50 dark:bg-yellow-900/20 flex items-center justify-center mb-3">
              <MessageSquareQuote className="w-7 h-7 text-yellow-500 dark:text-yellow-400" />
            </div>
            <h3 className="text-sm font-semibold text-gray-900 dark:text-white">{t('requestDetail.awaitingProviderQuotes')}</h3>
            <p className="text-xs text-gray-500 dark:text-gray-400 mt-1 max-w-xs mx-auto">
              {t('requestDetail.awaitingQuotesDesc')}
            </p>
          </div>
        </Card>
      )}

      {/* Evidence Section */}
      {showEvidenceSection && request.sessionSummary && (
        <Card>
          <CardHeader title={t('requestDetail.sessionSummary')} />
          <div className="space-y-4">
            {/* Photos */}
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
              {request.sessionSummary.photos.map((photo, index) => (
                <div
                  key={index}
                  onClick={() => {
                    if (photo.startsWith('data:image/')) {
                      setPreviewItem({ type: 'image', src: photo, name: `Evidence ${index + 1}` });
                      setPreviewIndex(index);
                      setZoomLevel(1);
                    }
                  }}
                  className="bg-gray-50 dark:bg-gray-800 rounded-xl border border-gray-200 dark:border-gray-600 overflow-hidden aspect-square card-hover cursor-pointer relative group"
                >
                  {photo.startsWith('data:image/') ? (
                    <>
                      <img src={photo} alt={`Evidence ${index + 1}`} className="w-full h-full object-cover" />
                      <div className="absolute inset-0 bg-black/0 group-hover:bg-black/30 transition-colors flex items-center justify-center">
                        <ZoomIn className="w-8 h-8 text-white opacity-0 group-hover:opacity-100 transition-opacity" />
                      </div>
                    </>
                  ) : (
                    <div className="w-full h-full flex flex-col items-center justify-center p-4">
                      <Image className="w-10 h-10 text-gray-400 dark:text-gray-500 mb-3" />
                      <p className="text-xs text-gray-500 dark:text-gray-400 text-center truncate w-full">{photo}</p>
                    </div>
                  )}
                </div>
              ))}
            </div>

            {/* Documents / Receipts */}
            {request.sessionSummary.files && request.sessionSummary.files.length > 0 && (
              <div>
                <h4 className="text-sm font-medium text-gray-700 dark:text-gray-300 mb-2 flex items-center gap-2">
                  <Paperclip size={14} /> {t('requestDetail.attachedDocuments')}
                </h4>
                <div className="space-y-2">
                  {request.sessionSummary.files.map((file, index) => (
                    <button
                      key={index}
                      type="button"
                      onClick={() => {
                        setPreviewItem({
                          type: file.type.startsWith('image/') ? 'image' : 'document',
                          src: file.dataUrl,
                          name: file.name,
                        });
                        setZoomLevel(1);
                      }}
                      className="w-full flex items-center gap-3 p-3 rounded-lg border border-gray-200 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors text-left"
                    >
                      <File className="w-5 h-5 text-gray-400 dark:text-gray-500 flex-shrink-0" />
                      <span className="text-sm text-gray-700 dark:text-gray-300 truncate">{file.name}</span>
                      <span className="text-xs text-gray-400 dark:text-gray-500 ml-auto flex-shrink-0">
                        {file.type.split('/').pop()?.toUpperCase()}
                      </span>
                    </button>
                  ))}
                </div>
              </div>
            )}

            {request.sessionSummary.notes && (
              <div>
                <h4 className="text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">{t('requestDetail.notes')}</h4>
                <p className="text-sm text-gray-600 dark:text-gray-400">{request.sessionSummary.notes}</p>
              </div>
            )}
            <p className="text-xs text-gray-400 dark:text-gray-500">
              {t('requestDetail.submittedOn')} {formatDate(request.sessionSummary.submittedAt, language)}
            </p>
          </div>
        </Card>
      )}

      {/* Payment Section */}
      {showPaymentSection && request.payment && (
        <Card>
          <CardHeader title={t('requestDetail.payment')} />
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {[
              { icon: CreditCard, label: t('requestDetail.paymentMethod'), value: request.payment.method },
              { icon: DollarSign, label: t('table.amount'), value: formatCurrency(request.payment.amount) },
              { icon: FileText, label: t('table.transactionId'), value: request.payment.transactionId },
              { icon: Calendar, label: t('requestDetail.paymentDate'), value: formatDate(request.payment.paidAt, language) },
            ].map((item, i) => (
              <div key={i} className="flex items-center gap-3">
                <item.icon className="w-5 h-5 text-gray-400 dark:text-gray-500" />
                <div>
                  <p className="text-sm text-gray-500 dark:text-gray-400">{item.label}</p>
                  <p className="font-medium text-gray-900 dark:text-white">{item.value}</p>
                </div>
              </div>
            ))}
          </div>

          {/* Fee breakdown — visible to contractor and admin only */}
          {!isParent && request.payment.platformFee != null && (
            <div className="mt-4 pt-4 border-t border-gray-100 dark:border-gray-700">
              <p className="text-xs font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wide mb-3">{t('platform.feeBreakdown')}</p>
              <div className="grid grid-cols-3 gap-3">
                <div className="bg-gray-50 dark:bg-gray-700/50 rounded-lg px-3 py-2">
                  <p className="text-[11px] text-gray-500 dark:text-gray-400 uppercase tracking-wide">{t('platform.totalCharged')}</p>
                  <p className="text-sm font-semibold text-gray-900 dark:text-white">{formatCurrency(request.payment.amount)}</p>
                </div>
                <div className="bg-amber-50 dark:bg-amber-900/20 rounded-lg px-3 py-2">
                  <p className="text-[11px] text-gray-500 dark:text-gray-400 uppercase tracking-wide">{t('platform.fee')} ({PLATFORM_FEE_PERCENT}%)</p>
                  <p className="text-sm font-semibold text-amber-700 dark:text-amber-400">{formatCurrency(request.payment.platformFee)}</p>
                </div>
                <div className="bg-green-50 dark:bg-green-900/20 rounded-lg px-3 py-2">
                  <p className="text-[11px] text-gray-500 dark:text-gray-400 uppercase tracking-wide">{t('platform.providerPayout')}</p>
                  <p className="text-sm font-semibold text-green-700 dark:text-green-400">{formatCurrency(request.payment.providerPayout)}</p>
                </div>
              </div>
            </div>
          )}
        </Card>
      )}

      {/* Review Display */}
      {request.review && (
        <Card>
          <CardHeader title={t('review.providerReview')} />
          <div className="space-y-3">
            <div className="flex items-center gap-1">
              {[1, 2, 3, 4, 5].map((star) => (
                <Star
                  key={star}
                  size={22}
                  className={star <= request.review!.rating ? 'text-amber-400 fill-amber-400' : 'text-gray-300 dark:text-gray-600'}
                />
              ))}
              <span className="ml-2 text-sm font-medium text-gray-600 dark:text-gray-400">
                {request.review.rating}/5 {t('review.stars')}
              </span>
            </div>
            <p className="text-gray-700 dark:text-gray-300 leading-relaxed">
              &ldquo;{request.review.comment}&rdquo;
            </p>
            <p className="text-xs text-gray-400 dark:text-gray-500">
              {t('review.submittedOn')} {formatDate(request.review.submittedAt, language)} &mdash; {request.review.submittedBy}
            </p>
          </div>
        </Card>
      )}

      {/* Leave a Review CTA */}
      {canLeaveReview && (
        <div className="bg-gradient-to-r from-amber-50 to-yellow-50 dark:from-amber-900/20 dark:to-yellow-900/20 border border-amber-200 dark:border-amber-700 rounded-xl px-6 py-5 flex items-center justify-between gap-4">
          <div>
            <h3 className="font-semibold text-gray-900 dark:text-white">{t('review.leaveReview')}</h3>
            <p className="text-sm text-gray-600 dark:text-gray-400 mt-0.5">{t('review.howWasService')}</p>
          </div>
          <Button onClick={() => setIsReviewModalOpen(true)}>
            <Star size={16} />
            {t('review.rateExperience')}
          </Button>
        </div>
      )}

      {/* Review Modal */}
      <Modal isOpen={isReviewModalOpen} onClose={() => { setIsReviewModalOpen(false); setReviewRating(0); setReviewComment(''); }} title={t('review.rateExperience')}>
        <form onSubmit={(e) => {
          e.preventDefault();
          if (reviewRating === 0) return;
          updateRequest(request.id, {
            review: {
              rating: reviewRating,
              comment: reviewComment,
              submittedAt: new Date().toISOString(),
              submittedBy: user?.name || '',
            },
          });
          setIsReviewModalOpen(false);
          setReviewRating(0);
          setReviewComment('');
        }} className="space-y-5">
          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-3">{t('review.tapToRate')}</label>
            <div className="flex items-center gap-2 justify-center">
              {[1, 2, 3, 4, 5].map((star) => (
                <button
                  key={star}
                  type="button"
                  onClick={() => setReviewRating(star)}
                  className="p-1 transition-transform hover:scale-110"
                >
                  <Star
                    size={36}
                    className={`transition-colors ${star <= reviewRating ? 'text-amber-400 fill-amber-400' : 'text-gray-300 dark:text-gray-600 hover:text-amber-300'}`}
                  />
                </button>
              ))}
            </div>
            {reviewRating > 0 && (
              <p className="text-center text-sm text-gray-500 dark:text-gray-400 mt-2">
                {reviewRating}/5 {t('review.stars')}
              </p>
            )}
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1.5">{t('review.yourComments')}</label>
            <textarea
              value={reviewComment}
              onChange={(e) => setReviewComment(e.target.value)}
              placeholder={t('review.commentPlaceholder')}
              rows={4}
              className="w-full px-4 py-2.5 text-sm rounded-lg border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-900 text-gray-700 dark:text-gray-300 focus:outline-none focus:ring-2 focus:ring-primary-500 resize-none"
            />
          </div>
          <div className="flex justify-end gap-3 pt-1">
            <Button variant="secondary" type="button" onClick={() => { setIsReviewModalOpen(false); setReviewRating(0); setReviewComment(''); }}>{t('common.cancel')}</Button>
            <Button type="submit" disabled={reviewRating === 0}><Star size={16} /> {t('review.submit')}</Button>
          </div>
        </form>
      </Modal>

      {/* Payment Modal */}
      <Modal isOpen={isPaymentModalOpen} onClose={() => setIsPaymentModalOpen(false)} title={t('requestDetail.approveProcessPayment')}>
        <form onSubmit={(e) => {
          e.preventDefault();
          const fees = calculatePlatformFee(contractAmount, PLATFORM_FEE_PERCENT);
          updateRequest(request.id, {
            status: 'paid',
            finalAmount: contractAmount,
            payment: {
              method: paymentMethod === 'credit_card' ? 'Credit Card' : paymentMethod === 'debit_card' ? 'Debit Card' : 'Bank Transfer',
              paidAt: new Date().toISOString(),
              transactionId: `TXN-${Date.now()}`,
              amount: contractAmount,
              platformFee: fees.platformFee,
              providerPayout: fees.providerPayout,
            },
            updatedAt: new Date().toISOString(),
          });
          setIsPaymentModalOpen(false);
        }} className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1.5">{t('requestDetail.paymentMethod')}</label>
            <select
              value={paymentMethod}
              onChange={(e) => setPaymentMethod(e.target.value)}
              className="w-full px-4 py-2.5 text-sm rounded-lg border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-900 text-gray-700 dark:text-gray-300 focus:outline-none focus:ring-2 focus:ring-primary-500"
            >
              <option value="credit_card">{t('requestDetail.creditCard')}</option>
              <option value="debit_card">{t('requestDetail.debitCard')}</option>
              <option value="bank_transfer">{t('requestDetail.bankTransfer')}</option>
            </select>
          </div>
          <div className="bg-gray-50 dark:bg-gray-700 rounded-lg p-4 flex items-center justify-between">
            <span className="text-sm text-gray-600 dark:text-gray-400">{t('requestDetail.amountToPay')}</span>
            <span className="text-lg font-bold text-gray-900 dark:text-white">{formatCurrency(contractAmount)}</span>
          </div>
          <div className="flex justify-end gap-3 pt-2">
            <Button variant="secondary" type="button" onClick={() => setIsPaymentModalOpen(false)}>{t('common.cancel')}</Button>
            <Button type="submit"><CreditCard size={16} /> {t('requestDetail.confirmPayment')}</Button>
          </div>
        </form>
      </Modal>

      {/* Submit Evidence Modal */}
      <Modal isOpen={isEvidenceModalOpen} onClose={() => { setIsEvidenceModalOpen(false); setEvidenceFiles([]); setEvidenceNotes(''); }} title={t('requestDetail.submitEvidenceTitle')} size="lg">
        <form onSubmit={(e) => {
          e.preventDefault();
          const imageFiles = evidenceFiles.filter((f) => f.type.startsWith('image/'));
          const docFiles = evidenceFiles.filter((f) => !f.type.startsWith('image/'));
          updateRequest(request.id, {
            status: 'evidence_submitted',
            evidence: {
              photos: imageFiles.length > 0 ? imageFiles.map((f) => f.dataUrl) : ['evidence-photo-1.jpg'],
              files: docFiles.length > 0 ? docFiles : undefined,
              notes: evidenceNotes || 'Work completed as described.',
              submittedAt: new Date().toISOString(),
            },
            updatedAt: new Date().toISOString(),
          });
          setEvidenceNotes('');
          setEvidenceFiles([]);
          setIsEvidenceModalOpen(false);
        }} className="space-y-4">
          {/* File Upload Area */}
          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1.5">
              {t('requestDetail.uploadFiles')}
            </label>
            <div
              onDragOver={(e) => { e.preventDefault(); setIsDragging(true); }}
              onDragLeave={() => setIsDragging(false)}
              onDrop={handleDrop}
              onClick={() => fileInputRef.current?.click()}
              className={`relative border-2 border-dashed rounded-xl p-6 text-center cursor-pointer transition-all ${
                isDragging
                  ? 'border-primary-500 bg-primary-50 dark:bg-primary-900/20'
                  : 'border-gray-300 dark:border-gray-600 hover:border-primary-400 hover:bg-gray-50 dark:hover:bg-gray-800'
              }`}
            >
              <input
                ref={fileInputRef}
                type="file"
                multiple
                accept="image/*,.pdf,.doc,.docx,.txt,.xlsx,.csv"
                className="hidden"
                onChange={(e) => { if (e.target.files) processFiles(e.target.files); e.target.value = ''; }}
              />
              <Upload className={`w-8 h-8 mx-auto mb-2 ${isDragging ? 'text-primary-500' : 'text-gray-400 dark:text-gray-500'}`} />
              <p className="text-sm text-gray-600 dark:text-gray-400">
                {t('requestDetail.dragDropFiles')}
              </p>
              <p className="text-xs text-gray-400 dark:text-gray-500 mt-1">
                {t('requestDetail.supportedFormats')}
              </p>
            </div>
          </div>

          {/* File Preview Grid */}
          {evidenceFiles.length > 0 && (
            <div className="space-y-2">
              <p className="text-sm font-medium text-gray-700 dark:text-gray-300">
                {evidenceFiles.length} {evidenceFiles.length === 1 ? t('requestDetail.fileSelected') : t('requestDetail.filesSelected')}
              </p>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                {evidenceFiles.map((file, index) => (
                  <div key={index} className="relative group">
                    {file.type.startsWith('image/') ? (
                      <div className="aspect-square rounded-lg overflow-hidden border border-gray-200 dark:border-gray-600">
                        <img src={file.dataUrl} alt={file.name} className="w-full h-full object-cover" />
                      </div>
                    ) : (
                      <div className="aspect-square rounded-lg border border-gray-200 dark:border-gray-600 bg-gray-50 dark:bg-gray-800 flex flex-col items-center justify-center p-3">
                        <File className="w-8 h-8 text-gray-400 dark:text-gray-500 mb-2" />
                        <p className="text-xs text-gray-500 dark:text-gray-400 text-center truncate w-full">{file.name}</p>
                      </div>
                    )}
                    <button
                      type="button"
                      onClick={(e) => { e.stopPropagation(); removeFile(index); }}
                      className="absolute -top-2 -right-2 w-6 h-6 bg-red-500 text-white rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity shadow-sm"
                    >
                      <X size={14} />
                    </button>
                    <p className="text-xs text-gray-500 dark:text-gray-400 mt-1 truncate">{file.name}</p>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Notes */}
          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1.5">{t('requestDetail.notesLabel')}</label>
            <textarea
              value={evidenceNotes}
              onChange={(e) => setEvidenceNotes(e.target.value)}
              placeholder={t('requestDetail.describeWork')}
              rows={3}
              className="w-full px-4 py-2.5 text-sm rounded-lg border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-900 text-gray-700 dark:text-gray-300 focus:outline-none focus:ring-2 focus:ring-primary-500 resize-none"
            />
          </div>

          <div className="flex justify-end gap-3 pt-2">
            <Button variant="secondary" type="button" onClick={() => { setIsEvidenceModalOpen(false); setEvidenceFiles([]); setEvidenceNotes(''); }}>{t('common.cancel')}</Button>
            <Button type="submit"><Upload size={16} /> {t('requestDetail.submitEvidence')}</Button>
          </div>
        </form>
      </Modal>

      {/* File Preview Lightbox */}
      {previewItem && (
        <div
          className="fixed inset-0 z-[60] flex items-center justify-center bg-black/80 backdrop-blur-sm"
          onClick={() => setPreviewItem(null)}
        >
          {/* Top Bar */}
          <div className="absolute top-0 left-0 right-0 flex items-center justify-between px-4 py-3 bg-gradient-to-b from-black/60 to-transparent z-10" onClick={(e) => e.stopPropagation()}>
            <p className="text-white text-sm font-medium truncate max-w-[50%]">{previewItem.name}</p>
            <div className="flex items-center gap-2">
              {previewItem.type === 'image' && (
                <>
                  <button
                    onClick={() => setZoomLevel((z) => Math.max(0.5, z - 0.25))}
                    className="p-2 rounded-lg bg-white/10 hover:bg-white/20 text-white transition-colors"
                  >
                    <ZoomOut size={18} />
                  </button>
                  <span className="text-white text-xs min-w-[3rem] text-center">{Math.round(zoomLevel * 100)}%</span>
                  <button
                    onClick={() => setZoomLevel((z) => Math.min(3, z + 0.25))}
                    className="p-2 rounded-lg bg-white/10 hover:bg-white/20 text-white transition-colors"
                  >
                    <ZoomIn size={18} />
                  </button>
                </>
              )}
              <a
                href={previewItem.src}
                download={previewItem.name}
                onClick={(e) => e.stopPropagation()}
                className="p-2 rounded-lg bg-white/10 hover:bg-white/20 text-white transition-colors"
              >
                <Download size={18} />
              </a>
              <button
                onClick={() => setPreviewItem(null)}
                className="p-2 rounded-lg bg-white/10 hover:bg-white/20 text-white transition-colors"
              >
                <X size={18} />
              </button>
            </div>
          </div>

          {/* Content */}
          <div className="max-w-[90vw] max-h-[85vh] flex items-center justify-center" onClick={(e) => e.stopPropagation()}>
            {previewItem.type === 'image' ? (
              <img
                src={previewItem.src}
                alt={previewItem.name}
                className="max-h-[85vh] rounded-lg shadow-2xl transition-transform duration-200"
                style={{ transform: `scale(${zoomLevel})` }}
              />
            ) : previewItem.src.startsWith('data:application/pdf') ? (
              <iframe
                src={previewItem.src}
                title={previewItem.name}
                className="w-[80vw] h-[85vh] rounded-lg bg-white"
              />
            ) : (
              <div className="bg-white dark:bg-gray-800 rounded-xl p-8 text-center max-w-md">
                <File className="w-16 h-16 text-gray-400 mx-auto mb-4" />
                <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">{previewItem.name}</h3>
                <p className="text-sm text-gray-500 dark:text-gray-400 mb-4">
                  {t('requestDetail.previewNotAvailable')}
                </p>
                <a
                  href={previewItem.src}
                  download={previewItem.name}
                  className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-primary-600 text-white hover:bg-primary-700 transition-colors text-sm font-medium"
                >
                  <Download size={16} /> {t('requestDetail.downloadFile')}
                </a>
              </div>
            )}
          </div>

          {/* Navigation Arrows (images only) */}
          {previewItem.type === 'image' && request.sessionSummary && request.sessionSummary.photos.filter((p) => p.startsWith('data:image/')).length > 1 && (
            <>
              <button
                className="absolute left-4 top-1/2 -translate-y-1/2 p-3 rounded-full bg-white/10 hover:bg-white/20 text-white transition-colors"
                onClick={(e) => {
                  e.stopPropagation();
                  const images = request.sessionSummary!.photos.filter((p) => p.startsWith('data:image/'));
                  const prev = (previewIndex - 1 + images.length) % images.length;
                  setPreviewIndex(prev);
                  setPreviewItem({ type: 'image', src: images[prev], name: `Evidence ${prev + 1}` });
                  setZoomLevel(1);
                }}
              >
                <ChevronLeft size={24} />
              </button>
              <button
                className="absolute right-4 top-1/2 -translate-y-1/2 p-3 rounded-full bg-white/10 hover:bg-white/20 text-white transition-colors"
                onClick={(e) => {
                  e.stopPropagation();
                  const images = request.sessionSummary!.photos.filter((p) => p.startsWith('data:image/'));
                  const next = (previewIndex + 1) % images.length;
                  setPreviewIndex(next);
                  setPreviewItem({ type: 'image', src: images[next], name: `Evidence ${next + 1}` });
                  setZoomLevel(1);
                }}
              >
                <ChevronRight size={24} />
              </button>
            </>
          )}
        </div>
      )}
    </div>
  );
}
