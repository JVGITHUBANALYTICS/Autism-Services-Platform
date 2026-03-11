import { Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import { useLanguage } from '../hooks/useLanguage';
import { APP_NAME } from '../utils/constants';

interface LegalPageProps {
  type: 'privacy' | 'terms' | 'support';
}

const SECTION_COUNTS: Record<string, number> = {
  privacy: 6,
  terms: 5,
  support: 4,
};

export default function LegalPage({ type }: LegalPageProps) {
  const { t } = useLanguage();
  const count = SECTION_COUNTS[type];

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      <div className="max-w-3xl mx-auto px-6 py-12">
        <Link
          to="/"
          className="inline-flex items-center gap-1.5 text-sm text-gray-400 hover:text-primary-500 transition-colors mb-8"
        >
          <ArrowLeft size={16} />
          {t('landing.backToHome')}
        </Link>

        <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-2">
          {t(`legal.${type}.title`)}
        </h1>
        <p className="text-sm text-gray-400 dark:text-gray-500 mb-8">
          {t('legal.lastUpdated')}: February 2026
        </p>

        <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-sm border border-gray-200 dark:border-gray-700 p-8 space-y-6">
          {Array.from({ length: count }, (_, i) => (
            <div key={i}>
              <h2 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">
                {t(`legal.${type}.s${i + 1}h`)}
              </h2>
              <p className="text-gray-600 dark:text-gray-300 leading-relaxed">
                {t(`legal.${type}.s${i + 1}b`)}
              </p>
            </div>
          ))}
        </div>

        <p className="text-center text-sm text-gray-400 dark:text-gray-500 mt-10">
          © 2026 {APP_NAME}. {t('legal.allRightsReserved')}
        </p>
      </div>
    </div>
  );
}
