import React, { useState } from 'react';
import { User, Bell, Shield, LogOut, Settings, CreditCard } from 'lucide-react';
import { clsx } from 'clsx';
import { motion } from 'motion/react';
import { useTranslation } from 'react-i18next';

export default function Profile() {
  const [subscriptions, setSubscriptions] = useState({
    criminal: true,
    civil: false,
    tax: true,
    constitutional: false,
  });

  const [notifications, setNotifications] = useState(true);
  const { t } = useTranslation();

  const toggleSubscription = (key: keyof typeof subscriptions) => {
    setSubscriptions(prev => ({ ...prev, [key]: !prev[key] }));
  };

  return (
    <div className="bg-slate-50 min-h-screen py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-3xl font-bold text-slate-900 mb-8">{t('profile.title')}</h1>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Sidebar */}
          <div className="md:col-span-1 space-y-6">
            <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-6 text-center">
              <div className="w-24 h-24 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4 text-blue-600">
                <User size={48} />
              </div>
              <h2 className="text-xl font-bold text-slate-900">{t('profile.name')}</h2>
              <p className="text-slate-500 text-sm mb-4">{t('profile.role')}</p>
              <button className="w-full py-2 px-4 border border-slate-300 rounded-lg text-sm font-medium text-slate-700 hover:bg-slate-50 flex items-center justify-center gap-2">
                <Settings size={16} />
                {t('profile.edit')}
              </button>
            </div>

            <nav className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden">
              <a href="#" className="flex items-center gap-3 px-6 py-4 border-l-4 border-blue-500 bg-blue-50 text-blue-700 font-medium">
                <Bell size={20} />
                {t('nav.subscriptions')}
              </a>
              <a href="#" className="flex items-center gap-3 px-6 py-4 border-l-4 border-transparent text-slate-600 hover:bg-slate-50 hover:text-slate-900 transition-colors">
                <Shield size={20} />
                {t('nav.security')}
              </a>
              <a href="#" className="flex items-center gap-3 px-6 py-4 border-l-4 border-transparent text-slate-600 hover:bg-slate-50 hover:text-slate-900 transition-colors">
                <CreditCard size={20} />
                {t('nav.plan')}
              </a>
              <a href="#" className="flex items-center gap-3 px-6 py-4 border-l-4 border-transparent text-red-600 hover:bg-red-50 transition-colors">
                <LogOut size={20} />
                {t('nav.logout')}
              </a>
            </nav>
          </div>

          {/* Main Settings Area */}
          <div className="md:col-span-2 space-y-6">

            {/* Notification Settings */}
            <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-6">
              <div className="flex items-center justify-between mb-6">
                <h3 className="text-lg font-bold text-slate-900 flex items-center gap-2">
                  <Bell className="text-blue-500" size={20} />
                  {t('profile.notif_settings')}
                </h3>
                <div className="relative inline-block w-12 h-6 transition duration-200 ease-in-out rounded-full cursor-pointer">
                  <input
                    type="checkbox"
                    checked={notifications}
                    onChange={() => setNotifications(!notifications)}
                    className="absolute w-6 h-6 opacity-0 cursor-pointer"
                  />
                  <label
                    className={clsx(
                      "block overflow-hidden h-6 rounded-full cursor-pointer transition-colors",
                      notifications ? "bg-blue-500" : "bg-slate-300"
                    )}
                  ></label>
                  <label
                    className={clsx(
                      "absolute top-1 left-1 bg-white w-4 h-4 rounded-full transition-transform transform shadow-sm cursor-pointer",
                      notifications ? "translate-x-6" : "translate-x-0"
                    )}
                  ></label>
                </div>
              </div>
              <p className="text-sm text-slate-500 mb-6">
                {t('profile.notif_desc')}
              </p>

              <h4 className="font-semibold text-slate-700 mb-4">{t('profile.my_subs')}</h4>
              <div className="space-y-4">
                <SubscriptionItem
                  label={t('profile.sub_criminal')}
                  description={t('profile.sub_criminal_desc')}
                  isActive={subscriptions.criminal}
                  onToggle={() => toggleSubscription('criminal')}
                />
                <SubscriptionItem
                  label={t('profile.sub_civil')}
                  description={t('profile.sub_civil_desc')}
                  isActive={subscriptions.civil}
                  onToggle={() => toggleSubscription('civil')}
                />
                <SubscriptionItem
                  label={t('profile.sub_tax')}
                  description={t('profile.sub_tax_desc')}
                  isActive={subscriptions.tax}
                  onToggle={() => toggleSubscription('tax')}
                />
                <SubscriptionItem
                  label={t('profile.sub_constitutional')}
                  description={t('profile.sub_constitutional_desc')}
                  isActive={subscriptions.constitutional}
                  onToggle={() => toggleSubscription('constitutional')}
                />
              </div>
            </div>

            {/* Simulated History or Activity */}
            <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-6">
              <h3 className="text-lg font-bold text-slate-900 mb-4">{t('profile.history_title')}</h3>
              <div className="space-y-3">
                <div className="flex items-center justify-between py-2 border-b border-slate-50 last:border-0">
                  <span className="text-slate-700">{t('profile.mock_history_item_1_title')}</span>
                  <span className="text-xs text-slate-400">{t('profile.mock_history_item_1_date')}</span>
                </div>
                <div className="flex items-center justify-between py-2 border-b border-slate-50 last:border-0">
                  <span className="text-slate-700">{t('profile.mock_history_item_2_title')}</span>
                  <span className="text-xs text-slate-400">{t('profile.mock_history_item_2_date')}</span>
                </div>
              </div>
            </div>

          </div>
        </div>
      </div>
    </div>
  );
}

function SubscriptionItem({ label, description, isActive, onToggle }: { label: string, description: string, isActive: boolean, onToggle: () => void }) {
  const { t } = useTranslation();
  return (
    <div className="flex items-center justify-between p-4 bg-slate-50 rounded-lg border border-slate-100 hover:border-blue-200 transition-colors">
      <div>
        <h5 className="font-medium text-slate-900">{label}</h5>
        <p className="text-xs text-slate-500">{description}</p>
      </div>
      <button
        onClick={onToggle}
        className={clsx(
          "px-4 py-2 rounded-lg text-sm font-medium transition-colors",
          isActive
            ? "bg-blue-100 text-blue-700 border border-blue-200"
            : "bg-white text-slate-600 border border-slate-300 hover:bg-slate-100"
        )}
      >
        {isActive ? t('profile.subscribed') : t('profile.subscribe')}
      </button>
    </div>
  );
}
