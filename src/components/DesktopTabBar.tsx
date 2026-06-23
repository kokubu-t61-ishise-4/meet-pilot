type RightTab = 'summary' | 'support';

interface DesktopTabBarProps {
  activeTab: RightTab;
  onTabChange: (tab: RightTab) => void;
}

const TABS: { id: RightTab; label: string }[] = [
  { id: 'summary', label: '要約' },
  { id: 'support', label: '発言サポート' },
];

export function DesktopTabBar({ activeTab, onTabChange }: DesktopTabBarProps) {
  return (
    <div className="flex border-b border-gray-200 dark:border-gray-700 mb-4" role="tablist">
      {TABS.map((tab) => (
        <button
          key={tab.id}
          type="button"
          role="tab"
          aria-selected={activeTab === tab.id}
          onClick={() => onTabChange(tab.id)}
          className={`px-4 py-2 text-sm font-medium transition-colors ${
            activeTab === tab.id
              ? 'text-blue-600 dark:text-blue-400 border-b-2 border-blue-600 dark:border-blue-400'
              : 'text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-gray-200'
          }`}
        >
          {tab.label}
        </button>
      ))}
    </div>
  );
}
