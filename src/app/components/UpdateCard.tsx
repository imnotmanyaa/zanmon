import React, { useState } from 'react';
import { format } from 'date-fns';
import { ru, kk } from 'date-fns/locale';
import { ChevronDown, ChevronUp, Scale, AlertTriangle, FileText, CheckCircle } from 'lucide-react';
import { LawUpdate } from '../../data/mockData';
import { clsx } from 'clsx';
import { DiffViewer } from './DiffViewer';
import { motion, AnimatePresence } from 'motion/react';
import { useTranslation } from 'react-i18next';

interface UpdateCardProps {
  update: LawUpdate;
}

export function UpdateCard({ update }: UpdateCardProps) {
  const [isExpanded, setIsExpanded] = useState(false);
  const { t, i18n } = useTranslation();

  const getLawIcon = (lawTitle: string) => {
    if (lawTitle.includes('Уголовный') || lawTitle.includes('Қылмыстық')) return <AlertTriangle className="text-red-500" />;
    if (lawTitle.includes('Гражданский') || lawTitle.includes('Азаматтық')) return <Scale className="text-blue-500" />;
    if (lawTitle.includes('Налоговый') || lawTitle.includes('Салық')) return <FileText className="text-green-500" />;
    return <CheckCircle className="text-purple-500" />;
  };

  const dateLocale = i18n.language === 'kk' ? kk : ru;

  return (
    <div className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden hover:shadow-md transition-shadow duration-200">
      <div
        className="p-5 cursor-pointer"
        onClick={() => setIsExpanded(!isExpanded)}
      >
        <div className="flex items-start justify-between">
          <div className="flex items-start gap-4">
            <div className="bg-slate-50 p-2 rounded-lg border border-slate-100 hidden sm:block">
              {getLawIcon(update.lawTitle)}
            </div>
            <div>
              <div className="flex items-center gap-2 mb-1">
                <span className="text-xs font-semibold px-2 py-0.5 rounded-full bg-slate-100 text-slate-600">
                  {update.lawTitle}
                </span>
                <span className="text-xs text-slate-400">
                  {format(new Date(update.date), 'd MMMM yyyy', { locale: dateLocale })}
                </span>
              </div>
              <h3 className="font-semibold text-lg text-slate-900 mb-1 leading-tight">
                {update.article}
              </h3>
              <p className="text-slate-600 text-sm leading-relaxed">
                {update.summary}
              </p>
            </div>
          </div>
          <button
            className="text-slate-400 hover:text-slate-600 transition-colors"
            aria-label={isExpanded ? t('update_card.collapse') : t('update_card.expand')}
          >
            {isExpanded ? <ChevronUp size={20} /> : <ChevronDown size={20} />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {isExpanded && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="overflow-hidden bg-slate-50 border-t border-slate-100"
          >
            <div className="p-5 pt-2">
              <h4 className="text-xs font-semibold text-slate-500 uppercase tracking-wider mb-3">{t('home.feature_compare')}</h4>
              <DiffViewer oldText={update.oldText} newText={update.newText} />
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
