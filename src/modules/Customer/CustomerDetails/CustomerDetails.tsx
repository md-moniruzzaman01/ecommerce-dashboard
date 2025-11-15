import { useParams } from 'react-router-dom';
import { customers } from '../CustomerList/config/constants';
import {
  ArrowLeft,
  Mail,
  MapPin,
  Phone,
  ShoppingBag,
  Calendar,
  CreditCard,
} from 'lucide-react';
import StatCard from './partials/StatCard';
import ActivityItem from './partials/Activityitem';

const CustomerDetails = () => {
  const { id } = useParams();

  const customer = customers.find(
    customer => customer.id === parseInt(id || '0')
  );

  if (!customer) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center bg-white dark:bg-secondary px-8 py-6 rounded-xl shadow-lg border border-red-100 dark:border-red-600">
          <h2 className="text-xl font-semibold text-gray-900 dark:text-gray-100 mb-2">
            Customer Not Found
          </h2>
          <p className="text-gray-600 dark:text-gray-300">
            The requested customer profile could not be found.
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="dark:bg-secondary/70 m-20 border dark:border-gray-700 rounded-2xl shadow-sm bg-white">
      <div className="max-w-7xl mx-auto px-4 py-8 sm:px-6 lg:px-8">
        <button
          onClick={() => window.history.back()}
          className="group flex items-center text-sm font-medium hover:text-green-500 mb-8 text-primary dark:text-gray-300"
        >
          <ArrowLeft className="w-4 h-4 mr-2 group-hover:-translate-x-1 transition-transform text-primary dark:text-gray-300" />
          Back to Customer List
        </button>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-1 bg-white dark:bg-gray-800 rounded-2xl shadow-sm border border-gray-100 dark:border-gray-700 overflow-hidden">
            <div className="relative h-32 bg-gradient-to-r from-indigo-500 to-purple-600">
              <div className="absolute -bottom-12 left-6">
                <img
                  src={customer.image}
                  alt={customer.name}
                  className="w-24 h-24 rounded-xl border-4 border-white dark:border-gray-900 shadow-md object-cover"
                />
              </div>
            </div>

            <div className="pt-16 px-6 pb-6">
              <h1 className="text-2xl font-bold text-gray-900 dark:text-gray-100">
                {customer.name}
              </h1>
              <div className="mt-4 space-y-3">
                <div className="flex items-center text-gray-500 dark:text-gray-300">
                  <Mail className="w-4 h-4 mr-2" />
                  <span className="text-sm">{customer.email}</span>
                </div>
                <div className="flex items-center text-gray-500 dark:text-gray-300">
                  <MapPin className="w-4 h-4 mr-2" />
                  <span className="text-sm">{customer.country}</span>
                </div>
                <div className="flex items-center text-gray-500 dark:text-gray-300">
                  <Phone className="w-4 h-4 mr-2" />
                  <span className="text-sm">+1 (555) 123-4567</span>
                </div>
              </div>
            </div>
          </div>

          <div className="lg:col-span-2 space-y-8">
            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
              <StatCard
                icon={Calendar}
                label="Member Since"
                value={customer.registered}
              />
              <StatCard
                icon={ShoppingBag}
                label="Total Purchases"
                value="47 orders"
              />
              <StatCard
                icon={CreditCard}
                label="Total Spent"
                value={customer.bill}
              />
            </div>

            <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-sm border border-gray-100 dark:border-gray-700">
              <div className="p-6 border-b border-gray-100 dark:border-gray-700">
                <h2 className="text-lg font-semibold text-gray-900 dark:text-gray-100">
                  Recent Activity
                </h2>
              </div>
              <div className="divide-y divide-gray-100 dark:divide-gray-700">
                <ActivityItem
                  icon={ShoppingBag}
                  title="Placed a new order"
                  time="2 hours ago"
                  status="Processing"
                  statusColor="blue"
                />
                <ActivityItem
                  icon={ShoppingBag}
                  title="Placed a new order"
                  time="2 hours ago"
                  status="Processing"
                  statusColor="blue"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CustomerDetails;
