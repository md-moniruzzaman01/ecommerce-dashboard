import {
  Users,
  Heart,
  PackageCheckIcon,
  Gauge,
  ShoppingBasketIcon,
} from 'lucide-react';
import { TbCategoryPlus } from 'react-icons/tb';
export const menuItems = [
  {
    title: 'Dashboard',
    link: '/',
    icon: Gauge,
  },
  {
    title: 'Products',
    link: '/product-list',
    icon: PackageCheckIcon,
  },
  {
    title: 'Categories',
    link: '/category-list',
    icon: TbCategoryPlus,
  },

  {
    title: 'Orders',
    icon: ShoppingBasketIcon,
    subItems: [{ title: 'Orders List', link: '/orders-list' }],
  },
  {
    title: 'Marketing',
    link: '/marketing',
    icon: Heart,
    subItems: [{ title: 'Coupons List', link: '/coupons-list' }],
  },
  {
    title: 'Customers',
    link: '/customers-list',
    icon: Users,
    subItems: [
      { title: 'Customer List', link: '/customers-list' },
      { title: 'Customer Query', link: '/customers-query' },
    ],
  },
];
