// Tabs.tsx
interface TabsProps {
  activeTab: number;
  setActiveTab: (tab: number) => void;
}

const Tabs = ({ activeTab, setActiveTab }: TabsProps) => {
  return (
    <div className="flex border-b mb-6">
      {['General Detail', 'Product Images', 'Meta Data', 'Finish'].map(
        (tab, index) => (
          <button
            key={index}
            onClick={() => setActiveTab(index)}
            className={`py-2 px-4 text-sm font-medium border-b ${
              activeTab === index
                ? 'border-primary text-primary'
                : 'text-gray-500 '
            }`}
          >
            {tab}
          </button>
        )
      )}
    </div>
  );
};

export default Tabs;
