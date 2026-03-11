import { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { Shield, CreditCard, CheckCircle, Globe, Sun, Moon } from 'lucide-react';
import { useLanguage } from '../hooks/useLanguage';
import { useTheme } from '../hooks/useTheme';
import { APP_NAME } from '../utils/constants';

const SERVICES = [
  { emoji: '🧩', titleKey: 'category.cognitive_academic', descKey: 'landing.services.cognitiveDesc' },
  { emoji: '🎨', titleKey: 'category.creative_arts', descKey: 'landing.services.creativeDesc' },
  { emoji: '⚽', titleKey: 'category.physical_outdoor', descKey: 'landing.services.physicalDesc' },
  { emoji: '🤝', titleKey: 'category.social_interaction', descKey: 'landing.services.socialDesc' },
  { emoji: '🏠', titleKey: 'category.life_skills', descKey: 'landing.services.lifeSkillsDesc' },
  { emoji: '🎯', titleKey: 'category.executive_function', descKey: 'landing.services.executiveDesc' },
];

const STEPS = [
  { num: '01', emoji: '🏠', titleKey: 'landing.howItWorks.step1Title', descKey: 'landing.howItWorks.step1Desc' },
  { num: '02', emoji: '🤝', titleKey: 'landing.howItWorks.step2Title', descKey: 'landing.howItWorks.step2Desc' },
  { num: '03', emoji: '✅', titleKey: 'landing.howItWorks.step3Title', descKey: 'landing.howItWorks.step3Desc' },
];

const TESTIMONIALS = [
  { key: 't1', initials: 'HL', name: 'Héctor L.', location: 'Salinas, PR' },
  { key: 't2', initials: 'MR', name: 'Maria R.', location: 'Ponce, PR' },
  { key: 't3', initials: 'JC', name: 'José C.', location: 'San Juan, PR' },
];

export default function Landing() {
  const { language, setLanguage, t } = useLanguage();
  const { theme, toggleTheme } = useTheme();
  const revealRefs = useRef<HTMLDivElement[]>([]);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible');
          }
        });
      },
      { threshold: 0.12 }
    );

    revealRefs.current.forEach((el) => {
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  const addRevealRef = (el: HTMLDivElement | null) => {
    if (el && !revealRefs.current.includes(el)) {
      revealRefs.current.push(el);
    }
  };

  return (
    <div className="bg-gray-50 dark:bg-[#0d1b1e] text-gray-900 dark:text-[#f0faf8] font-sans overflow-x-hidden">
      {/* ── NAV ── */}
      <nav className="fixed top-0 left-0 right-0 z-50 flex items-center justify-between px-[5%] py-5 bg-white/85 dark:bg-[#0d1b1e]/85 backdrop-blur-lg border-b border-gray-200 dark:border-[#3d9e8c]/15">
        <div className="font-serif-display text-2xl text-[#5bbdaa] tracking-tight flex items-center gap-2">
          <span className="text-3xl">🧩</span>
          <span>Autism <span className="text-[#f4c84a]">Enrichment Hub</span></span>
        </div>
        <div className="hidden md:flex items-center gap-8">
          <a href="#services" className="text-gray-500 dark:text-[#8bb5b0] text-sm font-medium tracking-wide hover:text-gray-900 dark:hover:text-[#f0faf8] transition-colors">
            {t('landing.nav.services')}
          </a>
          <a href="#how" className="text-gray-500 dark:text-[#8bb5b0] text-sm font-medium tracking-wide hover:text-gray-900 dark:hover:text-[#f0faf8] transition-colors">
            {t('landing.nav.howItWorks')}
          </a>
          <a href="#testimonials" className="text-gray-500 dark:text-[#8bb5b0] text-sm font-medium tracking-wide hover:text-gray-900 dark:hover:text-[#f0faf8] transition-colors">
            {t('landing.nav.reviews')}
          </a>
          <button
            onClick={() => setLanguage(language === 'en' ? 'es' : 'en')}
            className="flex items-center gap-1 text-gray-500 dark:text-[#8bb5b0] text-sm font-medium hover:text-gray-900 dark:hover:text-[#f0faf8] transition-colors"
          >
            <Globe size={14} />
            {language === 'en' ? 'ES' : 'EN'}
          </button>
          <button
            onClick={toggleTheme}
            className="p-2 rounded-lg text-gray-500 dark:text-[#8bb5b0] hover:text-gray-900 dark:hover:text-[#f0faf8] hover:bg-gray-100 dark:hover:bg-white/10 transition-colors"
          >
            {theme === 'dark' ? <Sun size={18} /> : <Moon size={18} />}
          </button>
          <Link
            to="/login"
            className="bg-[#3d9e8c] text-white px-5 py-2 rounded-full text-sm font-medium hover:bg-[#2a7a6a] transition-colors"
          >
            {t('landing.nav.signIn')}
          </Link>
        </div>
      </nav>

      {/* ── HERO ── */}
      <section className="min-h-screen grid grid-cols-1 lg:grid-cols-2">
        {/* Left */}
        <div className="relative overflow-hidden bg-gradient-to-br from-[#1e5c50] via-[#2a7a6a] to-[#1a4a42] px-[5%] pt-32 pb-16 lg:pt-40 lg:pb-20 flex flex-col justify-center">
          {/* Decorative */}
          <div className="absolute -top-[120px] -right-[120px] w-[400px] h-[400px] rounded-full bg-[radial-gradient(circle,rgba(91,189,170,0.2)_0%,transparent_70%)] landing-pulse" />
          <div className="absolute -bottom-[80px] -left-[80px] w-[300px] h-[300px] rounded-full bg-[radial-gradient(circle,rgba(244,200,74,0.08)_0%,transparent_70%)] landing-pulse-reverse" />

          <p className="landing-fade-1 text-xs font-semibold tracking-[0.2em] uppercase text-[#f4c84a] mb-5 relative z-10">
            {t('landing.hero.eyebrowBanner')}
          </p>
          <h1 className="landing-fade-2 font-serif-display text-[clamp(2.8rem,5vw,4.2rem)] leading-[1.05] text-white mb-6 relative z-10">
            {t('landing.hero.bannerTitle1')}<br />
            <em className="italic text-[#5bbdaa]">{t('landing.hero.bannerTitle2')}</em>
          </h1>
          <p className="landing-fade-3 text-[1.05rem] leading-relaxed text-white/75 max-w-[420px] mb-10 relative z-10">
            {t('landing.hero.bannerDesc')}
          </p>
          <div className="landing-fade-3 bg-amber-50/10 border border-amber-300/30 backdrop-blur-sm rounded-lg px-4 py-3 mb-6 relative z-10 max-w-[480px]">
            <p className="text-sm text-amber-100 flex items-start gap-2">
              <span className="text-lg">⚠️</span>
              <span dangerouslySetInnerHTML={{ __html: t('landing.hero.disclaimer').replace(/([^:]+):/, '<strong>$1:</strong>') }} />
            </p>
          </div>
          <div className="landing-fade-4 flex flex-wrap gap-3 relative z-10">
            <span className="flex items-center gap-2 bg-white/10 border border-white/15 backdrop-blur-sm px-4 py-2 rounded-full text-sm font-medium text-[#f0faf8]">
              <Shield size={14} className="text-[#f4c84a]" />
              {t('landing.hero.badge1')}
            </span>
            <span className="flex items-center gap-2 bg-white/10 border border-white/15 backdrop-blur-sm px-4 py-2 rounded-full text-sm font-medium text-[#f0faf8]">
              <CreditCard size={14} className="text-[#f4c84a]" />
              {t('landing.hero.badge2')}
            </span>
            <span className="flex items-center gap-2 bg-white/10 border border-white/15 backdrop-blur-sm px-4 py-2 rounded-full text-sm font-medium text-[#f0faf8]">
              <CheckCircle size={14} className="text-[#f4c84a]" />
              {t('landing.hero.badge3')}
            </span>
          </div>
        </div>

        {/* Right */}
        <div className="bg-gray-100 dark:bg-[#122226] flex flex-col items-center justify-center px-[6%] py-16 lg:py-32 relative">
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-[radial-gradient(circle,rgba(61,158,140,0.07)_0%,transparent_65%)] pointer-events-none" />

          {/* Stats */}
          <div className="landing-fade-5 grid grid-cols-3 gap-4 w-full max-w-[440px] mb-8 relative z-10">
            {[
              { num: '500+', labelKey: 'landing.hero.statFamilies' },
              { num: '150+', labelKey: 'landing.hero.statProviders' },
              { num: '4.9★', labelKey: 'landing.hero.statRating' },
            ].map((stat) => (
              <div key={stat.labelKey} className="text-center bg-white dark:bg-white/[0.04] border border-gray-200 dark:border-[#3d9e8c]/15 rounded-xl py-5 px-3 shadow-sm dark:shadow-none">
                <div className="font-serif-display text-3xl text-[#5bbdaa] leading-none mb-1">{stat.num}</div>
                <div className="text-[0.72rem] text-gray-500 dark:text-[#8bb5b0] font-medium uppercase tracking-wider">{t(stat.labelKey)}</div>
              </div>
            ))}
          </div>

          {/* CTA Card */}
          <div className="landing-fade-6 bg-white dark:bg-white/[0.04] border border-gray-200 dark:border-[#3d9e8c]/20 rounded-2xl p-8 w-full max-w-[440px] relative z-10 shadow-lg dark:shadow-none">
            <h2 className="font-serif-display text-2xl text-gray-900 dark:text-white mb-2">{t('landing.hero.ctaTitle')}</h2>
            <p className="text-gray-500 dark:text-[#8bb5b0] text-sm mb-7">{t('landing.hero.ctaDesc')}</p>
            <Link
              to="/login"
              className="block w-full text-center bg-gradient-to-br from-[#3d9e8c] to-[#2a7a6a] text-white py-3.5 rounded-xl font-semibold text-base shadow-[0_4px_24px_rgba(61,158,140,0.35)] hover:-translate-y-0.5 hover:shadow-[0_8px_32px_rgba(61,158,140,0.5)] transition-all"
            >
              {t('landing.hero.signInBtn')}
            </Link>
            <div className="text-center text-gray-400 dark:text-[#8bb5b0] text-sm my-4 relative">
              <span className="relative z-10 px-3 bg-white dark:bg-[#122226]">{t('landing.hero.or')}</span>
              <div className="absolute top-1/2 left-0 right-0 h-px bg-gray-200 dark:bg-white/[0.08]" />
            </div>
            <Link
              to="/login"
              className="block w-full text-center text-[#3d9e8c] dark:text-[#5bbdaa] py-3 rounded-xl font-medium text-[0.95rem] border border-[#3d9e8c]/40 dark:border-[#5bbdaa]/40 hover:bg-[#3d9e8c]/[0.08] dark:hover:bg-[#5bbdaa]/[0.08] hover:border-[#3d9e8c] dark:hover:border-[#5bbdaa] transition-all"
            >
              {t('landing.hero.createAccount')}
            </Link>
          </div>
        </div>
      </section>

      {/* ── SERVICES ── */}
      <section id="services" className="landing-section bg-gray-50 dark:bg-[#0d1b1e]">
        <div ref={addRevealRef} className="scroll-reveal">
          <p className="text-xs font-semibold tracking-[0.22em] uppercase text-[#3d9e8c] mb-3">{t('landing.services.sectionLabel')}</p>
          <h2 className="font-serif-display text-[clamp(2rem,3.5vw,3rem)] text-gray-900 dark:text-white leading-[1.1] mb-4 max-w-[560px]">
            {t('landing.services.sectionTitle1')}<br /><em className="italic text-[#5bbdaa]">{t('landing.services.sectionTitle2')}</em>
          </h2>
          <p className="text-gray-500 dark:text-[#8bb5b0] text-base max-w-[480px] leading-relaxed mb-12">
            {t('landing.services.sectionDesc')}
          </p>
        </div>

        <div ref={addRevealRef} className="scroll-reveal grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 gap-4">
          {SERVICES.map((svc) => (
            <div
              key={svc.titleKey}
              className="bg-white dark:bg-white/[0.03] border border-gray-200 dark:border-[#3d9e8c]/12 rounded-2xl p-7 relative overflow-hidden group hover:-translate-y-1 hover:border-[#3d9e8c]/40 hover:bg-[#3d9e8c]/[0.05] transition-all duration-300 cursor-default shadow-sm dark:shadow-none"
            >
              <div className="absolute inset-0 bg-gradient-to-br from-[#3d9e8c]/[0.06] to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              <div className="relative z-10">
                <div className="w-12 h-12 bg-gradient-to-br from-[#2a7a6a] to-[#3d9e8c] rounded-xl flex items-center justify-center text-xl mb-4">
                  {svc.emoji}
                </div>
                <h3 className="text-[1.05rem] font-semibold text-gray-900 dark:text-white mb-2">{t(svc.titleKey)}</h3>
                <p className="text-sm text-gray-500 dark:text-[#8bb5b0] leading-relaxed">{t(svc.descKey)}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ── HOW IT WORKS ── */}
      <section id="how" className="landing-section bg-white dark:bg-gradient-to-b dark:from-[#0d1b1e] dark:to-[#122226]">
        <div ref={addRevealRef} className="scroll-reveal">
          <p className="text-xs font-semibold tracking-[0.22em] uppercase text-[#3d9e8c] mb-3">{t('landing.howItWorks.sectionLabel')}</p>
          <h2 className="font-serif-display text-[clamp(2rem,3.5vw,3rem)] text-gray-900 dark:text-white leading-[1.1] mb-4 max-w-[560px]">
            {t('landing.howItWorks.sectionTitle1')}<br /><em className="italic text-[#5bbdaa]">{t('landing.howItWorks.sectionTitle2')}</em>
          </h2>
          <p className="text-gray-500 dark:text-[#8bb5b0] text-base max-w-[480px] leading-relaxed mb-12">
            {t('landing.howItWorks.sectionDesc')}
          </p>
        </div>

        <div ref={addRevealRef} className="scroll-reveal grid grid-cols-1 md:grid-cols-3 gap-8 mt-4">
          {STEPS.map((step) => (
            <div key={step.num} className="text-center px-4 py-8">
              <div className="font-serif-display text-6xl text-[#3d9e8c]/15 leading-none mb-4">{step.num}</div>
              <div className="w-14 h-14 bg-[#3d9e8c]/12 border border-[#3d9e8c]/30 rounded-2xl flex items-center justify-center text-2xl mx-auto mb-5">
                {step.emoji}
              </div>
              <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-3">{t(step.titleKey)}</h3>
              <p className="text-sm text-gray-500 dark:text-[#8bb5b0] leading-relaxed">{t(step.descKey)}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ── TESTIMONIALS ── */}
      <section id="testimonials" className="landing-section bg-gray-50 dark:bg-[#122226]">
        <div ref={addRevealRef} className="scroll-reveal">
          <p className="text-xs font-semibold tracking-[0.22em] uppercase text-[#3d9e8c] mb-3">{t('landing.testimonials.label')}</p>
          <h2 className="font-serif-display text-[clamp(2rem,3.5vw,3rem)] text-gray-900 dark:text-white leading-[1.1] mb-12 max-w-[560px]">
            {t('landing.testimonials.title')} <em className="italic text-[#5bbdaa]">{t('landing.testimonials.titleEm')}</em>
          </h2>
        </div>

        <div ref={addRevealRef} className="scroll-reveal grid grid-cols-1 md:grid-cols-3 gap-5">
          {TESTIMONIALS.map((testimonial) => (
            <div key={testimonial.key} className="bg-white dark:bg-white/[0.03] border border-gray-200 dark:border-[#3d9e8c]/12 rounded-2xl p-7 shadow-sm dark:shadow-none">
              <div className="text-[#f4c84a] text-sm tracking-wider mb-4">★★★★★</div>
              <blockquote className="text-[0.92rem] leading-relaxed text-gray-700 dark:text-white/85 italic mb-5">
                {t(`landing.testimonials.${testimonial.key}`)}
              </blockquote>
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 rounded-full bg-gradient-to-br from-[#2a7a6a] to-[#3d9e8c] flex items-center justify-center text-sm font-semibold text-white">
                  {testimonial.initials}
                </div>
                <div>
                  <strong className="block text-sm text-gray-900 dark:text-white font-semibold">{testimonial.name}</strong>
                  <span className="text-xs text-gray-500 dark:text-[#8bb5b0]">{testimonial.location}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ── CTA BAND ── */}
      <section className="px-[5%] py-20 text-center bg-gradient-to-br from-[#1e5c50] via-[#2a7a6a] to-[#1a4a42] relative overflow-hidden">
        <div className="absolute top-[-150px] left-1/2 -translate-x-1/2 w-[600px] h-[600px] bg-[radial-gradient(circle,rgba(244,200,74,0.08)_0%,transparent_65%)] pointer-events-none" />
        <h2 className="font-serif-display text-[clamp(2rem,4vw,3.2rem)] text-white mb-4 relative z-10">
          {t('landing.cta.bannerTitle')}
        </h2>
        <p className="text-white/75 text-lg mb-10 relative z-10">{t('landing.cta.bannerDesc')}</p>
        <div className="flex gap-4 justify-center flex-wrap relative z-10">
          <Link
            to="/login"
            className="bg-white text-[#2a7a6a] px-8 py-3.5 rounded-full font-semibold text-[0.95rem] shadow-[0_4px_20px_rgba(0,0,0,0.2)] hover:-translate-y-0.5 hover:shadow-[0_8px_28px_rgba(0,0,0,0.3)] transition-all"
          >
            {t('landing.cta.joinBtn')}
          </Link>
          <a
            href="#services"
            className="bg-transparent text-white px-8 py-3.5 rounded-full font-medium text-[0.95rem] border border-white/30 hover:bg-white/10 transition-all"
          >
            {t('landing.cta.browseBtn')}
          </a>
        </div>
      </section>

      {/* ── FOOTER ── */}
      <footer className="px-[5%] py-10 bg-white dark:bg-[#0d1b1e] border-t border-gray-200 dark:border-[#3d9e8c]/10 flex flex-col md:flex-row items-center justify-between gap-4">
        <div className="font-serif-display text-xl text-[#5bbdaa] flex items-center gap-2">
          <span className="text-2xl">🧩</span>
          <span>Autism <span className="text-[#f4c84a]">Enrichment Hub</span></span>
        </div>
        <p className="text-gray-500 dark:text-[#8bb5b0] text-sm">© 2026 {APP_NAME}. All rights reserved.</p>
        <div className="flex gap-6">
          <Link to="/privacy" className="text-gray-500 dark:text-[#8bb5b0] text-sm hover:text-gray-900 dark:hover:text-[#f0faf8] transition-colors">{t('landing.footer.privacy')}</Link>
          <Link to="/terms" className="text-gray-500 dark:text-[#8bb5b0] text-sm hover:text-gray-900 dark:hover:text-[#f0faf8] transition-colors">{t('landing.footer.terms')}</Link>
          <Link to="/support" className="text-gray-500 dark:text-[#8bb5b0] text-sm hover:text-gray-900 dark:hover:text-[#f0faf8] transition-colors">{t('landing.footer.support')}</Link>
          <Link to="/login" className="text-gray-500 dark:text-[#8bb5b0] text-sm hover:text-gray-900 dark:hover:text-[#f0faf8] transition-colors">{t('landing.nav.signIn')}</Link>
        </div>
      </footer>
    </div>
  );
}
