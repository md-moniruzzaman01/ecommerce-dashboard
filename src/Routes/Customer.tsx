import AddCustomer from '../modules/Customer/Add Customer/AddCustomer';
import CustomerList from '../modules/Customer/CustomerList/CustomerList';
import CustomerDetails from '../modules/Customer/CustomerDetails/CustomerDetails';
import CustomerEdit from '../modules/Customer/CustomerEdit/CustomerEdit';
import CustomerQuery from '../modules/Customer/CustomerQuery/CustomerQuery';

export const customerRoutes = [
  {
    path: '/customers-list',
    element: <CustomerList />,
  },
  {
    path: '/customers-list/customer-add',
    element: <AddCustomer />,
  },
  {
    path: '/customers-list/view/:id',
    element: <CustomerDetails />,
  },
  {
    path: '/customers-list/edit/:id',
    element: <CustomerEdit />,
  },
  {
    path: '/customers-query',
    element: <CustomerQuery />,
  },
];
