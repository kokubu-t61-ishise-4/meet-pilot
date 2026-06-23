import { useRef, useEffect } from 'react';
import { RefreshCw, AlertCircle } from 'lucide-react';
import ReactMarkdown from 'react-markdown';

interface SummaryPanelProps {
  summary: string;
  isLoading: boolean;
  error: string | null;
  hasApiKey: boolean;
  hasTranscript: boolean;
  onGenerate: () => void;
  onOpenSettings: () => void;
}

export function SummaryPanel({
  summary,
  isLoading,
  error,
  hasApiKey,
  hasTranscript,
  onGenerate,
  onOpenSettings,
}: SummaryPanelProps) {
  const contentRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (contentRef.current && summary) {
      contentRef.current.scrollTop = contentRef.current.scrollHeight;
    }
  }, [summary]);

  return (
    <div className="flex flex-col h-full">
      <div className="flex items-center gap-2 mb-4">
        <button
          type="button"
          onClick={onGenerate}
          disabled={isLoading || !hasApiKey || !hasTranscript}
          className="btn btn-primary flex items-center gap-2"
          aria-label="要約を更新"
        >
          <RefreshCw size={16} className={isLoading ? 'animate-spin' : ''} />
          要約を更新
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

      <div
        ref={contentRef}
        className="flex-1 overflow-y-auto bg-gray-50 dark:bg-gray-900 rounded-lg p-4"
      >
        {summary ? (
          <div className="prose dark:prose-invert max-w-none">
            <ReactMarkdown>{summary}</ReactMarkdown>
          </div>
        ) : (
          <p className="text-gray-500 dark:text-gray-400 text-center py-8">
            {hasTranscript
              ? '「要約を更新」をクリックして要約を生成'
              : '文字起こしを開始すると、会議内容を要約できます'}
          </p>
        )}
      </div>
    </div>
  );
}
