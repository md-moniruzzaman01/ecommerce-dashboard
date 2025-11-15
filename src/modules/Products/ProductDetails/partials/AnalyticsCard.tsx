import { BarChart3 } from 'lucide-react';

const AnalyticsCard = () => {
  return (
    <div className="bg-white rounded-xl shadow-sm p-6">
      <h2 className="text-lg font-semibold text-gray-900 mb-4 flex items-center">
        <BarChart3 className="w-5 h-5 mr-2 text-indigo-600" />
        Performance Metrics
      </h2>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-gray-50 rounded-lg p-4">
          <div className="text-sm text-gray-600">Views (30 days)</div>
          <div className="text-2xl font-bold text-gray-900">1,234</div>
          <div className="text-sm text-green-600">↑ 12% vs last month</div>
        </div>
        <div className="bg-gray-50 rounded-lg p-4">
          <div className="text-sm text-gray-600">Sales (30 days)</div>
          <div className="text-2xl font-bold text-gray-900">85</div>
          <div className="text-sm text-green-600">↑ 8% vs last month</div>
        </div>
        <div className="bg-gray-50 rounded-lg p-4">
          <div className="text-sm text-gray-600">Revenue (30 days)</div>
          <div className="text-2xl font-bold text-gray-900">$12,450</div>
          <div className="text-sm text-green-600">↑ 15% vs last month</div>
        </div>
      </div>
    </div>
  );
};

export default AnalyticsCard;
