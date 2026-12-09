export function Tabs({ tabs = [], activeTab, onChange }) {
  return (
    <div>
      <div
        role="tablist"
        className="flex flex-wrap gap-2 border-b border-slate-200 pb-3 dark:border-slate-800"
      >
        {tabs.map((tab) => {
          const isActive = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              role="tab"
              aria-selected={isActive}
              onClick={() => onChange(tab.id)}
              className={`rounded-xl px-4 py-2 text-sm font-semibold transition ${
                isActive
                  ? 'bg-[var(--sk-accent)] text-white shadow-2xs'
                  : 'text-[var(--sk-text-muted)] hover:bg-[var(--sk-bg-alt)] hover:text-[var(--sk-text)]'
              }`}
            >
              {tab.label}
            </button>
          );
        })}
      </div>
    </div>
  );
}
