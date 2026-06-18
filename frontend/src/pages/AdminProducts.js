import React, { useState } from 'react';
import AdminLayout from '../components/AdminLayout';

const initialProducts = [
  { id: 'PRD-001', name: 'Margherita Pizza', category: 'Food', price: '$12.99', availability: 'In Stock' },
  { id: 'PRD-002', name: 'Organic Bananas (1kg)', category: 'Grocery', price: '$3.50', availability: 'In Stock' },
  { id: 'PRD-003', name: 'Chicken Tikka Masala', category: 'Food', price: '$15.00', availability: 'Out of Stock' },
  { id: 'PRD-004', name: 'Whole Wheat Bread', category: 'Grocery', price: '$4.20', availability: 'In Stock' },
];

const AdminProducts = () => {
  const [products, setProducts] = useState(initialProducts);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [newProduct, setNewProduct] = useState({ name: '', category: 'Food', price: '', availability: 'In Stock' });

  const deleteProduct = (id) => {
    if (window.confirm('Are you sure you want to delete this product?')) {
      setProducts(products.filter(p => p.id !== id));
    }
  };

  const handleAddProduct = (e) => {
    e.preventDefault();
    const product = {
      ...newProduct,
      id: `PRD-00${products.length + 1}`
    };
    setProducts([...products, product]);
    setIsModalOpen(false);
    setNewProduct({ name: '', category: 'Food', price: '', availability: 'In Stock' });
  };

  return (
    <AdminLayout>
      <div className="flex justify-between items-center mb-6">
        <div>
          <h2 className="text-2xl font-bold text-gray-800">Products Management</h2>
          <p className="text-gray-500">Add, edit, and manage food and grocery items.</p>
        </div>
        <button 
          onClick={() => setIsModalOpen(true)}
          className="admin-btn-primary flex items-center"
        >
          <svg className="h-5 w-5 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
          </svg>
          Add Product
        </button>
      </div>

      <div className="admin-card overflow-x-auto">
        <table className="admin-table">
          <thead>
            <tr>
              <th>Product ID</th>
              <th>Product Name</th>
              <th>Category</th>
              <th>Price</th>
              <th>Availability</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {products.map((product) => (
              <tr key={product.id}>
                <td className="font-semibold">{product.id}</td>
                <td>{product.name}</td>
                <td>
                  <span className={`px-2 py-1 text-xs rounded ${product.category === 'Food' ? 'bg-orange-100 text-orange-800' : 'bg-green-100 text-green-800'}`}>
                    {product.category}
                  </span>
                </td>
                <td className="font-medium">{product.price}</td>
                <td>
                  <span className={`status-badge ${product.availability === 'In Stock' ? 'approved' : 'rejected'}`}>
                    {product.availability}
                  </span>
                </td>
                <td>
                  <div className="flex gap-2">
                    <button className="text-blue-600 hover:text-blue-900" title="Edit Product">
                      <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
                      </svg>
                    </button>
                    <button 
                      className="text-red-600 hover:text-red-900" 
                      title="Delete Product"
                      onClick={() => deleteProduct(product.id)}
                    >
                      <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                      </svg>
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {isModalOpen && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white p-8 rounded-lg w-full max-w-md">
            <h3 className="text-xl font-bold mb-4">Add New Product</h3>
            <form onSubmit={handleAddProduct}>
              <div className="mb-4">
                <label className="block text-gray-700 text-sm font-bold mb-2">Product Name</label>
                <input 
                  required
                  type="text" 
                  className="w-full px-3 py-2 border rounded focus:outline-none focus:border-[#3b8f03]"
                  value={newProduct.name}
                  onChange={e => setNewProduct({...newProduct, name: e.target.value})}
                />
              </div>
              <div className="mb-4">
                <label className="block text-gray-700 text-sm font-bold mb-2">Category</label>
                <select 
                  className="w-full px-3 py-2 border rounded focus:outline-none focus:border-[#3b8f03]"
                  value={newProduct.category}
                  onChange={e => setNewProduct({...newProduct, category: e.target.value})}
                >
                  <option value="Food">Food</option>
                  <option value="Grocery">Grocery</option>
                </select>
              </div>
              <div className="mb-4">
                <label className="block text-gray-700 text-sm font-bold mb-2">Price</label>
                <input 
                  required
                  type="text" 
                  placeholder="$0.00"
                  className="w-full px-3 py-2 border rounded focus:outline-none focus:border-[#3b8f03]"
                  value={newProduct.price}
                  onChange={e => setNewProduct({...newProduct, price: e.target.value})}
                />
              </div>
              <div className="mb-6">
                <label className="block text-gray-700 text-sm font-bold mb-2">Availability</label>
                <select 
                  className="w-full px-3 py-2 border rounded focus:outline-none focus:border-[#3b8f03]"
                  value={newProduct.availability}
                  onChange={e => setNewProduct({...newProduct, availability: e.target.value})}
                >
                  <option value="In Stock">In Stock</option>
                  <option value="Out of Stock">Out of Stock</option>
                </select>
              </div>
              <div className="flex justify-end gap-2">
                <button 
                  type="button" 
                  className="px-4 py-2 text-gray-600 hover:text-gray-800"
                  onClick={() => setIsModalOpen(false)}
                >
                  Cancel
                </button>
                <button type="submit" className="admin-btn-primary">
                  Save Product
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </AdminLayout>
  );
};

export default AdminProducts;
