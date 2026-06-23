import { useState } from 'react';
import { Sparkles, AlertCircle, Copy, Check } from 'lucide-react';
import type { SpeechSupportResponse } from '../types';

interface SupportPanelProps {
  support: SpeechSupportResponse | null;
  isLoading: boolean;
  error: string | null;
  hasApiKey: boolean;
  hasTranscript: boolean;
  onGenerate: () => void;
  onOpenSettings: () => void;
}

interface CategoryConfig {
  key: keyof SpeechSupportResponse;
  emoji: string;
  label: string;
  color: string;
}

const CATEGORIES: CategoryConfig[] = [
  { key: 'questions', emoji: '💬', label: '質問', color: 'blue' },
  { key: 'opinions', emoji: '💡', label: '意見', color: 'amber' },
  { key: 'impressions', emoji: '🙂', label: '感想', color: 'green' },
  { key: 'humors', emoji: '😄', label: 'ユーモア', color: 'purple' },
];

function SupportCard({ text, category }: { text: string; category: CategoryConfig }) {
  const [copied, setCopied] = useState(false);

  const colorClasses = {
    blue: 'border-blue-200 dark:border-blue-800 hover:bg-blue-50 dark:hover:bg-blue-900/30',
    amber: 'border-amber-200 dark:border-amber-800 hover:bg-amber-50 dark:hover:bg-amber-900/30',
    green: 'border-green-200 dark:border-green-800 hover:bg-green-50 dark:hover:bg-green-900/30',
    purple: 'border-purple-200 dark:border-purple-800 hover:bg-purple-50 dark:hover:bg-purple-900/30',
  };

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      const textarea = document.createElement('textarea');
      textarea.value = text;
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand('copy');
      document.body.removeChild(textarea);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  return (
    <button
      type="button"
      onClick={handleCopy}
      className={`w-full text-left p-3 rounded-lg border transition-colors cursor-pointer group ${
        colorClasses[category.color as keyof typeof colorClasses]
      }`}
      aria-label={`${text} をコピー`}
    >
      <div className="flex items-start justify-between gap-2">
        <p className="text-sm">{text}</p>
        <span className="flex-shrink-0 opacity-0 group-hover:opacity-100 transition-opacity">
          {copied ? (
            <Check size={16} className="text-green-600" />
          ) : (
            <Copy size={16} className="text-gray-400" />
          )}
        </span>
      </div>
    </button>
  );
}

export function SupportPanel({
  support,
  isLoading,
  error,
  hasApiKey,
  hasTranscript,
  onGenerate,
  onOpenSettings,
}: SupportPanelProps) {
  return (
    <div className="flex flex-col h-full">
      <div className="flex items-center gap-2 mb-4">
        <button
          type="button"
          onClick={onGenerate}
          disabled={isLoading || !hasApiKey || !hasTranscript}
          className="btn btn-primary flex items-center gap-2"
          aria-label="発言サポートを生成"
        >
          <Sparkles size={16} className={isLoading ? 'animate-pulse' : ''} />
          発言サポートを生成
        </button>
      </div>

      {!hasApiKey && (
        <div className="bg-amber-50 dark:bg-amber-900/30 border border-amber-200 dark:border-amber-700 rounded-lg p-4 mb-4">
          <div className="flex items-start gap-2">
            <AlertCircle size={20} className="text-amber-600 dark:text-amber-400 flex-shrink-0 mt-0.5" />
            <div>
              <p className="text-sm text-amber-800 dark:text-amber-200">
                APIキーが設定されていません。
              </p>
              <button
                type="button"
                onClick={onOpenSettings}
                className="text-sm text-amber-700 dark:text-amber-300 underline hover:no-underline mt-1"
              >
                設定画面でGroq APIキーを入力してください
              </button>
            </div>
          </div>
        </div>
      )}

      {error && (
        <div className="bg-red-50 dark:bg-red-900/30 border border-red-200 dark:border-red-700 rounded-lg p-4 mb-4">
          <div className="flex items-start gap-2">
            <AlertCircle size={20} className="text-red-600 dark:text-red-400 flex-shrink-0 mt-0.5" />
            <p className="text-sm text-red-800 dark:text-red-200">{error}</p>
          </div>
        </div>
      )}

      <div className="flex-1 overflow-y-auto space-y-6">
        {support ? (
          CATEGORIES.map((category) => {
            const items = support[category.key];
            if (!items || items.length === 0) return null;

            return (
              <div key={category.key}>
                <h3 className="text-sm font-semibold mb-2 flex items-center gap-2">
                  <span>{category.emoji}</span>
                  {category.label}
                </h3>
                <div className="space-y-2">
                  {items.map((text, index) => (
                    <SupportCard
                      key={`${category.key}-${index}`}
                      text={text}
                      category={category}
                    />
                  ))}
                </div>
              </div>
            );
          })
        ) : (
          <p className="text-gray-500 dark:text-gray-400 text-center py-8">
            {hasTranscript
              ? '「発言サポートを生成」をクリックして発言案を取得'
              : '文字起こしを開始すると、発言サポートを生成できます'}
          </p>
        )}
      </div>
    </div>
  );
}
