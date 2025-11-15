import AddedProduct from '../modules/Products/AddProduct/AddedProduct';
import ProductDetails from '../modules/Products/ProductDetails/ProductDetails';
import ProductEdit from '../modules/Products/ProductEdit/ProductEdit';
import ProductList from '../modules/Products/ProductList/ProductList';

export const productRoutes = [
  {
    path: '/product-list',
    element: <ProductList />,
  },
  {
    path: '/product-list/product-add',
    element: <AddedProduct />,
  },
  {
    path: '/product-list/view/:id',
    element: <ProductDetails />,
  },
  {
    path: '/product-list/edit/:id',
    element: <ProductEdit />,
  },
];
