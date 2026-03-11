import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Legend,
} from 'recharts';
import { mockChartData } from '../../data/mockStats';
import { useTheme } from '../../hooks/useTheme';
import { useLanguage } from '../../hooks/useLanguage';

interface ChartPlaceholderProps {
  showFees?: boolean;
}

export default function ChartPlaceholder({ showFees = false }: ChartPlaceholderProps) {
  const { theme } = useTheme();
  const { t } = useLanguage();
  const isDark = theme === 'dark';

  return (
    <div className="w-full h-80">
      <ResponsiveContainer width="100%" height="100%">
        <AreaChart data={mockChartData} margin={{ top: 5, right: 20, left: 0, bottom: 5 }}>
          <defs>
            <linearGradient id="tealGradient" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor="#14b8a6" stopOpacity={0.2} />
              <stop offset="95%" stopColor="#14b8a6" stopOpacity={0} />
            </linearGradient>
            <linearGradient id="amberGradient" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor="#f59e0b" stopOpacity={0.15} />
              <stop offset="95%" stopColor="#f59e0b" stopOpacity={0} />
            </linearGradient>
            <linearGradient id="purpleGradient" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor="#8b5cf6" stopOpacity={0.2} />
              <stop offset="95%" stopColor="#8b5cf6" stopOpacity={0} />
            </linearGradient>
          </defs>
          <CartesianGrid
            strokeDasharray="3 3"
            stroke={isDark ? '#374151' : '#e5e7eb'}
          />
          <XAxis
            dataKey="name"
            tick={{ fill: isDark ? '#9ca3af' : '#6b7280', fontSize: 12 }}
            axisLine={{ stroke: isDark ? '#4b5563' : '#d1d5db' }}
          />
          <YAxis
            tick={{ fill: isDark ? '#9ca3af' : '#6b7280', fontSize: 12 }}
            axisLine={{ stroke: isDark ? '#4b5563' : '#d1d5db' }}
          />
          <Tooltip
            contentStyle={{
              backgroundColor: isDark ? '#1f2937' : '#ffffff',
              border: `1px solid ${isDark ? '#374151' : '#e5e7eb'}`,
              borderRadius: '0.75rem',
              boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)',
              color: isDark ? '#f3f4f6' : '#111827',
            }}
            formatter={(value: number, name: string) => {
              const isPayments = name === t('chart.paymentsLegend');
              const isFees = name === t('chart.feesLegend');
              return [
                isPayments || isFees ? `$${value.toLocaleString()}` : value.toLocaleString(),
                name,
              ];
            }}
          />
          <Legend
            wrapperStyle={{ color: isDark ? '#d1d5db' : '#374151' }}
          />
          <Area
            type="monotone"
            dataKey="payments"
            stroke="#0d9488"
            strokeWidth={2.5}
            fill="url(#tealGradient)"
            dot={{ r: 4, fill: '#0d9488' }}
            activeDot={{ r: 6 }}
            name={t('chart.paymentsLegend')}
          />
          {showFees && (
            <Area
              type="monotone"
              dataKey="fees"
              stroke="#8b5cf6"
              strokeWidth={2.5}
              fill="url(#purpleGradient)"
              dot={{ r: 4, fill: '#8b5cf6' }}
              activeDot={{ r: 6 }}
              name={t('chart.feesLegend')}
            />
          )}
          <Area
            type="monotone"
            dataKey="requests"
            stroke="#d97706"
            strokeWidth={2.5}
            fill="url(#amberGradient)"
            dot={{ r: 4, fill: '#d97706' }}
            activeDot={{ r: 6 }}
            name={t('chart.requestsLegend')}
          />
        </AreaChart>
      </ResponsiveContainer>
    </div>
  );
}
