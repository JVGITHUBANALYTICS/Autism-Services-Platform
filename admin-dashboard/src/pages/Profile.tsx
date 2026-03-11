import { Link } from 'react-router-dom';
import { Mail, MapPin, Calendar, Shield, Edit, Phone, CheckCircle, XCircle, MessageSquare, Settings, AlertTriangle, Clock, Fingerprint, Search, BookOpen, Heart, FileSignature, ShieldCheck, GraduationCap, Users, StickyNote, CreditCard, Plus } from 'lucide-react';
import Card from '../components/UI/Card';
import Button from '../components/UI/Button';
import { useAuth } from '../hooks/useAuth';
import { useLanguage } from '../hooks/useLanguage';
import { getInitials, formatDate } from '../utils/helpers';
import { mockUsers } from '../data/mockUsers';
import { CATEGORY_COLORS } from '../utils/constants';

export default function Profile() {
  const { user } = useAuth();
  const { language, t } = useLanguage();
  const fullUser = mockUsers.find(u => u.id === user?.id);

  return (
    <div className="space-y-6 max-w-4xl">
      <div>
        <h2 className="text-2xl font-bold text-gray-900 dark:text-white">{t('profile.title')}</h2>
        <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">
          {t('profile.subtitle')}
        </p>
      </div>

      {/* Profile Header Card */}
      <Card>
        <div className="flex flex-col sm:flex-row items-center gap-6">
          <div className="w-24 h-24 rounded-full bg-primary-600 flex items-center justify-center text-white text-3xl font-bold">
            {user ? getInitials(user.name) : 'U'}
          </div>
          <div className="text-center sm:text-left flex-1">
            <h3 className="text-xl font-bold text-gray-900 dark:text-white">
              {user?.name || 'User'}
            </h3>
            <p className="text-gray-500 dark:text-gray-400">{user?.email}</p>
            <div className="flex flex-wrap items-center justify-center sm:justify-start gap-3 mt-3">
              <span className="inline-flex items-center gap-1.5 text-sm text-gray-600 dark:text-gray-400">
                <Shield size={14} />
                <span className="capitalize">{user?.role ? t(`users.${user.role}`) : 'User'}</span>
              </span>
              <span className="inline-flex items-center gap-1.5 text-sm text-gray-600 dark:text-gray-400">
                <MapPin size={14} />
                {t('profile.location')}
              </span>
              <span className="inline-flex items-center gap-1.5 text-sm text-gray-600 dark:text-gray-400">
                <Calendar size={14} />
                {t('profile.joined')}
              </span>
            </div>
          </div>
          <Button variant="secondary" size="sm">
            <Edit size={16} />
            {t('profile.editProfile')}
          </Button>
        </div>
      </Card>

      {/* Info Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* About */}
        <Card>
          <h4 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">{t('profile.about')}</h4>
          <p className="text-sm text-gray-600 dark:text-gray-400 leading-relaxed">
            {t('profile.bio')}
          </p>
          <div className="mt-6 space-y-3">
            <div className="flex items-center gap-3 text-sm">
              <Mail size={16} className="text-gray-400" />
              <span className="text-gray-700 dark:text-gray-300">{user?.email}</span>
            </div>
            <div className="flex items-center gap-3 text-sm">
              <MapPin size={16} className="text-gray-400" />
              <span className="text-gray-700 dark:text-gray-300">{t('profile.locationFull')}</span>
            </div>
            <div className="flex items-center gap-3 text-sm">
              <Calendar size={16} className="text-gray-400" />
              <span className="text-gray-700 dark:text-gray-300">{t('profile.joinedFull')}</span>
            </div>
          </div>
        </Card>

        {/* Stats */}
        <Card>
          <h4 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">{t('profile.statistics')}</h4>
          <div className="grid grid-cols-2 gap-4">
            {(user?.role === 'parent' ? [
              { label: t('profile.sessionRequests'), value: '7' },
              { label: t('profile.completedSessions'), value: '4' },
              { label: t('profile.totalSpent'), value: '$650' },
              { label: t('profile.activeProviders'), value: '3' },
            ] : user?.role === 'provider' ? [
              { label: t('profile.sessionsDelivered'), value: '12' },
              { label: t('profile.activeClients'), value: '5' },
              { label: t('profile.totalEarned'), value: '$1,840' },
              { label: t('profile.avgRating'), value: '4.9' },
            ] : [
              { label: t('profile.totalSessions'), value: '87' },
              { label: t('profile.activeUsers'), value: '32' },
              { label: t('profile.platformRevenue'), value: '$8,240' },
              { label: t('profile.avgSessionCost'), value: '$125' },
            ]).map((stat) => (
              <div
                key={stat.label}
                className="text-center p-4 rounded-xl bg-gray-50 dark:bg-gray-700/50"
              >
                <p className="text-2xl font-bold text-gray-900 dark:text-white">{stat.value}</p>
                <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">{stat.label}</p>
              </div>
            ))}
          </div>
        </Card>
      </div>

      {/* My Children (parents only) */}
      {fullUser?.role === 'parent' && (() => {
        const parent = fullUser as any;
        const children = parent.children ?? [];
        const conditionColors: Record<string, string> = {
          autism_spectrum: 'bg-blue-100 text-blue-800 dark:bg-blue-900/30 dark:text-blue-400',
          adhd: 'bg-amber-100 text-amber-800 dark:bg-amber-900/30 dark:text-amber-400',
          learning_disability: 'bg-purple-100 text-purple-800 dark:bg-purple-900/30 dark:text-purple-400',
          speech_language_delay: 'bg-teal-100 text-teal-800 dark:bg-teal-900/30 dark:text-teal-400',
          sensory_processing: 'bg-pink-100 text-pink-800 dark:bg-pink-900/30 dark:text-pink-400',
          down_syndrome: 'bg-indigo-100 text-indigo-800 dark:bg-indigo-900/30 dark:text-indigo-400',
          developmental_delay: 'bg-orange-100 text-orange-800 dark:bg-orange-900/30 dark:text-orange-400',
        };
        return (
          <Card>
            <div className="flex items-center gap-2 mb-1">
              <Users size={20} className="text-primary-600 dark:text-primary-400" />
              <h4 className="text-lg font-semibold text-gray-900 dark:text-white">{t('profile.myChildren')}</h4>
            </div>
            <p className="text-sm text-gray-500 dark:text-gray-400 mb-3">{t('profile.myChildrenDesc')}</p>
            <div className="flex items-start gap-2 p-2.5 rounded-lg bg-blue-50 dark:bg-blue-900/10 border border-blue-200 dark:border-blue-800 mb-4">
              <ShieldCheck size={14} className="text-blue-600 dark:text-blue-400 mt-0.5 flex-shrink-0" />
              <p className="text-[11px] text-blue-700 dark:text-blue-400 leading-relaxed">
                {t('profile.coppaNotice')}{' '}
                <Link to="/privacy" className="underline font-medium">{t('profile.coppaLink')}</Link>
              </p>
            </div>
            {children.length === 0 ? (
              <p className="text-sm text-gray-400 dark:text-gray-500 italic">{t('profile.noChildren')}</p>
            ) : (
              <div className="space-y-4">
                {children.map((child: any) => (
                  <div key={child.id} className="p-4 rounded-xl border border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-800/50">
                    <div className="flex items-center justify-between mb-2">
                      <h5 className="text-base font-semibold text-gray-900 dark:text-white">{child.name}</h5>
                      <span className="text-sm text-gray-500 dark:text-gray-400">
                        {t('profile.childAge').replace('{age}', String(child.age))}
                      </span>
                    </div>
                    <div className="flex flex-wrap gap-2 mb-2">
                      {child.conditions.map((cond: string) => (
                        <span
                          key={cond}
                          className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${conditionColors[cond] || 'bg-gray-100 text-gray-800 dark:bg-gray-900/30 dark:text-gray-400'}`}
                        >
                          {t('condition.' + cond)}
                        </span>
                      ))}
                    </div>
                    {child.notes && (
                      <div className="flex items-start gap-2 mt-2 text-sm text-gray-600 dark:text-gray-400">
                        <StickyNote size={14} className="text-gray-400 mt-0.5 flex-shrink-0" />
                        <span>{child.notes}</span>
                      </div>
                    )}
                  </div>
                ))}
              </div>
            )}
          </Card>
        );
      })()}

      {/* Payment Method on File (parents only) */}
      {fullUser?.role === 'parent' && (() => {
        const parent = fullUser as any;
        const paymentMethods = parent.paymentMethods ?? [];
        const now = new Date();
        const currentMonth = now.getMonth() + 1;
        const currentYear = now.getFullYear();

        const isExpired = (month: number, year: number) =>
          year < currentYear || (year === currentYear && month < currentMonth);

        const brandLabels: Record<string, string> = {
          visa: 'Visa',
          mastercard: 'Mastercard',
          amex: 'American Express',
          discover: 'Discover',
        };

        return (
          <Card>
            <div className="flex items-center gap-2 mb-1">
              <CreditCard size={20} className="text-primary-600 dark:text-primary-400" />
              <h4 className="text-lg font-semibold text-gray-900 dark:text-white">{t('profile.paymentMethod')}</h4>
            </div>
            <p className="text-sm text-gray-500 dark:text-gray-400 mb-4">{t('profile.paymentMethodDesc')}</p>

            {paymentMethods.length === 0 ? (
              <div className="text-center py-6">
                <CreditCard size={32} className="mx-auto text-gray-300 dark:text-gray-600 mb-2" />
                <p className="text-sm text-gray-400 dark:text-gray-500 italic mb-3">{t('profile.noPaymentMethod')}</p>
                <Button variant="primary" size="sm">
                  <Plus size={16} />
                  {t('profile.addCard')}
                </Button>
              </div>
            ) : (
              <div className="space-y-3">
                {paymentMethods.map((card: any, idx: number) => {
                  const expired = isExpired(card.expirationMonth, card.expirationYear);
                  return (
                    <div
                      key={idx}
                      className={`flex items-center gap-4 p-4 rounded-xl border ${
                        expired
                          ? 'bg-red-50 dark:bg-red-900/10 border-red-200 dark:border-red-800'
                          : 'bg-gray-50 dark:bg-gray-800/50 border-gray-200 dark:border-gray-700'
                      }`}
                    >
                      <CreditCard size={24} className={expired ? 'text-red-400' : 'text-gray-500 dark:text-gray-400'} />
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center gap-2 flex-wrap">
                          <span className="text-sm font-semibold text-gray-900 dark:text-white">
                            {brandLabels[card.cardBrand] || card.cardBrand} ••••{card.last4}
                          </span>
                          {card.isDefault && (
                            <span className="inline-flex items-center px-2 py-0.5 rounded-full text-xs font-medium bg-primary-100 text-primary-700 dark:bg-primary-900/30 dark:text-primary-400">
                              {t('profile.cardDefault')}
                            </span>
                          )}
                          {expired && (
                            <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-xs font-medium bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400">
                              <AlertTriangle size={10} />
                              {t('profile.cardExpired')}
                            </span>
                          )}
                        </div>
                        <p className={`text-xs mt-0.5 ${expired ? 'text-red-500 dark:text-red-400' : 'text-gray-500 dark:text-gray-400'}`}>
                          {t('profile.cardExpires')} {String(card.expirationMonth).padStart(2, '0')}/{card.expirationYear}
                          {' · '}{card.cardholderName}
                        </p>
                        {card.addedAt && (
                          <p className="text-xs text-gray-400 dark:text-gray-500">
                            {t('profile.cardAdded')} {formatDate(card.addedAt, language)}
                          </p>
                        )}
                      </div>
                    </div>
                  );
                })}
                <Button variant="secondary" size="sm" className="mt-2">
                  <Plus size={16} />
                  {t('profile.addCard')}
                </Button>
              </div>
            )}
          </Card>
        );
      })()}

      {/* Capabilities (contractors only) */}
      {fullUser?.role === 'provider' && fullUser.specialties && fullUser.specialties.length > 0 && (
        <Card>
          <h4 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">{t('profile.capabilities')}</h4>
          <div className="flex flex-wrap gap-2">
            {fullUser.specialties.map((specialty) => (
              <span
                key={specialty}
                className={`inline-flex items-center px-3 py-1 rounded-full text-sm font-medium ${CATEGORY_COLORS[specialty] || 'bg-gray-100 text-gray-800 dark:bg-gray-900/30 dark:text-gray-400'}`}
              >
                {t('category.' + specialty)}
              </span>
            ))}
          </div>
        </Card>
      )}

      {/* Compliance & Onboarding (providers only) */}
      {fullUser?.role === 'provider' && (() => {
        const provider = fullUser as any;
        const checklistItems = [
          {
            icon: Fingerprint,
            labelKey: 'profile.identityVerification',
            completed: provider.identityVerified,
            date: provider.identityVerifiedDate,
            expiresDate: provider.identityVerifiedExpiration,
          },
          {
            icon: Shield,
            labelKey: 'profile.criminalBackground',
            completed: provider.backgroundCheckStatus === 'approved',
            expired: provider.backgroundCheckStatus === 'expired',
            date: provider.backgroundCheckDate,
            expiresDate: provider.backgroundCheckExpiration,
          },
          {
            icon: Search,
            labelKey: 'profile.sexOffenderCheck',
            completed: provider.sexOffenderCheckStatus === 'approved',
            expired: provider.sexOffenderCheckStatus === 'expired',
            date: provider.sexOffenderCheckDate,
            expiresDate: provider.sexOffenderCheckExpiration,
          },
          {
            icon: BookOpen,
            labelKey: 'profile.childAbuseTraining',
            completed: provider.childAbuseTrainingCompleted,
            date: provider.childAbuseTrainingDate,
            expiresDate: provider.childAbuseTrainingExpiration,
          },
          {
            icon: Heart,
            labelKey: 'profile.cprFirstAid',
            completed: provider.cprCertified,
            expiresDate: provider.cprExpirationDate,
          },
          {
            icon: ShieldCheck,
            labelKey: 'profile.liabilityInsurance',
            completed: provider.liabilityInsurance,
            expiresDate: provider.insuranceExpirationDate,
          },
          {
            icon: FileSignature,
            labelKey: 'profile.codeOfConduct',
            completed: provider.complianceAgreementSigned,
            date: provider.complianceAgreementDate,
            expiresDate: provider.complianceAgreementExpiration,
          },
        ];
        const ceHours = provider.continuingEducationHours ?? 0;
        const ceRequired = provider.continuingEducationRequired ?? 20;
        const ceMet = ceHours >= ceRequired;

        const completedCount = checklistItems.filter(item => item.completed && !item.expired).length + (ceMet ? 1 : 0);
        const totalCount = checklistItems.length + 1; // +1 for continuing education
        const progressPct = Math.round((completedCount / totalCount) * 100);

        return (
          <Card>
            <div className="flex items-center justify-between mb-1">
              <h4 className="text-lg font-semibold text-gray-900 dark:text-white">{t('profile.compliance')}</h4>
              <span className={`text-sm font-semibold px-3 py-1 rounded-full ${progressPct === 100 ? 'bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400' : 'bg-amber-100 text-amber-700 dark:bg-amber-900/30 dark:text-amber-400'}`}>
                {completedCount}/{totalCount}
              </span>
            </div>
            <p className="text-sm text-gray-500 dark:text-gray-400 mb-4">{t('profile.complianceDesc')}</p>

            {/* Progress bar */}
            <div className="mb-5">
              <div className="flex items-center justify-between text-xs text-gray-500 dark:text-gray-400 mb-1.5">
                <span>{t('profile.complianceProgress')}</span>
                <span>{progressPct}%</span>
              </div>
              <div className="h-2.5 bg-gray-200 dark:bg-gray-700 rounded-full overflow-hidden">
                <div
                  className={`h-full rounded-full transition-all duration-500 ${progressPct === 100 ? 'bg-green-500' : progressPct >= 50 ? 'bg-amber-500' : 'bg-red-500'}`}
                  style={{ width: `${progressPct}%` }}
                />
              </div>
            </div>

            {/* Checklist items */}
            <div className="space-y-3">
              {checklistItems.map((item) => {
                const isExpired = item.expired;
                const isComplete = item.completed && !isExpired;
                return (
                  <div
                    key={item.labelKey}
                    className={`flex items-center gap-3 p-3 rounded-lg border ${
                      isComplete
                        ? 'bg-green-50 dark:bg-green-900/10 border-green-200 dark:border-green-800'
                        : isExpired
                        ? 'bg-red-50 dark:bg-red-900/10 border-red-200 dark:border-red-800'
                        : 'bg-gray-50 dark:bg-gray-700/30 border-gray-200 dark:border-gray-700'
                    }`}
                  >
                    <item.icon size={18} className={
                      isComplete ? 'text-green-600 dark:text-green-400' :
                      isExpired ? 'text-red-500 dark:text-red-400' :
                      'text-gray-400'
                    } />
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-medium text-gray-900 dark:text-white">{t(item.labelKey)}</p>
                      {item.date && isComplete && (
                        <p className="text-xs text-gray-500 dark:text-gray-400">
                          {t('profile.completedOn')} {formatDate(item.date, language)}
                          {item.expiresDate && ` · ${t('profile.expiresOn')} ${formatDate(item.expiresDate, language)}`}
                        </p>
                      )}
                      {!item.date && isComplete && item.expiresDate && (
                        <p className="text-xs text-gray-500 dark:text-gray-400">
                          {t('profile.expiresOn')} {formatDate(item.expiresDate, language)}
                        </p>
                      )}
                      {isExpired && (
                        <p className="text-xs text-red-500 dark:text-red-400">
                          {t('profile.complianceExpired')}
                        </p>
                      )}
                    </div>
                    {isComplete ? (
                      <CheckCircle size={18} className="text-green-500 flex-shrink-0" />
                    ) : isExpired ? (
                      <AlertTriangle size={18} className="text-red-500 flex-shrink-0" />
                    ) : (
                      <Clock size={18} className="text-gray-300 dark:text-gray-600 flex-shrink-0" />
                    )}
                  </div>
                );
              })}

              {/* Continuing Education — special row with progress */}
              <div
                className={`flex items-center gap-3 p-3 rounded-lg border ${
                  ceMet
                    ? 'bg-green-50 dark:bg-green-900/10 border-green-200 dark:border-green-800'
                    : 'bg-gray-50 dark:bg-gray-700/30 border-gray-200 dark:border-gray-700'
                }`}
              >
                <GraduationCap size={18} className={ceMet ? 'text-green-600 dark:text-green-400' : 'text-gray-400'} />
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium text-gray-900 dark:text-white">{t('profile.continuingEducation')}</p>
                  <div className="flex items-center gap-2 mt-1">
                    <div className="flex-1 h-1.5 bg-gray-200 dark:bg-gray-600 rounded-full overflow-hidden">
                      <div
                        className={`h-full rounded-full ${ceMet ? 'bg-green-500' : 'bg-amber-500'}`}
                        style={{ width: `${Math.min((ceHours / ceRequired) * 100, 100)}%` }}
                      />
                    </div>
                    <span className={`text-xs font-medium ${ceMet ? 'text-green-600 dark:text-green-400' : 'text-gray-500 dark:text-gray-400'}`}>
                      {t('profile.continuingEducationProgress').replace('{hours}', String(ceHours)).replace('{required}', String(ceRequired))}
                    </span>
                  </div>
                  {provider.continuingEducationPeriodEnd && (
                    <p className="text-xs text-gray-500 dark:text-gray-400 mt-0.5">
                      {t('profile.expiresOn')} {formatDate(provider.continuingEducationPeriodEnd, language)}
                    </p>
                  )}
                </div>
                {ceMet ? (
                  <CheckCircle size={18} className="text-green-500 flex-shrink-0" />
                ) : (
                  <Clock size={18} className="text-gray-300 dark:text-gray-600 flex-shrink-0" />
                )}
              </div>
            </div>
          </Card>
        );
      })()}

      {/* Communication Preferences */}
      <Card>
        <div className="flex items-center justify-between mb-4">
          <h4 className="text-lg font-semibold text-gray-900 dark:text-white">{t('comm.title')}</h4>
          <Link to="/settings">
            <Button variant="ghost" size="sm">
              <Settings size={14} />
              {t('comm.manageInSettings')}
            </Button>
          </Link>
        </div>
        {user?.phone && (
          <div className="flex items-center gap-2 text-sm text-gray-600 dark:text-gray-400 mb-4">
            <Phone size={14} className="text-gray-400" />
            {user.phone}
          </div>
        )}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
          {[
            { icon: Mail, label: t('comm.email'), active: user?.communicationPreferences?.email },
            { icon: MessageSquare, label: t('comm.sms'), active: user?.communicationPreferences?.sms },
            { icon: Phone, label: t('comm.phoneCalls'), active: user?.communicationPreferences?.phoneCalls },
          ].map((ch) => (
            <div key={ch.label} className={`flex items-center gap-3 p-3 rounded-lg border ${ch.active ? 'bg-green-50 dark:bg-green-900/10 border-green-200 dark:border-green-800' : 'bg-gray-50 dark:bg-gray-700/30 border-gray-200 dark:border-gray-700'}`}>
              <ch.icon size={16} className={ch.active ? 'text-green-600 dark:text-green-400' : 'text-gray-400'} />
              <div className="flex-1">
                <p className="text-sm font-medium text-gray-900 dark:text-white">{ch.label}</p>
              </div>
              {ch.active ? (
                <CheckCircle size={16} className="text-green-500" />
              ) : (
                <XCircle size={16} className="text-gray-300 dark:text-gray-600" />
              )}
            </div>
          ))}
        </div>
        {user?.communicationPreferences?.consentTimestamp && (
          <p className="text-xs text-gray-400 dark:text-gray-500 mt-3">
            {t('comm.consentDate')} {formatDate(user.communicationPreferences.consentTimestamp, language)}
          </p>
        )}
      </Card>

      {/* Recent Activity */}
      <Card>
        <h4 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">{t('profile.recentActivity')}</h4>
        <div className="space-y-4">
          {(user?.role === 'parent' ? [
            { action: t('profile.submittedSessionRequest'), time: t('profile.hoursAgo2'), color: 'bg-blue-500' },
            { action: t('profile.approvedProposal'), time: t('profile.hoursAgo5'), color: 'bg-green-500' },
            { action: t('profile.sessionCompleted'), time: t('profile.dayAgo1'), color: 'bg-purple-500' },
            { action: t('profile.leftReview'), time: t('profile.daysAgo2'), color: 'bg-orange-500' },
            { action: t('profile.madePayment'), time: t('profile.daysAgo3'), color: 'bg-pink-500' },
          ] : user?.role === 'provider' ? [
            { action: t('profile.submittedProposal'), time: t('profile.hoursAgo2'), color: 'bg-blue-500' },
            { action: t('profile.sessionScheduled'), time: t('profile.hoursAgo5'), color: 'bg-green-500' },
            { action: t('profile.sessionDelivered'), time: t('profile.dayAgo1'), color: 'bg-purple-500' },
            { action: t('profile.submittedSessionNotes'), time: t('profile.daysAgo2'), color: 'bg-orange-500' },
            { action: t('profile.receivedPayment'), time: t('profile.daysAgo3'), color: 'bg-pink-500' },
          ] : [
            { action: t('profile.newUserRegistered'), time: t('profile.hoursAgo2'), color: 'bg-blue-500' },
            { action: t('profile.sessionApproved'), time: t('profile.hoursAgo5'), color: 'bg-green-500' },
            { action: t('profile.paymentProcessed'), time: t('profile.dayAgo1'), color: 'bg-purple-500' },
            { action: t('profile.reviewSubmitted'), time: t('profile.daysAgo2'), color: 'bg-orange-500' },
            { action: t('profile.updatedSettings'), time: t('profile.daysAgo3'), color: 'bg-pink-500' },
          ]).map((item, i) => (
            <div key={i} className="flex items-center gap-3">
              <div className={`w-2 h-2 rounded-full ${item.color} flex-shrink-0`} />
              <p className="text-sm text-gray-700 dark:text-gray-300 flex-1">{item.action}</p>
              <span className="text-xs text-gray-500 dark:text-gray-400">{item.time}</span>
            </div>
          ))}
        </div>
      </Card>
    </div>
  );
}
