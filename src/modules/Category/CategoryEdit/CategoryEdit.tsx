import InputField from '../../../common/Input With Value';
import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { categories } from '../CategoryList/config/constant';

const CategoryEdit = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [category, setCategory] = useState({
    category: '',
    quantity: 0,
  });

  useEffect(() => {
    const selectedCategory = categories.find(cat => cat.id === parseInt(id!));
    if (selectedCategory) {
      setCategory(selectedCategory);
    }
  }, [id]);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>
  ) => {
    const { name, value } = e.target;
    setCategory(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log('Updated Category:', category);
    navigate('/category-list');
  };

  return (
    <div className="p-6 bg-white shadow-md rounded-lg m-10">
      <h2 className="text-2xl font-semibold mb-4 text-primary">
        Edit Category
      </h2>
      <form onSubmit={handleSubmit} className="space-y-4">
        <InputField
          label="Category Name"
          name="category"
          value={category.category}
          onChange={handleChange}
          required
        />
        <InputField
          label="Quantity"
          name="quantity"
          value={category.quantity}
          onChange={handleChange}
          type="number"
          required
        />

        <button
          type="submit"
          className="px-4 py-2 bg-primary text-white rounded mt-4"
        >
          Save Changes
        </button>
      </form>
    </div>
  );
};

export default CategoryEdit;
