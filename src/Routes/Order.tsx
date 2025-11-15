import OrderDetails from '../modules/Orders/OrderDetails/OrderDetails';
import OrderEdit from '../modules/Orders/OrderEdit/OrderEdit';
import OrderList from '../modules/Orders/OrderList/OrderList';

export const orderRoutes = [
  {
    path: '/orders-list',
    element: <OrderList />,
  },
  {
    path: '/orders-list/view/:id',
    element: <OrderDetails />,
  },
  {
    path: '/orders-list/edit/:id',
    element: <OrderEdit />,
  },
];
