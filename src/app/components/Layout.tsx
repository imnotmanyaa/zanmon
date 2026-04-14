import React, { useState } from 'react';
import { NavLink } from 'react-router';
import { BookOpen, Scale, FileText, User, Bell, Search, Menu, X } from 'lucide-react';
import { clsx } from 'clsx';
import { motion, AnimatePresence } from 'motion/react';
import { LanguageSwitcher } from './LanguageSwitcher';
import { useTranslation } from 'react-i18next';

export function Layout({ children }: { children: React.ReactNode }) {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const { t } = useTranslation();

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col font-sans text-slate-900">
      <header className="bg-white border-b border-slate-200 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between h-16">
            <div className="flex">
              <div className="flex-shrink-0 flex items-center gap-2">
                <div className="bg-blue-600 p-1.5 rounded-lg">
                  <Scale className="h-6 w-6 text-white" />
                </div>
                <span className="font-bold text-xl tracking-tight text-slate-900 hidden sm:block">
                  {t('nav.title')}
                </span>
                <span className="font-bold text-xl tracking-tight text-slate-900 sm:hidden">
                  {t('nav.title_short')}
                </span>
              </div>
              <div className="hidden sm:ml-8 sm:flex sm:space-x-8">
                <NavItem to="/" icon={<FileText size={18} />} label={t('nav.home')} />
                <NavItem to="/updates" icon={<Bell size={18} />} label={t('nav.updates')} />
                <NavItem to="/catalog" icon={<BookOpen size={18} />} label={t('nav.catalog')} />
              </div>
            </div>
            <div className="hidden sm:ml-6 sm:flex sm:items-center space-x-4">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-slate-400 h-4 w-4" />
                <input
                  type="text"
                  placeholder={t('common.search_laws')}
                  className="pl-9 pr-4 py-1.5 border border-slate-300 rounded-full text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent w-64 bg-slate-50"
                />
              </div>
              <LanguageSwitcher />
              <div className="h-6 w-px bg-slate-200"></div>
              <NavLink
                to="/profile"
                className={({ isActive }) =>
                  clsx(
                    "flex items-center gap-2 px-3 py-1.5 rounded-full text-sm font-medium transition-colors",
                    isActive
                      ? "bg-blue-50 text-blue-700"
                      : "text-slate-600 hover:text-slate-900 hover:bg-slate-100"
                  )
                }
              >
                <User size={18} />
                <span>{t('nav.profile')}</span>
              </NavLink>
            </div>
            <div className="-mr-2 flex items-center sm:hidden gap-4">
              <LanguageSwitcher />
              <button
                onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                className="inline-flex items-center justify-center p-2 rounded-md text-slate-400 hover:text-slate-500 hover:bg-slate-100 focus:outline-none focus:ring-2 focus:ring-inset focus:ring-blue-500"
              >
                {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
              </button>
            </div>
          </div>
        </div>

        <AnimatePresence>
          {isMobileMenuOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              className="sm:hidden bg-white border-t border-slate-200 overflow-hidden"
            >
              <div className="pt-2 pb-3 space-y-1 px-4">
                <MobileNavItem to="/" icon={<FileText size={18} />} label={t('nav.home')} onClick={() => setIsMobileMenuOpen(false)} />
                <MobileNavItem to="/updates" icon={<Bell size={18} />} label={t('nav.updates')} onClick={() => setIsMobileMenuOpen(false)} />
                <MobileNavItem to="/catalog" icon={<BookOpen size={18} />} label={t('nav.catalog')} onClick={() => setIsMobileMenuOpen(false)} />
                <MobileNavItem to="/profile" icon={<User size={18} />} label={t('nav.profile')} onClick={() => setIsMobileMenuOpen(false)} />
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </header>

      <main className="flex-grow">
        {children}
      </main>

      <footer className="bg-white border-t border-slate-200 py-8 mt-auto">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="md:flex md:items-center md:justify-between">
            <div className="flex justify-center md:justify-start gap-2 items-center">
              <Scale className="h-5 w-5 text-blue-600" />
              <p className="text-sm text-slate-500">
                {t('footer.copyright')}
              </p>
            </div>
            <div className="mt-4 flex justify-center space-x-6 md:mt-0">
              <a href="#" className="text-slate-400 hover:text-slate-500 text-sm">{t('nav.about')}</a>
              <a href="#" className="text-slate-400 hover:text-slate-500 text-sm">{t('nav.contacts')}</a>
              <a href="#" className="text-slate-400 hover:text-slate-500 text-sm">{t('nav.help')}</a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}

function NavItem({ to, icon, label }: { to: string; icon: React.ReactNode; label: string }) {
  return (
    <NavLink
      to={to}
      className={({ isActive }) =>
        clsx(
          "inline-flex items-center px-1 pt-1 border-b-2 text-sm font-medium transition-colors gap-2 h-full",
          isActive
            ? "border-blue-500 text-slate-900"
            : "border-transparent text-slate-500 hover:border-slate-300 hover:text-slate-700"
        )
      }
    >
      {icon}
      {label}
    </NavLink>
  );
}

function MobileNavItem({ to, icon, label, onClick }: { to: string; icon: React.ReactNode; label: string; onClick: () => void }) {
  return (
    <NavLink
      to={to}
      onClick={onClick}
      className={({ isActive }) =>
        clsx(
          "flex items-center gap-3 px-3 py-2 rounded-md text-base font-medium",
          isActive
            ? "bg-blue-50 text-blue-700"
            : "text-slate-600 hover:bg-slate-50 hover:text-slate-900"
        )
      }
    >
      {icon}
      {label}
    </NavLink>
  );
}