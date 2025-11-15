interface StatCardProps {
  title: string;
  value: number | string;
  icon: React.ReactNode;
  chartData?: any;
}

const StatCard: React.FC<StatCardProps> = ({ title, value, icon }) => {
  return (
    <div className="bg-white rounded-3xl shadow-lg border border-gray-200 p-6 transition-all transform hover:scale-105 hover:shadow-2xl">
      <div className="flex justify-between items-center space-x-4">
        <div className="flex items-center justify-center w-12 h-12 bg-gray-200 text-gray-800 rounded-full">
          {icon}
        </div>
        <div className="flex flex-col items-end">
          <h3 className="text-3xl font-semibold text-gray-800">{value}</h3>
          <p className="text-sm text-gray-600">{title}</p>
        </div>
      </div>
    </div>
  );
};

export default StatCard;
