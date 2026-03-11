import { Link } from 'react-router-dom';
import { APP_NAME } from '../../utils/constants';
import { useLanguage } from '../../hooks/useLanguage';

export default function Footer() {
  const { t } = useLanguage();
  return (
    <footer className="h-12 bg-white dark:bg-gray-800 border-t border-gray-200 dark:border-gray-700 flex items-center justify-between px-4 lg:px-6 text-sm text-gray-500 dark:text-gray-400">
      <p>&copy; {new Date().getFullYear()} {APP_NAME}. {t('footer.allRightsReserved')}</p>
      <nav className="hidden sm:flex items-center gap-1 text-xs">
        <Link to="/privacy" className="hover:text-primary-600 dark:hover:text-primary-400 transition-colors">
          {t('footer.privacyPolicy')}
        </Link>
        <span>&middot;</span>
        <Link to="/terms" className="hover:text-primary-600 dark:hover:text-primary-400 transition-colors">
          {t('footer.termsOfService')}
        </Link>
        <span>&middot;</span>
        <Link to="/support" className="hover:text-primary-600 dark:hover:text-primary-400 transition-colors">
          {t('footer.support')}
        </Link>
      </nav>
    </footer>
  );
}
