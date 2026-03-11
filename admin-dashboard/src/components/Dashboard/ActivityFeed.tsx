import { ClipboardList, Camera, CheckCircle, CreditCard, Wrench, Activity } from 'lucide-react';
import { mockActivities } from '../../data/mockStats';
import { formatRelativeTime, getInitials } from '../../utils/helpers';
import { useLanguage } from '../../hooks/useLanguage';
import type { UserRole } from '../../types';

function getActionIcon(action: string) {
  if (action.includes('submittedRequest') || action.includes('submitted a new request')) {
    return { icon: ClipboardList, bg: 'bg-blue-100 dark:bg-blue-900/30', color: 'text-blue-600 dark:text-blue-400' };
  }
  if (action.includes('submittedEvidence') || action.includes('submitted evidence')) {
    return { icon: Camera, bg: 'bg-purple-100 dark:bg-purple-900/30', color: 'text-purple-600 dark:text-purple-400' };
  }
  if (action.includes('submittedQuote') || action.includes('submitted quote')) {
    return { icon: CheckCircle, bg: 'bg-green-100 dark:bg-green-900/30', color: 'text-green-600 dark:text-green-400' };
  }
  if (action.includes('approvedAndPaid') || action.includes('approved and paid')) {
    return { icon: CreditCard, bg: 'bg-emerald-100 dark:bg-emerald-900/30', color: 'text-emerald-600 dark:text-emerald-400' };
  }
  if (action.includes('startedWork') || action.includes('started work on')) {
    return { icon: Wrench, bg: 'bg-orange-100 dark:bg-orange-900/30', color: 'text-orange-600 dark:text-orange-400' };
  }
  return { icon: Activity, bg: 'bg-gray-100 dark:bg-gray-900/30', color: 'text-gray-600 dark:text-gray-400' };
}

export default function ActivityFeed({ userRole }: { userRole?: string }) {
  const { language, t } = useLanguage();

  const filteredActivities = userRole && userRole !== 'admin'
    ? mockActivities.filter(a => !a.roles || a.roles.includes(userRole as UserRole))
    : mockActivities;

  return (
    <div className="space-y-4">
      {filteredActivities.map((activity) => {
        const { icon: ActionIcon, bg, color } = getActionIcon(activity.action);
        return (
          <div key={activity.id} className="flex items-start gap-3">
            <div
              className={`w-9 h-9 rounded-full flex-shrink-0 flex items-center justify-center ${bg} ${color}`}
            >
              <ActionIcon size={16} />
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-sm text-gray-700 dark:text-gray-300">
                <span className="font-medium text-gray-900 dark:text-white">
                  {activity.user}
                </span>{' '}
                {t(activity.action)}{' '}
                <span className="font-medium text-gray-900 dark:text-white">
                  {activity.targetKey ? t(activity.targetKey) : activity.target}
                </span>
              </p>
              <p className="text-xs text-gray-500 dark:text-gray-400 mt-0.5">
                {formatRelativeTime(activity.timestamp, language)}
              </p>
            </div>
          </div>
        );
      })}
    </div>
  );
}
