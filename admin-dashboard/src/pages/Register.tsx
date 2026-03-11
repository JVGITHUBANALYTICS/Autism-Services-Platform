import { useNavigate, Link } from 'react-router-dom';
import { Sun, Moon, CheckCircle, Star, Globe } from 'lucide-react';
import RegisterForm from '../components/Auth/RegisterForm';
import { useTheme } from '../hooks/useTheme';
import { useLanguage } from '../hooks/useLanguage';
import { APP_NAME } from '../utils/constants';

export default function Register() {
  const navigate = useNavigate();
  const { theme, toggleTheme } = useTheme();
  const { language, setLanguage, t } = useLanguage();

  const features = [
    t('register.feature1'),
    t('register.feature2'),
    t('register.feature3'),
    t('register.feature4'),
  ];

  return (
    <div className="min-h-screen max-h-screen flex overflow-hidden">
      {/* Left Panel — Marketing */}
      <div className="hidden lg:flex lg:w-1/2 gradient-hero relative overflow-hidden flex-col justify-center gap-8 p-8 text-white">
        {/* Decorative circles */}
        <div className="absolute -top-24 -right-24 w-96 h-96 bg-white/10 rounded-full blur-3xl" />
        <div className="absolute -bottom-32 -left-32 w-[28rem] h-[28rem] bg-white/10 rounded-full blur-3xl" />
        <div className="absolute top-1/3 right-1/4 w-64 h-64 bg-white/5 rounded-full blur-2xl" />

        {/* Top content */}
        <div className="relative z-10">
          <h1 className="text-3xl font-extrabold leading-tight mb-3">
            {t('register.heroTitle').split('\n').map((line, i) => (
              <span key={i}>{line}{i === 0 && <br />}</span>
            ))}
          </h1>
          <p className="text-base text-white/80 max-w-md leading-relaxed">
            {t('register.heroSubtitle')}
          </p>
        </div>

        {/* Feature checklist */}
        <div className="relative z-10">
          <ul className="space-y-2.5">
            {features.map((feature) => (
              <li key={feature} className="flex items-center gap-2.5">
                <div className="w-7 h-7 bg-white/20 rounded-lg flex items-center justify-center flex-shrink-0">
                  <CheckCircle size={16} />
                </div>
                <span className="text-white/90 font-medium text-sm">{feature}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* Stats row */}
        <div className="relative z-10">
          <div className="flex gap-4">
            <div className="bg-white/10 backdrop-blur-sm rounded-xl px-5 py-3 border border-white/20 flex-1 text-center">
              <p className="text-2xl font-extrabold">2,500+</p>
              <p className="text-xs text-white/70 mt-0.5">{t('register.sessionsCompleted')}</p>
            </div>
            <div className="bg-white/10 backdrop-blur-sm rounded-xl px-5 py-3 border border-white/20 flex-1 text-center">
              <div className="flex items-center justify-center gap-1">
                <p className="text-2xl font-extrabold">98%</p>
                <Star size={16} className="text-amber-400" />
              </div>
              <p className="text-xs text-white/70 mt-0.5">{t('register.satisfactionRate')}</p>
            </div>
          </div>
        </div>
      </div>

      {/* Right Panel — Register Form */}
      <div className="w-full lg:w-1/2 flex items-center justify-center p-6 bg-gray-50 dark:bg-gray-900 overflow-y-auto">
        <div className="w-full max-w-md pt-8 pb-4">
          <div className="flex justify-end gap-2 mb-6">
            <button
              onClick={() => setLanguage(language === 'en' ? 'es' : 'en')}
              className="flex items-center gap-1.5 px-3 py-2 rounded-lg hover:bg-gray-200 dark:hover:bg-gray-700 text-gray-500 dark:text-gray-400 text-sm font-medium"
              title={language === 'en' ? 'Cambiar a Español' : 'Switch to English'}
            >
              <Globe size={16} />
              {language === 'en' ? 'ES' : 'EN'}
            </button>
            <button
              onClick={toggleTheme}
              className="p-2 rounded-lg hover:bg-gray-200 dark:hover:bg-gray-700 text-gray-500 dark:text-gray-400"
            >
              {theme === 'dark' ? <Sun size={20} /> : <Moon size={20} />}
            </button>
          </div>

          <div className="text-center mb-5">
            <h2 className="text-2xl font-bold text-gray-900 dark:text-white">
              {t('register.createAccount')}
            </h2>
            <p className="mt-1.5 text-sm text-gray-500 dark:text-gray-400">
              {t('register.chooseRole')}
            </p>
          </div>

          <Link to="/" className="inline-flex items-center gap-1 text-sm text-gray-400 hover:text-primary-400 transition-colors mb-4">
            {t('landing.backToHome')}
          </Link>

          <RegisterForm onSuccess={() => navigate('/dashboard')} />
        </div>
      </div>
    </div>
  );
}
