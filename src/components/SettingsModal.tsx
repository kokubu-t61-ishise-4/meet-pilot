import { X, Key, Globe, Trash2 } from 'lucide-react';
import type { Settings } from '../types';

interface SettingsModalProps {
  isOpen: boolean;
  settings: Settings;
  onClose: () => void;
  onUpdate: (updates: Partial<Settings>) => void;
  onClearTranscript: () => void;
}

export function SettingsModal({
  isOpen,
  settings,
  onClose,
  onUpdate,
  onClearTranscript,
}: SettingsModalProps) {
  if (!isOpen) return null;

  const handleBackdropClick = (e: React.MouseEvent) => {
    if (e.target === e.currentTarget) {
      onClose();
    }
  };

  return (
    <div
      className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50"
      onClick={handleBackdropClick}
      role="dialog"
      aria-modal="true"
      aria-labelledby="settings-title"
    >
      <div className="bg-white dark:bg-gray-800 rounded-lg shadow-xl max-w-md w-full max-h-[90vh] overflow-y-auto">
        <div className="flex items-center justify-between p-4 border-b border-gray-200 dark:border-gray-700">
          <h2 id="settings-title" className="text-lg font-semibold">設定</h2>
          <button
            type="button"
            onClick={onClose}
            className="btn-icon"
            aria-label="閉じる"
          >
            <X size={20} />
          </button>
        </div>

        <div className="p-4 space-y-6">
          <div>
            <label htmlFor="api-key" className="flex items-center gap-2 text-sm font-medium mb-2">
              <Key size={16} />
              Groq APIキー
            </label>
            <input
              id="api-key"
              type="password"
              className="input"
              value={settings.apiKey}
              onChange={(e) => onUpdate({ apiKey: e.target.value })}
              placeholder="gsk_xxxxxxxxxxxxxxxx"
            />
            <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">
              <a
                href="https://console.groq.com/keys"
                target="_blank"
                rel="noopener noreferrer"
                className="text-blue-600 dark:text-blue-400 hover:underline"
              >
                Groq Console
              </a>
              から無料で取得できます
            </p>
          </div>

          <div>
            <label htmlFor="language" className="flex items-center gap-2 text-sm font-medium mb-2">
              <Globe size={16} />
              音声認識の言語
            </label>
            <select
              id="language"
              className="input"
              value={settings.language}
              onChange={(e) => onUpdate({ language: e.target.value })}
            >
              <option value="ja-JP">日本語</option>
              <option value="en-US">English (US)</option>
              <option value="zh-CN">中文 (简体)</option>
              <option value="ko-KR">한국어</option>
            </select>
          </div>

          <div className="pt-4 border-t border-gray-200 dark:border-gray-700">
            <button
              type="button"
              onClick={() => {
                if (confirm('文字起こしをすべてクリアしますか？')) {
                  onClearTranscript();
                  onClose();
                }
              }}
              className="btn btn-danger flex items-center gap-2 w-full justify-center"
            >
              <Trash2 size={16} />
              文字起こしをクリア
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
