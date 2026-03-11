import { useNavigate, Link } from 'react-router-dom';
import { Sun, Moon, Shield, CreditCard, CheckCircle, Globe } from 'lucide-react';
import LoginForm from '../components/Auth/LoginForm';
import { useTheme } from '../hooks/useTheme';
import { useLanguage } from '../hooks/useLanguage';
import { APP_NAME } from '../utils/constants';

export default function Login() {
  const navigate = useNavigate();
  const { theme, toggleTheme } = useTheme();
  const { language, setLanguage, t } = useLanguage();

  return (
    <div className="min-h-screen flex">
      {/* Left Panel — Marketing */}
      <div className="hidden lg:flex lg:w-1/2 gradient-hero relative overflow-hidden flex-col justify-between p-12 text-white">
        {/* Decorative circles */}
        <div className="absolute -top-24 -left-24 w-96 h-96 bg-white/10 rounded-full blur-3xl" />
        <div className="absolute -bottom-32 -right-32 w-[28rem] h-[28rem] bg-white/10 rounded-full blur-3xl" />
        <div className="absolute top-1/2 left-1/3 w-64 h-64 bg-white/5 rounded-full blur-2xl" />

        {/* Top content */}
        <div className="relative z-10">
          <p className="text-xs font-semibold tracking-[0.2em] uppercase text-[#f4c84a] mb-5">
            {t('landing.hero.eyebrowBanner')}
          </p>
          <h1 className="text-4xl font-extrabold leading-tight mb-4">
            {t('landing.hero.bannerTitle1')}<br />
            <em className="italic text-[#5bbdaa]">{t('landing.hero.bannerTitle2')}</em>
          </h1>
          <p className="text-lg text-white/80 max-w-md leading-relaxed">
            {t('landing.hero.bannerDesc')}
          </p>

          {/* Important Notice */}
          <div className="bg-amber-50/10 border border-amber-300/30 backdrop-blur-sm rounded-lg px-4 py-3 mt-6">
            <p className="text-sm text-amber-100 flex items-start gap-2">
              <span className="text-lg">⚠️</span>
              <span dangerouslySetInnerHTML={{ __html: t('landing.hero.disclaimer').replace(/([^:]+):/, '<strong>$1:</strong>') }} />
            </p>
          </div>

          {/* Trust badges */}
          <div className="flex flex-wrap gap-6 mt-8">
            <div className="flex items-center gap-2">
              <div className="w-10 h-10 bg-white/20 rounded-lg flex items-center justify-center">
                <Shield size={20} />
              </div>
              <span className="text-sm font-medium">{t('landing.hero.badge1')}</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-10 h-10 bg-white/20 rounded-lg flex items-center justify-center">
                <CreditCard size={20} />
              </div>
              <span className="text-sm font-medium">{t('landing.hero.badge2')}</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-10 h-10 bg-white/20 rounded-lg flex items-center justify-center">
                <CheckCircle size={20} />
              </div>
              <span className="text-sm font-medium">{t('landing.hero.badge3')}</span>
            </div>
          </div>
        </div>

        {/* Testimonial */}
        <div className="relative z-10">
          <blockquote className="bg-white/10 backdrop-blur-sm rounded-2xl p-6 border border-white/20">
            <p className="italic text-white/90 leading-relaxed">
              {t('login.testimonial')}
            </p>
            <footer className="mt-3 text-sm font-semibold text-white/70">
              {t('login.testimonialAuthor')}
            </footer>
          </blockquote>
        </div>

        {/* Service category icons */}
        <div className="relative z-10">
          <p className="text-xs uppercase tracking-widest text-white/50 mb-4">{t('login.categoriesLabel')}</p>
          <div className="flex items-center gap-6">
            {[
              { emoji: '🧩', labelKey: 'login.categoryCognitive' },
              { emoji: '🎨', labelKey: 'login.categoryCreativeArts' },
              { emoji: '⚽', labelKey: 'login.categoryPhysical' },
              { emoji: '🤝', labelKey: 'login.categorySocial' },
              { emoji: '🏠', labelKey: 'login.categoryLifeSkills' },
            ].map((service) => (
              <div key={service.labelKey} className="flex flex-col items-center gap-1">
                <div className="w-10 h-10 bg-white/15 rounded-xl flex items-center justify-center text-xl">
                  {service.emoji}
                </div>
                <span className="text-[11px] text-white/70">{t(service.labelKey)}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Right Panel — Login Form */}
      <div className="w-full lg:w-1/2 flex items-center justify-center p-8 bg-gray-50 dark:bg-gray-900">
        <div className="w-full max-w-md">
          <div className="flex justify-end gap-2 mb-8">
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

          <div className="text-center mb-8">
            <h2 className="text-3xl font-bold text-gray-900 dark:text-white">
              {t('login.welcomeTo')} {APP_NAME}
            </h2>
            <p className="mt-2 text-gray-500 dark:text-gray-400">
              {t('login.signInSubtitle')}
            </p>
          </div>

          <Link to="/" className="inline-flex items-center gap-1 text-sm text-gray-400 hover:text-primary-400 transition-colors mb-6">
            {t('landing.backToHome')}
          </Link>

          <LoginForm onSuccess={() => navigate('/dashboard')} />
        </div>
      </div>
    </div>
  );
}
