import React from 'react';
import { useParams, Link } from 'react-router';
import { laws, updates } from '../../data/mockData';
import { UpdateCard } from '../components/UpdateCard';
import { ArrowLeft, Book, Calendar, Info } from 'lucide-react';
import { format } from 'date-fns';
import { ru, kk } from 'date-fns/locale';
import { useTranslation } from 'react-i18next';

export default function LawDetail() {
  const { id } = useParams<{ id: string }>();
  const { t, i18n } = useTranslation();
  const law = laws.find(l => l.id === id);

  if (!law) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[50vh] text-slate-500">
        <h1 className="text-2xl font-bold mb-4">{t('law_detail.not_found')}</h1>
        <Link to="/catalog" className="text-blue-600 hover:text-blue-800">{t('law_detail.back_to_catalog')}</Link>
      </div>
    );
  }

  const lawUpdates = updates.filter(u => u.lawId === id);
  const dateLocale = i18n.language === 'kk' ? kk : ru;

  return (
    <div className="bg-slate-50 min-h-screen py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-4xl mx-auto">
        <Link to="/catalog" className="inline-flex items-center text-slate-500 hover:text-slate-800 mb-8 transition-colors">
          <ArrowLeft size={16} className="mr-2" />
          {t('law_detail.back_link')}
        </Link>

        <div className="bg-white rounded-2xl shadow-sm border border-slate-200 p-8 mb-8">
          <div className="flex items-start justify-between">
            <div>
              <span className={`inline-block px-3 py-1 rounded-full text-xs font-semibold mb-4
                ${law.category === 'criminal' ? 'bg-red-100 text-red-800' : 
                  law.category === 'civil' ? 'bg-blue-100 text-blue-800' :
                  law.category === 'tax' ? 'bg-green-100 text-green-800' : 'bg-purple-100 text-purple-800'}
              `}>
                {law.category === 'criminal' ? t('law_detail.criminal_law') :
                 law.category === 'civil' ? t('law_detail.civil_law') :
                 law.category === 'tax' ? t('law_detail.tax_law') : t('law_detail.constitutional_law')}
              </span>
              <h1 className="text-3xl md:text-4xl font-bold text-slate-900 mb-4">{law.title}</h1>
              <p className="text-lg text-slate-600 mb-6 leading-relaxed">
                {law.description}
              </p>
              
              <div className="flex items-center gap-6 text-sm text-slate-500">
                <div className="flex items-center gap-2">
                  <Calendar size={16} />
                  <span>{t('law_detail.last_updated', { date: format(new Date(law.lastUpdated), 'd MMMM yyyy', { locale: dateLocale }) })}</span>
                </div>
                <div className="flex items-center gap-2">
                  <Book size={16} />
                  <span>{t('law_detail.status')}</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        <h2 className="text-2xl font-bold text-slate-900 mb-6 flex items-center gap-2">
          <Info className="text-blue-600" />
          {t('law_detail.history_title')}
        </h2>

        <div className="space-y-6">
          {lawUpdates.length > 0 ? (
            lawUpdates.map(update => (
              <UpdateCard key={update.id} update={update} />
            ))
          ) : (
            <div className="text-center py-12 bg-white rounded-xl border border-slate-200 text-slate-500">
              <p>{t('law_detail.no_updates')}</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
