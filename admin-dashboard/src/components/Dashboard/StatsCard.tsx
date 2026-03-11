import { Users, DollarSign, TrendingUp, TrendingDown, ClipboardList, CheckCircle, Star, Briefcase, Hammer } from 'lucide-react';
import type { StatCard } from '../../types';
import { useLanguage } from '../../hooks/useLanguage';

const iconMap: Record<string, React.ElementType> = {
  Users,
  DollarSign,
  ClipboardList,
  CheckCircle,
  Star,
  Briefcase,
  Hammer,
  TrendingUp,
};

const iconGradientMap: Record<string, string> = {
  ClipboardList: 'gradient-stat-1',
  Briefcase: 'gradient-stat-1',
  CheckCircle: 'gradient-stat-2',
  DollarSign: 'gradient-stat-3',
  Star: 'gradient-stat-4',
  Users: 'gradient-stat-4',
  Hammer: 'gradient-stat-4',
};

interface StatsCardProps {
  stat: StatCard;
}

export default function StatsCardComponent({ stat }: StatsCardProps) {
  const { t } = useLanguage();
  const Icon = iconMap[stat.icon] || TrendingUp;
  const isPositive = stat.change >= 0;
  const gradientClass = iconGradientMap[stat.icon] || 'gradient-stat-1';

  return (
    <div className="card-hover bg-white dark:bg-gray-800 rounded-xl border border-gray-200 dark:border-gray-700 shadow-sm p-6">
      <div className="flex items-start justify-between">
        <div className="flex-1">
          <p className="text-sm font-medium text-gray-500 dark:text-gray-400">{t(stat.title)}</p>
          <p className="text-2xl font-bold text-gray-900 dark:text-white mt-2">{stat.value}</p>
          <div className="flex items-center gap-1 mt-2">
            {isPositive ? (
              <TrendingUp size={14} className="text-green-600 dark:text-green-400" />
            ) : (
              <TrendingDown size={14} className="text-red-600 dark:text-red-400" />
            )}
            <span
              className={`text-sm font-medium ${
                isPositive
                  ? 'text-green-600 dark:text-green-400'
                  : 'text-red-600 dark:text-red-400'
              }`}
            >
              {isPositive ? '+' : ''}
              {stat.change}%
            </span>
            <span className="text-xs text-gray-500 dark:text-gray-400">{t(stat.changeLabel)}</span>
          </div>
        </div>
        <div className={`w-12 h-12 rounded-full flex items-center justify-center text-white ${gradientClass}`}>
          <Icon size={22} />
        </div>
      </div>
    </div>
  );
}
