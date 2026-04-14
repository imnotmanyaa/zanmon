import React, { useState } from 'react';
import { LawCard } from '../components/LawCard';
import { laws } from '../../data/mockData';
import { Search } from 'lucide-react';
import { useTranslation } from 'react-i18next';

export default function Catalog() {
  const [searchTerm, setSearchTerm] = useState('');
  const { t } = useTranslation();

  const filteredLaws = laws.filter(law => 
    law.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
    law.description.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="bg-slate-50 min-h-screen py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-slate-900 mb-4">{t('catalog.title')}</h1>
          <p className="text-xl text-slate-600 max-w-2xl mx-auto">
            {t('catalog.subtitle')}
          </p>
        </div>

        <div className="max-w-2xl mx-auto mb-12 relative">
          <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-slate-400 h-6 w-6" />
          <input
            type="text"
            placeholder={t('common.search_catalog')}
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-12 pr-4 py-4 border border-slate-300 rounded-xl shadow-sm focus:ring-2 focus:ring-blue-500 focus:border-transparent text-lg outline-none"
          />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredLaws.map((law) => (
            <LawCard key={law.id} law={law} />
          ))}
        </div>
      </div>
    </div>
  );
}
