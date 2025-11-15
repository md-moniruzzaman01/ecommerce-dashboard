import { useParams } from 'react-router-dom';
import { coupon } from '../CouponList/config/constants';
import {
  Calendar,
  Tag,
  Clock,
  CheckCircle,
  Copy,
  AlertCircle,
  Sparkles,
  Info,
} from 'lucide-react';

const CouponDetails = () => {
  const { id } = useParams();
  const couponDetails = coupon.find(
    coupon => coupon.id === parseInt(id || '0')
  );

  if (!couponDetails) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-indigo-50 to-pink-50">
        <div className="bg-white/80 backdrop-blur-xl p-8  shadow-xl max-w-md w-full text-center border border-white/20">
          <div className="bg-red-50 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-4">
            <AlertCircle className="w-10 h-10 text-red-500" />
          </div>
          <h2 className="text-2xl font-bold text-gray-900 mb-2">
            Coupon Not Found
          </h2>
          <p className="text-gray-600">
            This coupon might have expired or been removed.
          </p>
        </div>
      </div>
    );
  }

  const isActive = couponDetails.status === 'active';
  const discountText =
    couponDetails.type === 'percentage'
      ? `${couponDetails.discount}%`
      : `$${couponDetails.discount}`;

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-50 to-pink-50 p-4 sm:p-6 lg:p-8">
      <div className="w-full mx-auto">
        {/* Main Card */}
        <div className="bg-white/80 backdrop-blur-xl rounded-xl shadow-xl overflow-hidden border border-white/20">
          {/* Header */}
          <div className="relative bg-primary dark:bg-secondary p-8 sm:p-10">
            <div className="relative">
              <div className="flex items-center justify-between mb-6">
                <div className="flex items-center space-x-2">
                  <Sparkles className="w-6 h-6 text-indigo-200" />
                  <h1 className="text-2xl font-bold text-secondary dark:text-primary">
                    Discount Coupon
                  </h1>
                </div>
                <div
                  className={`px-4 py-1.5 rounded-full ${
                    isActive
                      ? 'bg-green-500/20 text-green-200'
                      : 'bg-red-500/20 text-red-200'
                  } text-sm font-medium`}
                >
                  {isActive ? 'Active' : 'Inactive'}
                </div>
              </div>

              <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                <div>
                  <div className="text-5xl font-bold text-white mb-2 flex items-center gap-2">
                    {discountText}
                    <span className="text-2xl text-indigo-200">OFF</span>
                  </div>
                  <p className="text-indigo-200 text-sm">
                    Valid until {couponDetails.end_date}
                  </p>
                </div>

                <div className="flex items-center gap-3">
                  <div className="bg-white/10 backdrop-blur px-6 py-3 rounded-2xl border border-white/20">
                    <p className="text-xs text-indigo-200 mb-1">Coupon Code</p>
                    <div className="flex items-center gap-3">
                      <code className="font-mono text-xl font-bold text-white">
                        {couponDetails.code}
                      </code>
                      <button
                        onClick={() =>
                          navigator.clipboard.writeText(couponDetails.code)
                        }
                        className="p-2 hover:bg-white/10 rounded-lg transition-colors"
                        title="Copy code"
                      >
                        <Copy className="w-4 h-4 text-indigo-200" />
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Content */}
          <div className="p-8">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {/* Validity Details */}
              <div className="bg-gradient-to-br from-violet-50 to-indigo-50 rounded-2xl p-6">
                <div className="flex items-center gap-2 mb-4">
                  <Clock className="w-5 h-5 text-violet-600" />
                  <h2 className="font-semibold text-gray-900">
                    Validity Period
                  </h2>
                </div>
                <div className="space-y-4">
                  <div className="flex items-center gap-4 bg-white/60 backdrop-blur rounded-xl p-3">
                    <Calendar className="w-5 h-5 text-violet-500" />
                    <div>
                      <p className="text-sm text-gray-600">Start Date</p>
                      <p className="font-medium text-gray-900">
                        {couponDetails.start_date}
                      </p>
                    </div>
                  </div>
                  <div className="flex items-center gap-4 bg-white/60 backdrop-blur rounded-xl p-3">
                    <Calendar className="w-5 h-5 text-violet-500" />
                    <div>
                      <p className="text-sm text-gray-600">End Date</p>
                      <p className="font-medium text-gray-900">
                        {couponDetails.end_date}
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Discount Info */}
              <div className="bg-gradient-to-br from-violet-50 to-indigo-50 rounded-2xl p-6">
                <div className="flex items-center gap-2 mb-4">
                  <Tag className="w-5 h-5 text-violet-600" />
                  <h2 className="font-semibold text-gray-900">
                    Discount Information
                  </h2>
                </div>
                <div className="space-y-4">
                  <div className="flex items-center gap-4 bg-white/60 backdrop-blur rounded-xl p-3">
                    <Info className="w-5 h-5 text-violet-500" />
                    <div>
                      <p className="text-sm text-gray-600">Type</p>
                      <p className="font-medium text-gray-900 capitalize">
                        {couponDetails.type}
                      </p>
                    </div>
                  </div>
                  <div className="flex items-center gap-4 bg-white/60 backdrop-blur rounded-xl p-3">
                    <Sparkles className="w-5 h-5 text-violet-500" />
                    <div>
                      <p className="text-sm text-gray-600">Value</p>
                      <p className="font-medium text-gray-900">
                        {discountText} off
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Terms */}
            <div className="mt-8">
              <div className="bg-gradient-to-br from-violet-50 to-indigo-50 rounded-2xl p-6">
                <h3 className="font-semibold text-gray-900 mb-4">
                  Terms & Conditions
                </h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="flex items-start gap-3 bg-white/60 backdrop-blur rounded-xl p-3">
                    <CheckCircle className="w-5 h-5 text-violet-500 mt-0.5" />
                    <p className="text-sm text-gray-700">
                      One-time use per customer
                    </p>
                  </div>
                  <div className="flex items-start gap-3 bg-white/60 backdrop-blur rounded-xl p-3">
                    <CheckCircle className="w-5 h-5 text-violet-500 mt-0.5" />
                    <p className="text-sm text-gray-700">
                      Cannot be combined with other offers
                    </p>
                  </div>
                  <div className="flex items-start gap-3 bg-white/60 backdrop-blur rounded-xl p-3">
                    <CheckCircle className="w-5 h-5 text-violet-500 mt-0.5" />
                    <p className="text-sm text-gray-700">
                      Valid only during specified dates
                    </p>
                  </div>
                  <div className="flex items-start gap-3 bg-white/60 backdrop-blur rounded-xl p-3">
                    <CheckCircle className="w-5 h-5 text-violet-500 mt-0.5" />
                    <p className="text-sm text-gray-700">
                      Subject to availability
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CouponDetails;
