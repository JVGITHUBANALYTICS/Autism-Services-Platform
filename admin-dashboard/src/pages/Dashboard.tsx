import { useAuth } from '../hooks/useAuth';
import { useLanguage } from '../hooks/useLanguage';
import { useRequests } from '../hooks/useRequests';
import { Link } from 'react-router-dom';
import { Plus, Briefcase, CalendarClock, Users, ArrowRight } from 'lucide-react';
import { parentStats, providerStats, adminStats } from '../data/mockStats';
import { mockUsers } from '../data/mockUsers';
import StatsCard from '../components/Dashboard/StatsCard';
import ChartPlaceholder from '../components/Dashboard/ChartPlaceholder';
import PlatformEarnings from '../components/Dashboard/PlatformEarnings';
import RecentRequests from '../components/Dashboard/RecentOrders';
import ActivityFeed from '../components/Dashboard/ActivityFeed';
import Card, { CardHeader } from '../components/UI/Card';
import Button from '../components/UI/Button';
import { REQUEST_STATUS_COLORS, CATEGORY_COLORS } from '../utils/constants';
import { formatDate } from '../utils/helpers';

function getDashboardConfig(role: string | undefined, t: (key: string) => string) {
  switch (role) {
    case 'provider':
      return {
        stats: providerStats,
        chartTitle: t('dashboard.myEarnings'),
        recentTitle: t('dashboard.recentSessionRequests'),
        recentSubtitle: t('dashboard.latestRequests'),
        requestsLink: '/my-jobs',
        heroSubtitle: `${providerStats[0]?.value ?? 0} ${t('dashboard.providerSubtitle')}`,
        heroCta: t('dashboard.browseAvailableSessions'),
        heroCtaLink: '/jobs',
        heroCtaIcon: Briefcase,
      };
    case 'admin':
      return {
        stats: adminStats,
        chartTitle: t('dashboard.platformRevenue'),
        recentTitle: t('dashboard.recentSessionRequests'),
        recentSubtitle: t('dashboard.latestRequests'),
        requestsLink: '/requests',
        heroSubtitle: t('dashboard.adminSubtitle'),
        heroCta: null,
        heroCtaLink: '',
        heroCtaIcon: null,
      };
    case 'parent':
    default:
      return {
        stats: parentStats,
        chartTitle: t('dashboard.mySpending'),
        recentTitle: t('dashboard.myRecentRequests'),
        recentSubtitle: t('dashboard.yourLatestRequests'),
        requestsLink: '/requests',
        heroSubtitle: t('dashboard.parentSubtitle'),
        heroCta: t('dashboard.newSessionRequest'),
        heroCtaLink: '/requests',
        heroCtaIcon: Plus,
      };
  }
}

