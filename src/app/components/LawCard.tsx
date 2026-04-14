import React from 'react';
import { NavLink } from 'react-router';
import { Scale, FileText, Briefcase, Book, ArrowRight } from 'lucide-react';
import { Law } from '../../data/mockData';
import { useTranslation } from 'react-i18next';

interface LawCardProps {
  law: Law;
}

export function LawCard({ law }: LawCardProps) {
  const { t } = useTranslation();

  const getIcon = (category: string) => {
    switch (category) {
      case 'criminal': return <Scale className="text-red-600" />;
      case 'civil': return <Briefcase className="text-blue-600" />;
      case 'constitutional': return <Book className="text-purple-600" />;
      case 'tax': return <FileText className="text-green-600" />;
      default: return <FileText className="text-slate-600" />;
    }
  };

  const getBgColor = (category: string) => {
    switch (category) {
      case 'criminal': return 'bg-red-50 group-hover:bg-red-100';
      case 'civil': return 'bg-blue-50 group-hover:bg-blue-100';
      case 'constitutional': return 'bg-purple-50 group-hover:bg-purple-100';
      case 'tax': return 'bg-green-50 group-hover:bg-green-100';
      default: return 'bg-slate-50 group-hover:bg-slate-100';
    }
  };

  const getTextColor = (category: string) => {
    switch (category) {
      case 'criminal': return 'text-red-700';
      case 'civil': return 'text-blue-700';
      case 'constitutional': return 'text-purple-700';
      case 'tax': return 'text-green-700';
      default: return 'text-slate-700';
    }
  };

  return (
    <NavLink 
      to={`/law/${law.id}`} 
      className="group block p-6 bg-white rounded-xl shadow-sm border border-slate-200 hover:shadow-md transition-all duration-200 relative overflow-hidden"
    >
      <div className={`absolute top-0 right-0 p-4 opacity-10 transform translate-x-4 -translate-y-4 group-hover:translate-x-2 group-hover:-translate-y-2 transition-transform duration-500`}>
        {React.cloneElement(getIcon(law.category) as React.ReactElement, { size: 96 })}
      </div>

      <div className="relative z-10 flex flex-col h-full">
        <div className={`w-12 h-12 rounded-lg flex items-center justify-center mb-4 transition-colors ${getBgColor(law.category)}`}>
          {getIcon(law.category)}
        </div>
        
        <h3 className="text-lg font-bold text-slate-900 mb-2 leading-tight group-hover:text-blue-600 transition-colors">
          {law.title}
        </h3>
        
        <p className="text-slate-600 text-sm mb-4 line-clamp-3 flex-grow">
          {law.description}
        </p>
        
        <div className="mt-auto flex items-center justify-between text-xs font-medium text-slate-500 pt-4 border-t border-slate-100">
          <span>{t('law_card.last_updated', { date: law.lastUpdated })}</span>
          <span className={`flex items-center gap-1 ${getTextColor(law.category)} group-hover:translate-x-1 transition-transform`}>
            {t('common.read_more')} <ArrowRight size={14} />
          </span>
        </div>
      </div>
    </NavLink>
  );
}
