import React, { useState } from 'react';
import { updates, LawUpdate } from '../../data/mockData';
import { UpdateCard } from '../components/UpdateCard';
import { Search, Filter, X } from 'lucide-react';
import { clsx } from 'clsx';
import { useTranslation } from 'react-i18next';

export default function Updates() {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);
  const { t } = useTranslation();

  const CATEGORY_LAW_IDS: Record<string, string[]> = {
    criminal: ['crim-code', 'upk'],
    civil: ['civil-code', 'gpk'],
    constitutional: ['constitution'],
    tax: ['tax-code'],
  };

  const filteredUpdates = updates.filter(update => {
    const matchesSearch = update.summary.toLowerCase().includes(searchTerm.toLowerCase()) ||
      update.article.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = selectedCategory
      ? (CATEGORY_LAW_IDS[selectedCategory] ?? []).includes(update.lawId)
      : true;
    return matchesSearch && matchesCategory;
  });

  const categories = [
    { key: 'criminal', label: t('updates.filter_criminal') },
    { key: 'civil', label: t('updates.filter_civil') },
    { key: 'constitutional', label: t('updates.filter_constitutional') },
    { key: 'tax', label: t('updates.filter_tax') },
  ];

  return (
    <div className="bg-slate-50 min-h-screen py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-4xl mx-auto">
        <div className="mb-8 text-center">
          <h1 className="text-3xl font-bold text-slate-900 mb-4">{t('updates.title')}</h1>
          <p className="text-slate-600 max-w-2xl mx-auto">
            {t('updates.subtitle')}
          </p>
        </div>

        {/* Search and Filter */}
        <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-6 mb-8">
          <div className="flex flex-col md:flex-row gap-4">
            <div className="relative flex-grow">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-slate-400 h-5 w-5" />
              <input
                type="text"
                placeholder={t('common.search_updates')}
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-10 pr-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-all"
              />
            </div>
            <div className="flex gap-2 overflow-x-auto pb-2 md:pb-0">
              {['Уголовный', 'Гражданский', 'Налоговый'].map((cat, index) => {
                // Determine label based on hardcoded categories for now, or map them.
                // Since data is hardcoded in Russian, filtering relies on Russian strings.
                // This is a limitation of not having translated data yet.
                // For UI, I should show translated labels, but pass Russian values to filter if data is Russian.
                const label = index === 0 ? t('updates.filter_criminal') : index === 1 ? t('updates.filter_civil') : t('updates.filter_tax');
                return (
                  <button
                    key={cat}
                    onClick={() => setSelectedCategory(selectedCategory === cat ? null : cat)}
                    className={clsx(
                      "px-4 py-2 rounded-lg text-sm font-medium whitespace-nowrap transition-colors border",
                      selectedCategory === cat
                        ? "bg-blue-100 text-blue-700 border-blue-200"
                        : "bg-white text-slate-600 border-slate-200 hover:bg-slate-50"
                    )}
                  >
                    {label}
                  </button>
                )
              })}
              {selectedCategory && (
                <button
                  onClick={() => setSelectedCategory(null)}
                  className="px-2 py-2 rounded-lg text-slate-400 hover:text-slate-600 hover:bg-slate-100"
                >
                  <X size={20} />
                </button>
              )}
            </div>
          </div>
        </div>

        {/* Updates Feed */}
        <div className="space-y-6">
          {filteredUpdates.length > 0 ? (
            filteredUpdates.map((update) => (
              <UpdateCard key={update.id} update={update} />
            ))
          ) : (
            <div className="text-center py-12 text-slate-500">
              <Search className="h-12 w-12 mx-auto text-slate-300 mb-4" />
              <p>{t('common.no_results')}</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
