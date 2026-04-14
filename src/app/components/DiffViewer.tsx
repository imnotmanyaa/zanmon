import React from 'react';
import { clsx } from 'clsx';
import { ArrowRight, History } from 'lucide-react';
import { useTranslation } from 'react-i18next';

interface DiffViewerProps {
  oldText: string;
  newText: string;
}

export function DiffViewer({ oldText, newText }: DiffViewerProps) {
  const { t } = useTranslation();
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
      {/* Old Version */}
      <div className="bg-red-50 border border-red-100 rounded-lg p-4 relative">
        <div className="absolute top-0 right-0 bg-red-100 text-red-800 text-xs font-semibold px-2 py-1 rounded-bl-lg rounded-tr-lg flex items-center gap-1">
          <History size={12} />
          <span>{t('diff.before')}</span>
        </div>
        <p className="text-sm text-red-900 font-mono whitespace-pre-wrap leading-relaxed">
          {oldText}
        </p>
      </div>

      {/* New Version */}
      <div className="bg-green-50 border border-green-100 rounded-lg p-4 relative">
        <div className="absolute top-0 right-0 bg-green-100 text-green-800 text-xs font-semibold px-2 py-1 rounded-bl-lg rounded-tr-lg flex items-center gap-1">
          <ArrowRight size={12} />
          <span>{t('diff.after')}</span>
        </div>
        <p className="text-sm text-green-900 font-mono whitespace-pre-wrap leading-relaxed">
          {newText}
        </p>
      </div>
    </div>
  );
}
