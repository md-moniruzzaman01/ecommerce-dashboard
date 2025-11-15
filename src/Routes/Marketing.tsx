import AddCoupon from '../modules/Marketing/Add Coupon/AddCoupon';
import CouponDetails from '../modules/Marketing/CouponDetails/CouponDetails';
import CouponEdit from '../modules/Marketing/CouponEdit/CouponEdit';
import CouponList from '../modules/Marketing/CouponList/CouponList';

export const marketingRoutes = [
  {
    path: '/coupons-list',
    element: <CouponList />,
  },
  {
    path: '/coupons-list/add-coupons',
    element: <AddCoupon />,
  },
  {
    path: '/coupons-list/view/:id',
    element: <CouponDetails />,
  },
  {
    path: '/coupons-list/edit/:id',
    element: <CouponEdit />,
  },
];
