import { useState, type FormEvent } from 'react';
import { Link } from 'react-router-dom';
import { Mail, Lock, User, Eye, EyeOff, Phone, ShieldCheck } from 'lucide-react';
import { useAuth } from '../../hooks/useAuth';
import { useLanguage } from '../../hooks/useLanguage';
import Button from '../UI/Button';
import Input from '../UI/Input';

interface RegisterFormProps {
  onSuccess: () => void;
}

export default function RegisterForm({ onSuccess }: RegisterFormProps) {
  const { register, isLoading } = useAuth();
  const { t } = useLanguage();
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [role, setRole] = useState<'parent' | 'provider'>('parent');
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');
  const [emailOptIn, setEmailOptIn] = useState(true);
  const [smsOptIn, setSmsOptIn] = useState(false);
  const [phoneCallOptIn, setPhoneCallOptIn] = useState(false);
  const [coppaConsent, setCoppaConsent] = useState(false);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setError('');

    if (!name || !email || !password || !confirmPassword) {
      setError(t('registerForm.fillAllFields'));
      return;
    }

    if (password.length < 6) {
      setError(t('registerForm.passwordTooShort'));
      return;
    }

    if (password !== confirmPassword) {
      setError(t('registerForm.passwordsMismatch'));
      return;
    }

    if (role === 'parent' && !coppaConsent) {
      setError(t('coppa.consentRequired'));
      return;
    }

    const success = await register({
      name,
      email,
      password,
      confirmPassword,
      role,
      phone: phone || undefined,
      communicationPreferences: {
        email: emailOptIn,
        sms: smsOptIn && !!phone,
        phoneCalls: phoneCallOptIn && !!phone,
        consentTimestamp: new Date().toISOString(),
        consentMethod: 'registration',
      },
    });
    if (success) {
      onSuccess();
    } else {
      setError(t('registerForm.registrationFailed'));
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-3">
      {error && (
        <div className="bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 text-red-700 dark:text-red-400 px-3 py-2 rounded-lg text-sm">
          {error}
        </div>
      )}

      {/* Role selection */}
      <div>
        <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1.5">
          {t('registerForm.iAmA')}
        </label>
        <div className="grid grid-cols-2 gap-2">
          <button
            type="button"
            onClick={() => setRole('parent')}
            className={`p-2.5 rounded-lg border-2 text-center transition-colors ${
              role === 'parent'
                ? 'border-primary-500 bg-primary-50 dark:bg-primary-900/20'
                : 'border-gray-200 dark:border-gray-600 hover:border-gray-300'
            }`}
          >
            <p className={`font-medium text-sm ${role === 'parent' ? 'text-primary-700 dark:text-primary-400' : 'text-gray-700 dark:text-gray-300'}`}>
              {t('registerForm.parent')}
            </p>
            <p className="text-[11px] text-gray-500 dark:text-gray-400 mt-0.5">{t('registerForm.requestSessions')}</p>
          </button>
          <button
            type="button"
            onClick={() => setRole('provider')}
            className={`p-2.5 rounded-lg border-2 text-center transition-colors ${
              role === 'provider'
                ? 'border-primary-500 bg-primary-50 dark:bg-primary-900/20'
                : 'border-gray-200 dark:border-gray-600 hover:border-gray-300'
            }`}
          >
            <p className={`font-medium text-sm ${role === 'provider' ? 'text-primary-700 dark:text-primary-400' : 'text-gray-700 dark:text-gray-300'}`}>
              {t('registerForm.provider')}
            </p>
            <p className="text-[11px] text-gray-500 dark:text-gray-400 mt-0.5">{t('registerForm.provideSessions')}</p>
          </button>
        </div>
      </div>

      <Input
        label={t('registerForm.fullName')}
        type="text"
        placeholder="John Doe"
        value={name}
        onChange={(e) => setName(e.target.value)}
        icon={<User size={18} />}
      />

      <Input
        label={t('registerForm.email')}
        type="email"
        placeholder="you@example.com"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        icon={<Mail size={18} />}
      />

      <Input
        label={t('registerForm.phone')}
        type="tel"
        placeholder={t('registerForm.phonePlaceholder')}
        value={phone}
        onChange={(e) => setPhone(e.target.value)}
        icon={<Phone size={18} />}
      />

      <div className="relative">
        <Input
          label={t('registerForm.password')}
          type={showPassword ? 'text' : 'password'}
          placeholder={t('registerForm.minChars')}
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          icon={<Lock size={18} />}
        />
        <button
          type="button"
          onClick={() => setShowPassword(!showPassword)}
          className="absolute right-3 top-9 text-gray-400 hover:text-gray-600 dark:hover:text-gray-300"
        >
          {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
        </button>
      </div>

      <Input
        label={t('registerForm.confirmPassword')}
        type={showPassword ? 'text' : 'password'}
        placeholder={t('registerForm.repeatPassword')}
        value={confirmPassword}
        onChange={(e) => setConfirmPassword(e.target.value)}
        icon={<Lock size={18} />}
      />

      {/* TCPA Communication Preferences */}
      <div className="border border-gray-200 dark:border-gray-600 rounded-lg p-3 space-y-2">
        <p className="text-xs font-medium text-gray-700 dark:text-gray-300">{t('comm.title')}</p>

        <label className="flex items-center gap-2 cursor-pointer">
          <input
            type="checkbox"
            checked={emailOptIn}
            onChange={(e) => setEmailOptIn(e.target.checked)}
            className="w-4 h-4 rounded border-gray-300 text-primary-600 focus:ring-primary-500"
          />
          <span className="text-xs text-gray-700 dark:text-gray-300">{t('comm.email')}</span>
        </label>

        <label className={`flex items-center gap-2 ${phone ? 'cursor-pointer' : 'opacity-50 cursor-not-allowed'}`}>
          <input
            type="checkbox"
            checked={smsOptIn}
            onChange={(e) => setSmsOptIn(e.target.checked)}
            disabled={!phone}
            className="w-4 h-4 rounded border-gray-300 text-primary-600 focus:ring-primary-500"
          />
          <span className="text-xs text-gray-700 dark:text-gray-300">{t('comm.sms')}</span>
        </label>

        <label className={`flex items-center gap-2 ${phone ? 'cursor-pointer' : 'opacity-50 cursor-not-allowed'}`}>
          <input
            type="checkbox"
            checked={phoneCallOptIn}
            onChange={(e) => setPhoneCallOptIn(e.target.checked)}
            disabled={!phone}
            className="w-4 h-4 rounded border-gray-300 text-primary-600 focus:ring-primary-500"
          />
          <span className="text-xs text-gray-700 dark:text-gray-300">{t('comm.phoneCalls')}</span>
        </label>

        <p className="text-[10px] text-gray-400 dark:text-gray-500 leading-tight pt-1 border-t border-gray-100 dark:border-gray-700">
          {t('comm.tcpaRegister')}
        </p>
      </div>

      {/* COPPA Consent — Parents only */}
      {role === 'parent' && (
        <div className="border-2 border-blue-200 dark:border-blue-800 bg-blue-50 dark:bg-blue-900/10 rounded-lg p-3 space-y-2">
          <div className="flex items-center gap-2">
            <ShieldCheck size={16} className="text-blue-600 dark:text-blue-400 flex-shrink-0" />
            <p className="text-xs font-semibold text-blue-800 dark:text-blue-300">{t('coppa.title')}</p>
          </div>
          <p className="text-[11px] text-blue-700 dark:text-blue-400 leading-relaxed">
            {t('coppa.disclosure')}
          </p>
          <label className="flex items-start gap-2 cursor-pointer pt-1 border-t border-blue-200 dark:border-blue-800">
            <input
              type="checkbox"
              checked={coppaConsent}
              onChange={(e) => setCoppaConsent(e.target.checked)}
              className="w-4 h-4 rounded border-blue-300 text-blue-600 focus:ring-blue-500 mt-0.5 flex-shrink-0"
            />
            <span className="text-[11px] text-blue-800 dark:text-blue-300 leading-relaxed">
              {t('coppa.consent')}{' '}
              <Link to="/privacy" className="underline font-medium text-blue-600 dark:text-blue-400" target="_blank">
                {t('coppa.privacyPolicy')}
              </Link>.
            </span>
          </label>
        </div>
      )}

      <Button type="submit" className="w-full" size="lg" isLoading={isLoading}>
        {t('registerForm.createAccount')}
      </Button>

      <p className="text-center text-sm text-gray-500 dark:text-gray-400">
        {t('registerForm.haveAccount')}{' '}
        <Link to="/login" className="text-primary-600 dark:text-primary-400 hover:underline font-medium">
          {t('registerForm.signIn')}
        </Link>
      </p>
    </form>
  );
}
