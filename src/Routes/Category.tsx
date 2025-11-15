import AddCategory from '../modules/Category/Add Category/AddCategory';
import CategoryDetails from '../modules/Category/CategoryDetails/CategoryDetails';
import CategoryEdit from '../modules/Category/CategoryEdit/CategoryEdit';
import CategoryList from '../modules/Category/CategoryList/CategoryList';

export const categoryRoutes = [
  {
    path: '/category-list',
    element: <CategoryList />,
  },
  {
    path: '/category-list/add-category',
    element: <AddCategory />,
  },
  {
    path: '/category-list/view/:id',
    element: <CategoryDetails />,
  },
  {
    path: '/category-list/edit/:id',
    element: <CategoryEdit />,
  },
];
