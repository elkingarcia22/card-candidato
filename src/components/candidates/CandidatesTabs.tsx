interface CandidatesTabsProps {
  tabs: readonly string[];
  activeTab: string;
  onSelect: (tab: string) => void;
}

export function CandidatesTabs({ tabs, activeTab, onSelect }: CandidatesTabsProps) {
  return (
    <div className="tabs" role="tablist">
      {tabs.map((tab) => (
        <button
          key={tab}
          type="button"
          role="tab"
          className="tabs__item"
          aria-selected={tab === activeTab}
          onClick={() => onSelect(tab)}
        >
          {tab}
        </button>
      ))}
    </div>
  );
}
