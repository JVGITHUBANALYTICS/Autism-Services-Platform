import { useState, type FormEvent } from 'react';
import { Link } from 'react-router-dom';
import { Mail, Lock, Eye, EyeOff } from 'lucide-react';
import { useAuth } from '../../hooks/useAuth';
import { useLanguage } from '../../hooks/useLanguage';
import Button from '../UI/Button';
import Input from '../UI/Input';

interface LoginFormProps {
  onSuccess: () => void;
}

const DEMO_CREDENTIALS = [
  { labelKey: 'demo.parent', email: 'parent@autismhub.com', password: 'password' },
  { labelKey: 'demo.provider', email: 'provider@autismhub.com', password: 'password' },
  { labelKey: 'demo.admin', email: 'admin@autismhub.com', password: 'password' },
];

export default function LoginForm({ onSuccess }: LoginFormProps) {
  const { login, isLoading } = useAuth();
  const { t } = useLanguage();
  const [email, setEmail] = useState('parent@autismhub.com');
  const [password, setPassword] = useState('password');
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setError('');

    if (!email || !password) {
      setError(t('loginForm.fillAllFields'));
      return;
    }

    const success = await login({ email, password });
    if (success) {
      onSuccess();
    } else {
      setError(t('loginForm.invalidCredentials'));
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-5">
      {error && (
        <div className="bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 text-red-700 dark:text-red-400 px-4 py-3 rounded-lg text-sm">
          {error}
        </div>
      )}

      {/* Demo account quick-select */}
      <div>
        <p className="text-xs font-medium text-gray-500 dark:text-gray-400 mb-2">{t('loginForm.quickLogin')}</p>
        <div className="flex gap-2">
          {DEMO_CREDENTIALS.map((cred) => (
            <button
              key={cred.labelKey}
              type="button"
              onClick={() => { setEmail(cred.email); setPassword(cred.password); }}
              className={`flex-1 px-3 py-1.5 text-xs font-medium rounded-lg border transition-colors ${
                email === cred.email
                  ? 'border-primary-500 bg-primary-50 text-primary-700 dark:bg-primary-900/30 dark:text-primary-400 dark:border-primary-600'
                  : 'border-gray-300 dark:border-gray-600 text-gray-600 dark:text-gray-400 hover:bg-gray-50 dark:hover:bg-gray-700'
              }`}
            >
              {t(cred.labelKey)}
            </button>
          ))}
        </div>
      </div>

      <Input
        label={t('loginForm.email')}
        type="email"
        placeholder="you@example.com"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        icon={<Mail size={18} />}
      />

      <div className="relative">
        <Input
          label={t('loginForm.password')}
          type={showPassword ? 'text' : 'password'}
          placeholder={t('loginForm.enterPassword')}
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

      <div className="flex items-center justify-between text-sm">
        <label className="flex items-center gap-2 text-gray-600 dark:text-gray-400">
          <input
            type="checkbox"
            className="rounded border-gray-300 dark:border-gray-600 text-primary-600 focus:ring-primary-500"
            defaultChecked
          />
          {t('loginForm.rememberMe')}
        </label>
        <button type="button" className="text-primary-600 dark:text-primary-400 hover:underline">
          {t('loginForm.forgotPassword')}
        </button>
      </div>

      <Button type="submit" className="w-full" size="lg" isLoading={isLoading}>
        {t('loginForm.signIn')}
      </Button>

      <p className="text-center text-sm text-gray-500 dark:text-gray-400">
        {t('loginForm.noAccount')}{' '}
        <Link to="/register" className="text-primary-600 dark:text-primary-400 hover:underline font-medium">
          {t('loginForm.createAccount')}
        </Link>
      </p>
    </form>
  );
}
