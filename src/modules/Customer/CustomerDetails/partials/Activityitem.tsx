const statusColors = {
  blue: "bg-blue-50 text-blue-700",
  green: "bg-green-50 text-green-700",
  yellow: "bg-yellow-50 text-yellow-700",
  purple: "bg-purple-50 text-purple-700",
};

const ActivityItem = ({
  icon: Icon,
  title,
  time,
  status,
  statusColor,
}: {
  icon: any;
  title: string;
  time: string;
  status: string;
  statusColor: keyof typeof statusColors;
}) => (
  <div className="flex items-center space-x-4 p-4 hover:bg-gray-50 rounded-lg transition-colors">
    <div
      className={`w-10 h-10 rounded-full ${statusColors[statusColor]} flex items-center justify-center`}
    >
      <Icon className="w-5 h-5" />
    </div>
    <div className="flex-1">
      <h4 className="text-sm font-medium text-gray-900">{title}</h4>
      <p className="text-sm text-gray-500">{time}</p>
    </div>
    <span
      className={`px-3 py-1 rounded-full text-sm font-medium ${statusColors[statusColor]}`}
    >
      {status}
    </span>
  </div>
);

export default ActivityItem;
