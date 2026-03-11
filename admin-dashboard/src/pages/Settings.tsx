import { useState } from 'react';
import { Save, Mail, MessageSquare, Phone as PhoneIcon, Shield, Globe, CheckCircle } from 'lucide-react';
import Card, { CardHeader } from '../components/UI/Card';
import Input from '../components/UI/Input';
import Button from '../components/UI/Button';
import { useAuth } from '../hooks/useAuth';
import { useLanguage } from '../hooks/useLanguage';
import { formatDate } from '../utils/helpers';

export default function Settings() {
  const { user, updateUser } = useAuth();
  const { language, t } = useLanguage();
  const [saved, setSaved] = useState(false);
  const [commSaved, setCommSaved] = useState(false);

  const prefs = user?.communicationPreferences;
  const [emailOpt, setEmailOpt] = useState(prefs?.email ?? true);
  const [smsOpt, setSmsOpt] = useState(prefs?.sms ?? false);
  const [phoneCallOpt, setPhoneCallOpt] = useState(prefs?.phoneCalls ?? false);
  const [phoneNumber, setPhoneNumber] = useState(user?.phone || '');

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    setSaved(true);
    setTimeout(() => setSaved(false), 3000);
  };

  const handleCommSave = () => {
    updateUser({
      phone: phoneNumber || undefined,
      communicationPreferences: {
        email: emailOpt,
        sms: smsOpt && !!phoneNumber,
        phoneCalls: phoneCallOpt && !!phoneNumber,
        consentTimestamp: new Date().toISOString(),
        consentMethod: 'settings',
      },
    });
    setCommSaved(true);
    setTimeout(() => setCommSaved(false), 3000);
  };

  return (
    <div className="space-y-6 max-w-4xl">
      <div>
        <h2 className="text-2xl font-bold text-gray-900 dark:text-white">{t('settings.title')}</h2>
        <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">
          {t('settings.subtitle')}
        </p>
      </div>

      {saved && (
        <div className="bg-green-50 dark:bg-green-900/20 border border-green-200 dark:border-green-800 text-green-700 dark:text-green-400 px-4 py-3 rounded-lg text-sm">
          {t('settings.savedSuccess')}
        </div>
      )}

      {/* Profile Settings */}
      <Card>
        <CardHeader
          title={t('settings.profileSettings')}
          subtitle={t('settings.updatePersonalInfo')}
        />
        <form onSubmit={handleSave} className="space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <Input label={t('settings.firstName')} defaultValue={user?.name.split(' ')[0] || ''} />
            <Input label={t('settings.lastName')} defaultValue={user?.name.split(' ').slice(1).join(' ') || ''} />
          </div>
          <Input label={t('settings.email')} type="email" defaultValue={user?.email || ''} />
          <Input label={t('settings.phone')} type="tel" placeholder={t('settings.phonePlaceholder')} />
          <Input label={t('settings.bio')} placeholder={t('settings.bioPlaceholder')} />
          <div className="flex justify-end">
            <Button type="submit">
              <Save size={16} />
              {t('settings.saveChanges')}
            </Button>
          </div>
        </form>
      </Card>

      {/* Communication Preferences (TCPA) */}
      <Card>
        <CardHeader
          title={t('comm.title')}
          subtitle={t('settings.notificationsSubtitle')}
        />

        {commSaved && (
          <div className="mb-4 flex items-center gap-2 bg-green-50 dark:bg-green-900/20 border border-green-200 dark:border-green-800 text-green-700 dark:text-green-400 px-4 py-3 rounded-lg text-sm">
            <CheckCircle size={16} />
            {t('comm.savedSuccessfully')}
          </div>
        )}

        <div className="mb-5">
          <Input
            label={t('comm.phone')}
            type="tel"
            placeholder={t('registerForm.phonePlaceholder')}
            value={phoneNumber}
            onChange={(e) => {
              setPhoneNumber(e.target.value);
              if (!e.target.value) {
                setSmsOpt(false);
                setPhoneCallOpt(false);
              }
            }}
            icon={<PhoneIcon size={18} />}
          />
        </div>

        <div className="space-y-4">
          {[
            { icon: Mail, label: t('comm.email'), desc: t('comm.emailDesc'), checked: emailOpt, onChange: setEmailOpt, disabled: false },
            { icon: MessageSquare, label: t('comm.sms'), desc: t('comm.smsDesc'), checked: smsOpt, onChange: setSmsOpt, disabled: !phoneNumber },
            { icon: PhoneIcon, label: t('comm.phoneCalls'), desc: t('comm.phoneCallsDesc'), checked: phoneCallOpt, onChange: setPhoneCallOpt, disabled: !phoneNumber },
          ].map((item) => (
            <div key={item.label} className={`flex items-center justify-between py-2 ${item.disabled ? 'opacity-50' : ''}`}>
              <div className="flex items-center gap-3">
                <div className="p-2 rounded-lg bg-gray-100 dark:bg-gray-700 text-gray-600 dark:text-gray-400">
                  <item.icon size={18} />
                </div>
                <div>
                  <p className="text-sm font-medium text-gray-900 dark:text-white">{item.label}</p>
                  <p className="text-xs text-gray-500 dark:text-gray-400">
                    {item.desc}
                    {item.disabled && <span className="block text-amber-500 mt-0.5">{t('comm.phoneRequired')}</span>}
                  </p>
                </div>
              </div>
              <label className="relative inline-flex items-center cursor-pointer">
                <input
                  type="checkbox"
                  className="sr-only peer"
                  checked={item.checked}
                  onChange={(e) => item.onChange(e.target.checked)}
                  disabled={item.disabled}
                />
                <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-2 peer-focus:ring-primary-300 dark:peer-focus:ring-primary-800 rounded-full peer dark:bg-gray-700 peer-checked:after:translate-x-full rtl:peer-checked:after:-translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:start-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all dark:border-gray-600 peer-checked:bg-primary-600" />
              </label>
            </div>
          ))}
        </div>

        <div className="mt-5 pt-4 border-t border-gray-200 dark:border-gray-700">
          <p className="text-[11px] text-gray-400 dark:text-gray-500 leading-relaxed mb-4">
            {t('comm.tcpaNotice')}
          </p>
          {prefs?.consentTimestamp && (
            <p className="text-xs text-gray-400 dark:text-gray-500 mb-4">
              {t('comm.consentDate')} {formatDate(prefs.consentTimestamp, language)}
            </p>
          )}
          <div className="flex justify-end">
            <Button onClick={handleCommSave}>
              <Save size={16} />
              {t('settings.saveChanges')}
            </Button>
          </div>
        </div>
      </Card>

      {/* Security Settings */}
      <Card>
        <CardHeader
          title={t('settings.security')}
          subtitle={t('settings.securitySubtitle')}
        />
        <div className="space-y-4">
          <div className="flex items-center justify-between py-2">
            <div className="flex items-center gap-3">
              <div className="p-2 rounded-lg bg-gray-100 dark:bg-gray-700 text-gray-600 dark:text-gray-400">
                <Shield size={18} />
              </div>
              <div>
                <p className="text-sm font-medium text-gray-900 dark:text-white">{t('settings.twoFactor')}</p>
                <p className="text-xs text-gray-500 dark:text-gray-400">{t('settings.twoFactorDesc')}</p>
              </div>
            </div>
            <Button variant="secondary" size="sm">{t('settings.enable')}</Button>
          </div>
          <div className="flex items-center justify-between py-2">
            <div className="flex items-center gap-3">
              <div className="p-2 rounded-lg bg-gray-100 dark:bg-gray-700 text-gray-600 dark:text-gray-400">
                <Globe size={18} />
              </div>
              <div>
                <p className="text-sm font-medium text-gray-900 dark:text-white">{t('settings.activeSessions')}</p>
                <p className="text-xs text-gray-500 dark:text-gray-400">{t('settings.activeSessionsDesc')}</p>
              </div>
            </div>
            <Button variant="ghost" size="sm">{t('settings.viewSessions')}</Button>
          </div>
        </div>
        <div className="mt-6 pt-4 border-t border-gray-200 dark:border-gray-700">
          <Input label={t('settings.currentPassword')} type="password" placeholder={t('settings.currentPasswordPlaceholder')} />
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-4">
            <Input label={t('settings.newPassword')} type="password" placeholder={t('settings.newPasswordPlaceholder')} />
            <Input label={t('settings.confirmPassword')} type="password" placeholder={t('settings.confirmPasswordPlaceholder')} />
          </div>
          <div className="flex justify-end mt-4">
            <Button variant="secondary">{t('settings.updatePassword')}</Button>
          </div>
        </div>
      </Card>

      {/* Danger Zone */}
      <Card>
        <CardHeader
          title={t('settings.dangerZone')}
          subtitle={t('settings.irreversibleActions')}
        />
        <div className="flex items-center justify-between py-2">
          <div>
            <p className="text-sm font-medium text-red-600 dark:text-red-400">{t('settings.deleteAccount')}</p>
            <p className="text-xs text-gray-500 dark:text-gray-400">{t('settings.deleteAccountDesc')}</p>
          </div>
          <Button variant="danger" size="sm">{t('settings.deleteAccount')}</Button>
        </div>
      </Card>
    </div>
  );
}