export default function Dashboard() {
  const { user } = useAuth();
  const { language, t } = useLanguage();
  const { requests } = useRequests();
  const firstName = user?.name?.split(' ')[0] || 'there';
  const config = getDashboardConfig(user?.role, t);
  const CtaIcon = config.heroCtaIcon;
  const fullUser = mockUsers.find(u => u.id === user?.id);

  return (
    <div className="space-y-6">
      {/* Hero welcome banner */}
      <div className="gradient-hero rounded-2xl p-6 sm:p-8 relative overflow-hidden">
        {/* Decorative circles */}
        <div className="absolute top-[-2rem] right-[-2rem] w-40 h-40 rounded-full bg-white/10" />
        <div className="absolute bottom-[-3rem] right-[6rem] w-56 h-56 rounded-full bg-white/5" />
        <div className="absolute top-[1rem] right-[14rem] w-20 h-20 rounded-full bg-white/10" />

        <div className="relative z-10 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div>
            <h2 className="text-2xl font-bold text-white">
              {t('dashboard.welcomeBack')} {firstName}!
            </h2>
            <p className="text-white/80 mt-1">{config.heroSubtitle}</p>
          </div>
          {config.heroCta && CtaIcon && (
            <Link to={config.heroCtaLink}>
              <button className="inline-flex items-center gap-2 px-5 py-2.5 bg-white text-teal-700 font-semibold rounded-lg shadow hover:bg-gray-50 transition-colors">
                <CtaIcon size={18} />
                {config.heroCta}
              </button>
            </Link>
          )}
        </div>
      </div>

      {/* Stats grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4 lg:gap-6">
        {config.stats.map((stat) => (
          <StatsCard key={stat.title} stat={stat} />
        ))}
      </div>

      {/* Platform Earnings — Admin only */}
      {user?.role === 'admin' && <PlatformEarnings />}

      {/* Parent: Upcoming Sessions + My Children | Others: Chart */}
      {user?.role === 'parent' ? (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 lg:gap-6">
          {/* Upcoming Sessions */}
          <Card>
            <div className="flex items-center gap-2 mb-1">
              <CalendarClock size={20} className="text-primary-600 dark:text-primary-400" />
              <h4 className="text-lg font-semibold text-gray-900 dark:text-white">{t('dashboard.upcomingSessions')}</h4>
            </div>
            <p className="text-sm text-gray-500 dark:text-gray-400 mb-4">{t('dashboard.upcomingSessionsDesc')}</p>
            {(() => {
              const upcoming = requests.filter(
                r => (r.status === 'scheduled' || r.status === 'in_progress') && r.parentId === user?.id
              );
              if (upcoming.length === 0) {
                return (
                  <div className="text-center py-6">
                    <CalendarClock size={32} className="mx-auto text-gray-300 dark:text-gray-600 mb-2" />
                    <p className="text-sm text-gray-400 dark:text-gray-500 italic mb-3">{t('dashboard.noUpcomingSessions')}</p>
                    <Link to="/jobs">
                      <Button variant="primary" size="sm">
                        <Briefcase size={16} />
                        {t('dashboard.browseSessionsLink')}
                      </Button>
                    </Link>
                  </div>
                );
              }
              return (
                <div className="space-y-3">
                  {upcoming.map(session => (
                    <Link key={session.id} to={`/requests/${session.id}`} className="block">
                      <div className="flex items-center gap-3 p-3 rounded-lg border border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-800/50 hover:border-primary-300 dark:hover:border-primary-700 transition-colors">
                        <div className={`w-3 h-3 rounded-full flex-shrink-0 ${CATEGORY_COLORS[session.category]?.split(' ')[0] || 'bg-gray-300'}`} />
                        <div className="flex-1 min-w-0">
                          <p className="text-sm font-medium text-gray-900 dark:text-white truncate">
                            {session.titleKey ? t(session.titleKey) : session.title}
                          </p>
                          <p className="text-xs text-gray-500 dark:text-gray-400">
                            {session.providerName && `${t('dashboard.sessionWith')} ${session.providerName}`}
                            {session.scheduledDateTime && ` · ${formatDate(session.scheduledDateTime, language)}`}
                          </p>
                        </div>
                        <span className={`inline-flex items-center px-2 py-0.5 rounded-full text-xs font-medium flex-shrink-0 ${REQUEST_STATUS_COLORS[session.status]}`}>
                          {t(`status.${session.status}`)}
                        </span>
                      </div>
                    </Link>
                  ))}
                </div>
              );
            })()}
          </Card>

          {/* My Children Quick Glance */}
          <Card>
            <div className="flex items-center gap-2 mb-1">
              <Users size={20} className="text-primary-600 dark:text-primary-400" />
              <h4 className="text-lg font-semibold text-gray-900 dark:text-white">{t('dashboard.myChildrenQuick')}</h4>
            </div>
            <p className="text-sm text-gray-500 dark:text-gray-400 mb-4">{t('dashboard.myChildrenQuickDesc')}</p>
            {(() => {
              const parent = fullUser as any;
              const children = parent?.children ?? [];
              const conditionColors: Record<string, string> = {
                autism_spectrum: 'bg-blue-100 text-blue-800 dark:bg-blue-900/30 dark:text-blue-400',
                adhd: 'bg-amber-100 text-amber-800 dark:bg-amber-900/30 dark:text-amber-400',
                learning_disability: 'bg-purple-100 text-purple-800 dark:bg-purple-900/30 dark:text-purple-400',
                speech_language_delay: 'bg-teal-100 text-teal-800 dark:bg-teal-900/30 dark:text-teal-400',
                sensory_processing: 'bg-pink-100 text-pink-800 dark:bg-pink-900/30 dark:text-pink-400',
                down_syndrome: 'bg-indigo-100 text-indigo-800 dark:bg-indigo-900/30 dark:text-indigo-400',
                developmental_delay: 'bg-orange-100 text-orange-800 dark:bg-orange-900/30 dark:text-orange-400',
              };
              if (children.length === 0) {
                return (
                  <div className="text-center py-6">
                    <Users size={32} className="mx-auto text-gray-300 dark:text-gray-600 mb-2" />
                    <p className="text-sm text-gray-400 dark:text-gray-500 italic mb-3">{t('dashboard.noChildrenYet')}</p>
                    <Link to="/profile">
                      <Button variant="primary" size="sm">
                        <Plus size={16} />
                        {t('dashboard.manageInProfile')}
                      </Button>
                    </Link>
                  </div>
                );
              }
              return (
                <div className="space-y-3">
                  {children.map((child: any) => (
                    <div key={child.id} className="flex items-center gap-3 p-3 rounded-lg border border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-800/50">
                      <div className="w-9 h-9 rounded-full bg-primary-100 dark:bg-primary-900/30 flex items-center justify-center text-primary-700 dark:text-primary-400 text-sm font-bold flex-shrink-0">
                        {child.name.charAt(0)}
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="text-sm font-medium text-gray-900 dark:text-white">
                          {child.name} <span className="text-gray-500 dark:text-gray-400 font-normal">({t('profile.childAge').replace('{age}', String(child.age))})</span>
                        </p>
                        <div className="flex flex-wrap gap-1 mt-1">
                          {child.conditions.map((cond: string) => (
                            <span
                              key={cond}
                              className={`inline-flex items-center px-2 py-0.5 rounded-full text-[10px] font-medium ${conditionColors[cond] || 'bg-gray-100 text-gray-800 dark:bg-gray-900/30 dark:text-gray-400'}`}
                            >
                              {t('condition.' + cond)}
                            </span>
                          ))}
                        </div>
                      </div>
                    </div>
                  ))}
                  <Link to="/profile" className="inline-flex items-center gap-1 text-sm text-primary-600 dark:text-primary-400 hover:underline mt-1">
                    {t('dashboard.viewProfile')}
                    <ArrowRight size={14} />
                  </Link>
                </div>
              );
            })()}
          </Card>
        </div>
      ) : (
        <Card>
          <CardHeader
            title={config.chartTitle}
            subtitle={t('dashboard.monthlyPerformance')}
          />
          <ChartPlaceholder showFees={user?.role === 'admin'} />
        </Card>
      )}

      {/* Bottom grid */}
      <div className="grid grid-cols-1 xl:grid-cols-3 gap-4 lg:gap-6">
        <Card className="xl:col-span-2" padding={false}>
          <div className="p-6 pb-0">
            <CardHeader
              title={config.recentTitle}
              subtitle={config.recentSubtitle}
              action={
                <Link to={config.requestsLink}>
                  <Button variant="ghost" size="sm">
                    {t('dashboard.viewAll')}
                  </Button>
                </Link>
              }
            />
          </div>
          <RecentRequests />
        </Card>

        <Card>
          <CardHeader title={t('dashboard.activityFeed')} subtitle={t('dashboard.latestActivity')} />
          <ActivityFeed userRole={user?.role} />
        </Card>
      </div>
    </div>
  );
}
