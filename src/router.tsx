import { createBrowserRouter } from 'react-router-dom';

import Layout from './Layout/Layout';
import { productRoutes } from './Routes/Products';
import { categoryRoutes } from './Routes/Category';
import { orderRoutes } from './Routes/Order';
import { marketingRoutes } from './Routes/Marketing';
import { customerRoutes } from './Routes/Customer';
import { dashboardRoutes } from './Routes/Dashboard';

export const router = createBrowserRouter([
  {
    path: '/',
    element: <Layout />,

    children: [
      ...dashboardRoutes,
      ...productRoutes,
      ...categoryRoutes,
      ...orderRoutes,
      ...marketingRoutes,
      ...customerRoutes,
    ],
  },
]);
