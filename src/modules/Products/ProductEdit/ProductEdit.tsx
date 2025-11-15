import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { products } from '../ProductList/config/constants';
import ReactQuill from 'react-quill';
import 'react-quill/dist/quill.snow.css';
import InputField from '../../../common/Input With Value';
import UploadImage from '../AddProduct/UploadImage/UploadImage';

const ProductEdit = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [product, setProduct] = useState<{
    name: string;
    brand: string;
    status: string;
    category: string;
    price: number;
    description: string;
    image: string[];
  }>({
    name: '',
    brand: '',
    status: '',
    category: '',
    price: 0,
    description: '',
    image: [],
  });

  useEffect(() => {
    const selectedProduct = products.find(p => p.id === parseInt(id || '0'));
    if (selectedProduct) {
      setProduct({
        ...selectedProduct,
        description: selectedProduct.description || '',
        image: Array.isArray(selectedProduct.image)
          ? selectedProduct.image
          : [selectedProduct.image],
      });
    }
  }, [id]);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>
  ) => {
    const { name, value } = e.target as HTMLInputElement;
    setProduct(prev => ({ ...prev, [name]: value }));
  };

  const handleDescriptionChange = (value: string) => {
    setProduct(prev => ({ ...prev, description: value }));
  };

  // const handleImageChange = (image: string[]) => {
  //   setProduct(prev => ({ ...prev, image }));
  // };

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    console.log('Updated Product:', product);
    navigate('/product-list');
  };

  return (
    <div className="p-6 bg-white shadow-md rounded-lg m-10">
      <h2 className="text-2xl font-semibold mb-4 text-primary">Edit Product</h2>
      <form onSubmit={handleSubmit} className="space-y-4">
        <InputField
          label="Product Name"
          name="name"
          value={product.name}
          onChange={handleChange}
          required
        />
        <InputField
          label="Brand"
          name="brand"
          value={product.brand}
          onChange={handleChange}
          required
        />
        <InputField
          label="Category"
          name="category"
          value={product.category}
          onChange={handleChange}
          required
        />
        <InputField
          label="Price"
          name="price"
          type="number"
          value={product.price}
          onChange={handleChange}
          required
        />

        {/* Upload Image Section */}
        <UploadImage
        // selectedFiles={product.image}
        // setSelectedFiles={handleImageChange}
        />

        <div>
          <label className="block text-gray-700 dark:text-white">
            Product Description
          </label>
          <ReactQuill
            theme="snow"
            value={product.description}
            onChange={handleDescriptionChange}
            className="bg-white dark:bg-[#5f5f5f] mt-2"
          />
        </div>
        <button
          type="submit"
          className="px-4 py-2 bg-primary text-white rounded hover:bg-primary-dark transition"
        >
          Save Changes
        </button>
      </form>
    </div>
  );
};

export default ProductEdit;
