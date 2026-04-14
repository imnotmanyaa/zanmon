import React from 'react';
import { Link } from 'react-router';
import { ArrowRight, Search, Zap, CheckCircle, Smartphone } from 'lucide-react';
import { UpdateCard } from '../components/UpdateCard';
import { LawCard } from '../components/LawCard';
import { laws, updates } from '../../data/mockData';
import { useTranslation } from 'react-i18next';

export default function Home() {
  const { t } = useTranslation();

  return (
    <div className="bg-slate-50 min-h-screen">
      {/* Hero Section */}
      <section className="relative bg-blue-700 overflow-hidden">
        <div className="absolute inset-0">
          <img 
            src="https://images.unsplash.com/photo-1707061788694-9dba5d6a0478?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb2Rlcm4lMjBsYXclMjBvZmZpY2UlMjBjb3VydGhvdXNlJTIwa2F6YWtoc3RhbiUyMGFzdGFuYSUyMGJsdWUlMjBza3l8ZW58MXx8fHwxNzcxNzgyMzgyfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral" 
            alt="Law Background" 
            className="w-full h-full object-cover opacity-20"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-blue-900 via-blue-800 to-transparent opacity-90"></div>
        </div>

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 md:py-32">
          <div className="max-w-3xl">
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold text-white tracking-tight mb-6 leading-tight">
              {t('home.hero_title')} <span className="text-blue-300">{t('home.hero_title_highlight')}</span>
            </h1>
            <p className="mt-4 text-xl text-blue-100 max-w-2xl leading-relaxed">
              {t('home.hero_desc')}
            </p>
            <div className="mt-10 flex flex-col sm:flex-row gap-4">
              <Link 
                to="/updates" 
                className="inline-flex items-center justify-center px-8 py-3 border border-transparent text-base font-medium rounded-lg text-blue-700 bg-white hover:bg-blue-50 md:text-lg transition-colors shadow-lg"
              >
                {t('home.hero_cta_updates')}
                <ArrowRight className="ml-2 -mr-1 h-5 w-5" />
              </Link>
              <Link 
                to="/profile" 
                className="inline-flex items-center justify-center px-8 py-3 border border-blue-300 text-base font-medium rounded-lg text-white hover:bg-blue-800 md:text-lg transition-colors bg-white/10 backdrop-blur-sm"
              >
                {t('home.hero_cta_profile')}
              </Link>
            </div>
            
            <div className="mt-12 grid grid-cols-1 sm:grid-cols-3 gap-6 text-blue-100/80 text-sm">
              <div className="flex items-center gap-2">
                <CheckCircle size={16} className="text-green-400" />
                <span>{t('home.feature_daily')}</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle size={16} className="text-green-400" />
                <span>{t('home.feature_free')}</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle size={16} className="text-green-400" />
                <span>{t('home.feature_compare')}</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        
        {/* Recent Updates Section */}
        <div className="mb-16">
          <div className="flex items-center justify-between mb-8">
            <div>
              <h2 className="text-3xl font-bold text-slate-900 tracking-tight">{t('home.recent_updates_title')}</h2>
              <p className="mt-2 text-slate-600">{t('home.recent_updates_subtitle')}</p>
            </div>
            <Link to="/updates" className="hidden sm:flex items-center text-blue-600 font-medium hover:text-blue-800 transition-colors">
              {t('home.all_updates')} <ArrowRight size={16} className="ml-1" />
            </Link>
          </div>
          
          <div className="grid gap-6">
            {updates.slice(0, 3).map((update) => (
              <UpdateCard key={update.id} update={update} />
            ))}
          </div>
          
          <div className="mt-6 text-center sm:hidden">
            <Link to="/updates" className="text-blue-600 font-medium hover:text-blue-800">
              {t('home.view_all_updates')} &rarr;
            </Link>
          </div>
        </div>

        {/* Categories Section */}
        <div className="mb-16">
          <div className="mb-8">
            <h2 className="text-3xl font-bold text-slate-900 tracking-tight">{t('home.law_categories_title')}</h2>
            <p className="mt-2 text-slate-600">{t('home.law_categories_subtitle')}</p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {laws.map((law) => (
              <LawCard key={law.id} law={law} />
            ))}
          </div>
        </div>

        {/* Features / Benefits Section */}
        <div className="bg-white rounded-2xl p-8 md:p-12 shadow-sm border border-slate-200">
          <div className="text-center max-w-3xl mx-auto mb-12">
            <h2 className="text-3xl font-bold text-slate-900 mb-4">{t('home.why_us_title')}</h2>
            <p className="text-slate-600">{t('home.why_us_subtitle')}</p>
          </div>
          
          <div className="grid md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="w-16 h-16 bg-blue-100 text-blue-600 rounded-full flex items-center justify-center mx-auto mb-4">
                <Zap size={32} />
              </div>
              <h3 className="text-xl font-semibold mb-2 text-slate-900">{t('home.why_us_speed_title')}</h3>
              <p className="text-slate-600 text-sm">{t('home.why_us_speed_desc')}</p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-green-100 text-green-600 rounded-full flex items-center justify-center mx-auto mb-4">
                <Search size={32} />
              </div>
              <h3 className="text-xl font-semibold mb-2 text-slate-900">{t('home.why_us_search_title')}</h3>
              <p className="text-slate-600 text-sm">{t('home.why_us_search_desc')}</p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-purple-100 text-purple-600 rounded-full flex items-center justify-center mx-auto mb-4">
                <Smartphone size={32} />
              </div>
              <h3 className="text-xl font-semibold mb-2 text-slate-900">{t('home.why_us_mobile_title')}</h3>
              <p className="text-slate-600 text-sm">{t('home.why_us_mobile_desc')}</p>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
}
