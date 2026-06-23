import { Settings, Moon, Sun, Monitor } from 'lucide-react';

interface HeaderProps {
  mode: 'light' | 'dark' | 'system';
  onToggleTheme: () => void;
  onOpenSettings: () => void;
}

export function Header({ mode, onToggleTheme, onOpenSettings }: HeaderProps) {
  const ThemeIcon = mode === 'light' ? Sun : mode === 'dark' ? Moon : Monitor;
  const themeLabel = mode === 'light' ? 'ライト' : mode === 'dark' ? 'ダーク' : 'システム';

  return (
    <header className="bg-white dark:bg-gray-800 border-b border-gray-200 dark:border-gray-700 px-4 py-3 flex items-center justify-between">
      <h1 className="text-xl font-bold text-blue-600 dark:text-blue-400 flex items-center gap-2">
        <span role="img" aria-label="microphone">🎤</span>
        MeetPilot
      </h1>
      <div className="flex items-center gap-2">
        <button
          type="button"
          onClick={onToggleTheme}
          className="btn-icon flex items-center gap-1 text-sm"
          aria-label={`テーマ切替: ${themeLabel}`}
          title={`テーマ: ${themeLabel}`}
        >
          <ThemeIcon size={20} />
          <span className="hidden sm:inline text-gray-600 dark:text-gray-300">{themeLabel}</span>
        </button>
        <button
          type="button"
          onClick={onOpenSettings}
          className="btn-icon"
          aria-label="設定を開く"
        >
          <Settings size={20} />
        </button>
      </div>
    </header>
  );
}
