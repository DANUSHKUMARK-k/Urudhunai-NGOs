import React, { useState } from 'react';

const DonorForm = ({ onSubmit, loading }) => {
  const [formData, setFormData] = useState({
    name: '',
    type: 'donor',
    location: '',
    contact: '',
    resources: [{ type: 'food', quantity: '' }],
    skills: []
  });

  const [skillInput, setSkillInput] = useState('');

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleResourceChange = (index, field, value) => {
    const newResources = [...formData.resources];
    newResources[index][field] = field === 'quantity' ? parseInt(value) || '' : value;
    setFormData({ ...formData, resources: newResources });
  };

  const addResource = () => {
    setFormData({
      ...formData,
      resources: [...formData.resources, { type: 'food', quantity: '' }]
    });
  };

  const removeResource = (index) => {
    const newResources = formData.resources.filter((_, i) => i !== index);
    setFormData({ ...formData, resources: newResources });
  };

  const addSkill = () => {
    if (skillInput.trim() && !formData.skills.includes(skillInput.trim())) {
      setFormData({
        ...formData,
        skills: [...formData.skills, skillInput.trim()]
      });
      setSkillInput('');
    }
  };

  const removeSkill = (skill) => {
    setFormData({
      ...formData,
      skills: formData.skills.filter(s => s !== skill)
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    
    if (!formData.name || !formData.location || !formData.contact) {
      alert('Please fill in all required fields');
      return;
    }

    if (formData.type === 'donor' && formData.resources.some(r => !r.quantity)) {
      alert('Please specify quantities for all resources');
      return;
    }

    onSubmit(formData);

    // Reset form
    setFormData({
      name: '',
      type: 'donor',
      location: '',
      contact: '',
      resources: [{ type: 'food', quantity: '' }],
      skills: []
    });
  };

  return (
    <div className="max-w-2xl mx-auto">
      <div className="bg-white rounded-lg shadow-lg p-6">
        <h2 className="text-2xl font-bold text-gray-800 mb-6">Register as Donor/Volunteer</h2>
        
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Name *
            </label>
            <input
              type="text"
              name="name"
              value={formData.name}
              onChange={handleChange}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              placeholder="Enter your name or organization"
              required
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Registration Type *
            </label>
            <div className="flex gap-4">
              <label className="flex items-center">
                <input
                  type="radio"
                  name="type"
                  value="donor"
                  checked={formData.type === 'donor'}
                  onChange={handleChange}
                  className="mr-2"
                />
                <span>Donor</span>
              </label>
              <label className="flex items-center">
                <input
                  type="radio"
                  name="type"
                  value="volunteer"
                  checked={formData.type === 'volunteer'}
                  onChange={handleChange}
                  className="mr-2"
                />
                <span>Volunteer</span>
              </label>
            </div>
          </div>

          {formData.type === 'donor' && (
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Available Resources *
              </label>
              {formData.resources.map((resource, index) => (
                <div key={index} className="flex gap-2 mb-2">
                  <select
                    value={resource.type}
                    onChange={(e) => handleResourceChange(index, 'type', e.target.value)}
                    className="flex-1 px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  >
                    <option value="food">Food</option>
                    <option value="blankets">Blankets</option>
                    <option value="medical supplies">Medical Supplies</option>
                    <option value="books">Books</option>
                    <option value="clothes">Clothes</option>
                    <option value="medicines">Medicines</option>
                    <option value="water">Water</option>
                  </select>
                  <input
                    type="number"
                    value={resource.quantity}
                    onChange={(e) => handleResourceChange(index, 'quantity', e.target.value)}
                    className="w-32 px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    placeholder="Quantity"
                    min="1"
                  />
                  {formData.resources.length > 1 && (
                    <button
                      type="button"
                      onClick={() => removeResource(index)}
                      className="px-3 py-2 bg-red-500 text-white rounded-lg hover:bg-red-600"
                    >
                      ✕
                    </button>
                  )}
                </div>
              ))}
              <button
                type="button"
                onClick={addResource}
                className="text-blue-600 hover:text-blue-700 text-sm font-medium"
              >
                + Add Another Resource
              </button>
            </div>
          )}

          {formData.type === 'volunteer' && (
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Skills
              </label>
              <div className="flex gap-2 mb-2">
                <input
                  type="text"
                  value={skillInput}
                  onChange={(e) => setSkillInput(e.target.value)}
                  onKeyPress={(e) => e.key === 'Enter' && (e.preventDefault(), addSkill())}
                  className="flex-1 px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  placeholder="e.g., teaching, healthcare, cooking"
                />
                <button
                  type="button"
                  onClick={addSkill}
                  className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
                >
                  Add
                </button>
              </div>
              {formData.skills.length > 0 && (
                <div className="flex flex-wrap gap-2">
                  {formData.skills.map((skill, index) => (
                    <span
                      key={index}
                      className="bg-blue-100 text-blue-800 px-3 py-1 rounded-full text-sm flex items-center gap-2"
                    >
                      {skill}
                      <button
                        type="button"
                        onClick={() => removeSkill(skill)}
                        className="text-blue-600 hover:text-blue-800"
                      >
                        ✕
                      </button>
                    </span>
                  ))}
                </div>
              )}
            </div>
          )}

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
              placeholder="e.g., Anna Nagar, Chennai, Tamil Nadu"
              required
            />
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

          <button
            type="submit"
            disabled={loading}
            className="w-full bg-blue-600 text-white py-3 rounded-lg font-medium hover:bg-blue-700 transition-colors disabled:bg-gray-400 disabled:cursor-not-allowed"
          >
            {loading ? 'Processing...' : 'Register'}
          </button>
        </form>
      </div>
    </div>
  );
};

export default DonorForm;
