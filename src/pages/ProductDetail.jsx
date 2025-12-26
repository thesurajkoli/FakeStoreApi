import React, { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useGetProductQuery, useDeleteProductMutation, useUpdateProductMutation } from '../features/products/productsApi';
import { ArrowLeft, Star, Edit, Trash2, X, Save } from 'lucide-react';

const ProductDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { data: product, isLoading, error } = useGetProductQuery(id);
  const [deleteProduct] = useDeleteProductMutation();
  const [updateProduct] = useUpdateProductMutation();

  const [isEditing, setIsEditing] = useState(false);
  const [editForm, setEditForm] = useState({ title: '', price: '' });
  const [showDeleteConfirm, setShowDeleteConfirm] = useState(false);

  if (isLoading) return <div className="text-center p-8">Loading...</div>;
  if (error) return <div className="text-center p-8 text-red-600">Error loading product</div>;
  if (!product) return <div className="text-center p-8">Product not found</div>;

  const handleEditClick = () => {
    setEditForm({ title: product.title, price: product.price });
    setIsEditing(true);
  };

  const handleUpdate = async (e) => {
    e.preventDefault();
    try {
      await updateProduct({
        id,
        title: editForm.title,
        price: parseFloat(editForm.price),
      }).unwrap();
      setIsEditing(false);
    } catch (err) {
      console.error('Failed to update product:', err);
      alert('Failed to update product');
    }
  };

  const handleDelete = async () => {
    try {
      await deleteProduct(id).unwrap();
      navigate('/');
    } catch (err) {
      console.error('Failed to delete product:', err);
      alert('Failed to delete product');
    }
  };

  return (
    <div className="bg-white rounded-lg shadow-lg overflow-hidden">
      <div className="p-4 border-b">
        <button
          onClick={() => navigate('/')}
          className="flex items-center text-gray-600 hover:text-blue-600 transition"
        >
          <ArrowLeft size={20} className="mr-2" />
          Back to Products
        </button>
      </div>

      <div className="p-6 md:flex gap-8">
        <div className="md:w-1/3 flex justify-center items-start mb-6 md:mb-0">
          <img
            src={product.image}
            alt={product.title}
            className="max-h-96 object-contain"
          />
        </div>

        <div className="md:w-2/3">
          {isEditing ? (
            <form onSubmit={handleUpdate} className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700">Title</label>
                <input
                  type="text"
                  value={editForm.title}
                  onChange={(e) => setEditForm({ ...editForm, title: e.target.value })}
                  className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm p-2"
                  required
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700">Price</label>
                <input
                  type="number"
                  step="0.01"
                  value={editForm.price}
                  onChange={(e) => setEditForm({ ...editForm, price: e.target.value })}
                  className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm p-2"
                  required
                />
              </div>
              <div className="flex space-x-3">
                <button
                  type="submit"
                  className="flex items-center bg-green-600 text-white px-4 py-2 rounded hover:bg-green-700"
                >
                  <Save size={18} className="mr-2" /> Save
                </button>
                <button
                  type="button"
                  onClick={() => setIsEditing(false)}
                  className="flex items-center bg-gray-500 text-white px-4 py-2 rounded hover:bg-gray-600"
                >
                  <X size={18} className="mr-2" /> Cancel
                </button>
              </div>
            </form>
          ) : (
            <>
              <div className="flex justify-between items-start">
                <h1 className="text-3xl font-bold text-gray-900 mb-2">{product.title}</h1>
                <div className="flex space-x-2">
                  <button
                    onClick={handleEditClick}
                    className="p-2 text-blue-600 hover:bg-blue-50 rounded-full"
                    title="Edit Product"
                  >
                    <Edit size={24} />
                  </button>
                  <button
                    onClick={() => setShowDeleteConfirm(true)}
                    className="p-2 text-red-600 hover:bg-red-50 rounded-full"
                    title="Delete Product"
                  >
                    <Trash2 size={24} />
                  </button>
                </div>
              </div>

              <div className="flex items-center mb-4">
                <span className="text-yellow-400 flex items-center mr-2">
                  <Star fill="currentColor" size={20} />
                  <span className="ml-1 font-semibold text-gray-700">
                    {product.rating?.rate}
                  </span>
                </span>
                <span className="text-gray-500">({product.rating?.count} reviews)</span>
              </div>

              <p className="text-2xl font-bold text-blue-600 mb-4">
                ${product.price.toFixed(2)}
              </p>

              <div className="mb-6">
                <h3 className="text-lg font-semibold mb-2">Description</h3>
                <p className="text-gray-600 leading-relaxed">{product.description}</p>
              </div>

              <div className="mb-6">
                <span className="inline-block bg-gray-200 rounded-full px-3 py-1 text-sm font-semibold text-gray-700 capitalize">
                  {product.category}
                </span>
              </div>
            </>
          )}
        </div>
      </div>

      {/* Delete Confirmation Modal */}
      {showDeleteConfirm && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-lg p-6 max-w-sm w-full">
            <h3 className="text-xl font-bold mb-4">Delete Product?</h3>
            <p className="text-gray-600 mb-6">
              Are you sure you want to delete this product? This action cannot be undone.
            </p>
            <div className="flex justify-end space-x-3">
              <button
                onClick={() => setShowDeleteConfirm(false)}
                className="px-4 py-2 text-gray-600 hover:bg-gray-100 rounded"
              >
                Cancel
              </button>
              <button
                onClick={handleDelete}
                className="px-4 py-2 bg-red-600 text-white rounded hover:bg-red-700"
              >
                Delete
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default ProductDetail;
