import { Field, Option } from "./types";

export const categoryOptions: Option[] = [
  { value: '', label: 'Select a category' },
  { value: 'electronics', label: 'Electronics' },
  { value: 'fashion', label: 'Fashion' },
  { value: 'home_appliances', label: 'Home Appliances' },
  { value: 'books', label: 'Books' },
];

export const generalDetails: Field[] = [
  { name: 'name', label: 'Name', required: true, type: 'text' },
  { name: 'brand', label: 'Brands', required: true, type: 'text' },
  {
    name: 'category',
    label: 'Category',
    required: true,
    type: 'select',
    options: categoryOptions,
  },
  { name: 'price', label: 'Price', required: true, type: 'number' },
  { name: 'metaKeyword', label: 'Meta Keywords', required: true, type: 'text' },
];
