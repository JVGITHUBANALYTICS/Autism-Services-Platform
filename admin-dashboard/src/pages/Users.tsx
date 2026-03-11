import { useState, useMemo } from 'react';
import { Search, Filter, UserPlus, Mail, Phone, MapPin, Calendar, Shield, Clock, CheckCircle, XCircle, MessageSquare } from 'lucide-react';
import { mockUsers } from '../data/mockUsers';
import { formatDate, getInitials } from '../utils/helpers';
import { USER_STATUS_COLORS, ROLE_COLORS, CATEGORY_COLORS } from '../utils/constants';
import Card from '../components/UI/Card';
import Table from '../components/UI/Table';
import Button from '../components/UI/Button';
import Input from '../components/UI/Input';
import Modal from '../components/UI/Modal';
import type { User } from '../types';
import { useLanguage } from '../hooks/useLanguage';

export default function Users() {
  const { language, t } = useLanguage();
  const [search, setSearch] = useState('');
  const [roleFilter, setRoleFilter] = useState<string>('all');
  const [statusFilter, setStatusFilter] = useState<string>('all');
  const [modalOpen, setModalOpen] = useState(false);
  const [selectedUser, setSelectedUser] = useState<User | null>(null);

  const filteredUsers = useMemo(() => {
    return mockUsers.filter((user) => {
      const matchesSearch =
        user.name.toLowerCase().includes(search.toLowerCase()) ||
        user.email.toLowerCase().includes(search.toLowerCase());
      const matchesRole = roleFilter === 'all' || user.role === roleFilter;
      const matchesStatus = statusFilter === 'all' || user.status === statusFilter;
      return matchesSearch && matchesRole && matchesStatus;
    });
  }, [search, roleFilter, statusFilter]);

  const columns = [
    {
      key: 'name',
      header: t('users.user'),
      render: (user: User) => (
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 rounded-full bg-primary-600 flex items-center justify-center text-white text-sm font-medium flex-shrink-0">
            {user.name.split(' ').map((n) => n[0]).join('')}
          </div>
          <div>
            <p className="font-medium text-gray-900 dark:text-white">{user.name}</p>
            <p className="text-xs text-gray-500 dark:text-gray-400">{user.email}</p>
          </div>
        </div>
      ),
    },
    {
      key: 'role',
      header: t('users.role'),
      render: (user: User) => (
        <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium capitalize ${ROLE_COLORS[user.role]}`}>
          {t(`users.${user.role}`)}
        </span>
      ),
    },
    {
      key: 'status',
      header: t('table.status'),
      render: (user: User) => (
        <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium capitalize ${USER_STATUS_COLORS[user.status]}`}>
          {t(`users.${user.status}`)}
        </span>
      ),
    },
    {
      key: 'capabilities',
      header: t('users.capabilities'),
      render: (user: User) => (
        user.role === 'provider' && user.specialties && user.specialties.length > 0 ? (
          <div className="flex flex-wrap gap-1">
            {user.specialties.map((specialty) => (
              <span
                key={specialty}
                className={`inline-flex items-center px-2 py-0.5 rounded-full text-[11px] font-medium ${CATEGORY_COLORS[specialty] || 'bg-gray-100 text-gray-800 dark:bg-gray-900/30 dark:text-gray-400'}`}
              >
                {t('category.' + specialty)}
              </span>
            ))}
          </div>
        ) : (
          <span className="text-gray-400">—</span>
        )
      ),
      className: 'hidden md:table-cell',
    },
    {
      key: 'phone',
      header: t('users.phone'),
      render: (user: User) => (
        <span className="text-gray-500 dark:text-gray-400">{user.phone || '—'}</span>
      ),
      className: 'hidden md:table-cell',
    },
    {
      key: 'joined',
      header: t('users.joined'),
      render: (user: User) => (
        <span className="text-gray-500 dark:text-gray-400">{formatDate(user.joinedAt, language)}</span>
      ),
      className: 'hidden lg:table-cell',
    },
  ];

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h2 className="text-2xl font-bold text-gray-900 dark:text-white">{t('users.title')}</h2>
          <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">
            {t('users.subtitle')}
          </p>
        </div>
        <Button size="sm" onClick={() => setModalOpen(true)}>
          <UserPlus size={16} />
          {t('users.addUser')}
        </Button>
      </div>

      {/* Filters */}
      <Card>
        <div className="flex flex-col sm:flex-row gap-3">
          <div className="flex-1">
            <Input
              placeholder={t('users.searchPlaceholder')}
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              icon={<Search size={18} />}
            />
          </div>
          <div className="flex gap-3">
            <div className="relative">
              <Filter size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
              <select
                value={roleFilter}
                onChange={(e) => setRoleFilter(e.target.value)}
                className="pl-9 pr-8 py-2.5 text-sm rounded-lg border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-900 text-gray-700 dark:text-gray-300 focus:outline-none focus:ring-2 focus:ring-primary-500 appearance-none"
              >
                <option value="all">{t('users.allRoles')}</option>
                <option value="parent">{t('users.parent')}</option>
                <option value="provider">{t('users.provider')}</option>
                <option value="admin">{t('users.admin')}</option>
              </select>
            </div>
            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
              className="px-3 py-2.5 text-sm rounded-lg border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-900 text-gray-700 dark:text-gray-300 focus:outline-none focus:ring-2 focus:ring-primary-500 appearance-none"
            >
              <option value="all">{t('users.allStatus')}</option>
              <option value="active">{t('users.active')}</option>
              <option value="inactive">{t('users.inactive')}</option>
              <option value="suspended">{t('users.suspended')}</option>
            </select>
          </div>
        </div>
        <p className="text-xs text-gray-500 dark:text-gray-400 mt-3">
          {t('users.showing')} {filteredUsers.length} {t('users.of')} {mockUsers.length} {t('users.usersLabel')}
        </p>
      </Card>

      {/* Table */}
      <Card padding={false}>
        <Table<User>
          columns={columns}
          data={filteredUsers}
          keyExtractor={(user) => user.id}
          onRowClick={(user) => setSelectedUser(user)}
        />
      </Card>

      {/* User Detail Modal */}
      <Modal isOpen={!!selectedUser} onClose={() => setSelectedUser(null)} title={t('users.userDetails')} size="lg">
        {selectedUser && (
          <div className="space-y-6">
            {/* Header */}
            <div className="flex items-center gap-4">
              <div className="w-16 h-16 rounded-full bg-primary-600 flex items-center justify-center text-white text-xl font-bold flex-shrink-0">
                {getInitials(selectedUser.name)}
              </div>
              <div className="flex-1">
                <h3 className="text-lg font-bold text-gray-900 dark:text-white">{selectedUser.name}</h3>
                <p className="text-sm text-gray-500 dark:text-gray-400">{selectedUser.email}</p>
                <div className="flex items-center gap-2 mt-2">
                  <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium capitalize ${ROLE_COLORS[selectedUser.role]}`}>
                    {t(`users.${selectedUser.role}`)}
                  </span>
                  <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium capitalize ${USER_STATUS_COLORS[selectedUser.status]}`}>
                    {t(`users.${selectedUser.status}`)}
                  </span>
                </div>
              </div>
            </div>

            {/* Contact Info */}
            <div>
              <h4 className="text-sm font-semibold text-gray-900 dark:text-white mb-3">{t('users.contactInfo')}</h4>
              <div className="space-y-2.5">
                <div className="flex items-center gap-3 text-sm">
                  <Mail size={16} className="text-gray-400 flex-shrink-0" />
                  <span className="text-gray-700 dark:text-gray-300">{selectedUser.email}</span>
                </div>
                <div className="flex items-center gap-3 text-sm">
                  <Phone size={16} className="text-gray-400 flex-shrink-0" />
                  <span className="text-gray-700 dark:text-gray-300">{selectedUser.phone || t('users.noPhone')}</span>
                </div>
                <div className="flex items-center gap-3 text-sm">
                  <MapPin size={16} className="text-gray-400 flex-shrink-0" />
                  <span className="text-gray-700 dark:text-gray-300">{selectedUser.address || t('users.noAddress')}</span>
                </div>
              </div>
            </div>

            {/* Dates */}
            <div className="grid grid-cols-2 gap-4">
              <div className="p-3 rounded-lg bg-gray-50 dark:bg-gray-700/50">
                <div className="flex items-center gap-2 text-xs text-gray-500 dark:text-gray-400 mb-1">
                  <Calendar size={14} />
                  {t('users.memberSince')}
                </div>
                <p className="text-sm font-medium text-gray-900 dark:text-white">{formatDate(selectedUser.joinedAt, language)}</p>
              </div>
              <div className="p-3 rounded-lg bg-gray-50 dark:bg-gray-700/50">
                <div className="flex items-center gap-2 text-xs text-gray-500 dark:text-gray-400 mb-1">
                  <Clock size={14} />
                  {t('users.lastLogin')}
                </div>
                <p className="text-sm font-medium text-gray-900 dark:text-white">{formatDate(selectedUser.lastLogin, language)}</p>
              </div>
            </div>

            {/* Capabilities (contractors) */}
            {selectedUser.role === 'provider' && selectedUser.specialties && selectedUser.specialties.length > 0 && (
              <div>
                <h4 className="text-sm font-semibold text-gray-900 dark:text-white mb-3">{t('users.capabilities')}</h4>
                <div className="flex flex-wrap gap-2">
                  {selectedUser.specialties.map((specialty) => (
                    <span
                      key={specialty}
                      className={`inline-flex items-center px-3 py-1 rounded-full text-xs font-medium ${CATEGORY_COLORS[specialty] || 'bg-gray-100 text-gray-800 dark:bg-gray-900/30 dark:text-gray-400'}`}
                    >
                      {t('category.' + specialty)}
                    </span>
                  ))}
                </div>
              </div>
            )}

            {/* Communication Preferences */}
            <div>
              <h4 className="text-sm font-semibold text-gray-900 dark:text-white mb-3">{t('users.communicationPrefs')}</h4>
              {selectedUser.communicationPreferences ? (
                <div className="grid grid-cols-3 gap-3">
                  {[
                    { icon: Mail, label: t('comm.email'), active: selectedUser.communicationPreferences.email },
                    { icon: MessageSquare, label: t('comm.sms'), active: selectedUser.communicationPreferences.sms },
                    { icon: Phone, label: t('comm.phoneCalls'), active: selectedUser.communicationPreferences.phoneCalls },
                  ].map((ch) => (
                    <div key={ch.label} className={`flex items-center gap-2 p-2.5 rounded-lg border ${ch.active ? 'bg-green-50 dark:bg-green-900/10 border-green-200 dark:border-green-800' : 'bg-gray-50 dark:bg-gray-700/30 border-gray-200 dark:border-gray-700'}`}>
                      <ch.icon size={14} className={ch.active ? 'text-green-600 dark:text-green-400' : 'text-gray-400'} />
                      <span className="text-xs font-medium text-gray-900 dark:text-white">{ch.label}</span>
                      {ch.active ? (
                        <CheckCircle size={14} className="text-green-500 ml-auto" />
                      ) : (
                        <XCircle size={14} className="text-gray-300 dark:text-gray-600 ml-auto" />
                      )}
                    </div>
                  ))}
                </div>
              ) : (
                <p className="text-sm text-gray-400 dark:text-gray-500">{t('users.noPrefsDefined')}</p>
              )}
            </div>

            <div className="flex justify-end pt-2">
              <Button variant="secondary" onClick={() => setSelectedUser(null)}>
                {t('common.close')}
              </Button>
            </div>
          </div>
        )}
      </Modal>

      {/* Add User Modal */}
      <Modal isOpen={modalOpen} onClose={() => setModalOpen(false)} title={t('users.addNewUser')}>
        <form className="space-y-4" onSubmit={(e) => { e.preventDefault(); setModalOpen(false); }}>
          <Input label={t('users.fullName')} placeholder={t('users.enterFullName')} />
          <Input label={t('users.email')} type="email" placeholder={t('users.enterEmail')} />
          <Input label={t('users.phone')} type="tel" placeholder={t('users.enterPhone')} />
          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1.5">
              {t('users.role')}
            </label>
            <select className="w-full px-4 py-2.5 text-sm rounded-lg border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-900 text-gray-700 dark:text-gray-300 focus:outline-none focus:ring-2 focus:ring-primary-500">
              <option value="homeowner">{t('users.homeowner')}</option>
              <option value="contractor">{t('users.contractor')}</option>
              <option value="admin">{t('users.admin')}</option>
            </select>
          </div>
          <div className="flex justify-end gap-3 pt-2">
            <Button variant="secondary" type="button" onClick={() => setModalOpen(false)}>
              {t('common.cancel')}
            </Button>
            <Button type="submit">{t('users.addUser')}</Button>
          </div>
        </form>
      </Modal>
    </div>
  );
}
