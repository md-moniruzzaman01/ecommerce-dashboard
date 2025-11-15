import { LucideIcon } from 'lucide-react';

type StatCardProps = {
  icon: LucideIcon;
  label: string;
  value: string;
};

const StatCard = ({ icon: Icon, label, value }: StatCardProps) => {
  return (
    <div className="flex items-center space-x-4 bg-white dark:bg-secondary p-6 rounded-2xl shadow-sm border border-gray-500">
      <div className="p-3 bg-indigo-100 text-indigo-600 rounded-xl">
        <Icon className="w-6 h-6" />
      </div>
      <div>
        <p className="text-sm text-gray-500 dark:text-white">{label}</p>
        <p className="text-lg font-semibold text-gray-900 dark:text-white">
          {value}
        </p>
      </div>
    </div>
  );
};

export default StatCard;
