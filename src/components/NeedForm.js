import React, { useState } from 'react';

const NeedForm = ({ onSubmit, loading }) => {
  const [formData, setFormData] = useState({
    orgName: '',
    needType: 'food',
    quantity: '',
    location: '',
    contact: '',
    urgency: 'medium'
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    
    if (!formData.orgName || !formData.quantity || !formData.location || !formData.contact) {
      alert('Please fill in all required fields');
      return;
    }

    onSubmit({
      ...formData,
      quantity: parseInt(formData.quantity)
    });

    // Reset form
    setFormData({
      orgName: '',
      needType: 'food',
      quantity: '',
      location: '',
      contact: '',
      urgency: 'medium'
    });
  };

  return (
    <div className="max-w-2xl mx-auto">
      <div className="bg-white rounded-lg shadow-lg p-6">
        <h2 className="text-2xl font-bold text-gray-800 mb-6">Post a Community Need</h2>
        
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Organization Name *
            </label>
            <input
              type="text"
              name="orgName"
              value={formData.orgName}
              onChange={handleChange}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              placeholder="Enter organization name"
              required
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Need Type *
            </label>
            <select
              name="needType"
              value={formData.needType}
              onChange={handleChange}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              required
            >
              <option value="food">Food</option>
              <option value="blankets">Blankets</option>
              <option value="medical supplies">Medical Supplies</option>
              <option value="volunteers">Volunteers</option>
              <option value="books">Books</option>
              <option value="clothes">Clothes</option>
              <option value="medicines">Medicines</option>
              <option value="water">Water</option>
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Quantity Needed *
            </label>
            <input
              type="number"
              name="quantity"
              value={formData.quantity}
              onChange={handleChange}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              placeholder="Enter quantity"
              min="1"
              required
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Location/Address *
            </label>
            <input
              type="text"
              name="location"
              value={formData.location}
              onChange={handleChange}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              placeholder="e.g., T Nagar, Chennai, Tamil Nadu"
              required
            />
            <p className="text-xs text-gray-500 mt-1">
              Provide a detailed address for accurate geocoding
            </p>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Contact Information *
            </label>
            <input
              type="text"
              name="contact"
              value={formData.contact}
              onChange={handleChange}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              placeholder="Email or phone number"
              required
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Urgency Level *
            </label>
            <div className="flex gap-4">
              {['low', 'medium', 'high'].map(level => (
                <label key={level} className="flex items-center">
                  <input
                    type="radio"
                    name="urgency"
                    value={level}
                    checked={formData.urgency === level}
                    onChange={handleChange}
                    className="mr-2"
                  />
                  <span className={`capitalize ${
                    level === 'high' ? 'text-red-600 font-medium' :
                    level === 'medium' ? 'text-orange-600 font-medium' :
                    'text-green-600 font-medium'
                  }`}>
                    {level}
                  </span>
                </label>
              ))}
            </div>
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full bg-blue-600 text-white py-3 rounded-lg font-medium hover:bg-blue-700 transition-colors disabled:bg-gray-400 disabled:cursor-not-allowed"
          >
            {loading ? 'Processing...' : 'Post Need'}
          </button>
        </form>
      </div>
    </div>
  );
};

export default NeedForm;
