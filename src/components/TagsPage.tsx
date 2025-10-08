import React, { useState } from 'react';
import { Plus, Edit2, Trash2, Tag, Search, Hash } from 'lucide-react';

interface TagData {
  id: number;
  name: string;
  color: string;
  description: string;
  count: number;
  createdDate: string;
}

const TagsPage: React.FC = () => {
  const [tags, setTags] = useState<TagData[]>([
    {
      id: 1,
      name: 'VIP',
      color: 'bg-purple-100 text-purple-800 border-purple-200',
      description: 'High-priority clients requiring special attention',
      count: 5,
      createdDate: '2024-01-10'
    },
    {
      id: 2,
      name: 'Tech',
      color: 'bg-blue-100 text-blue-800 border-blue-200',
      description: 'Technology-related clients and projects',
      count: 12,
      createdDate: '2024-01-08'
    },
    {
      id: 3,
      name: 'Design',
      color: 'bg-pink-100 text-pink-800 border-pink-200',
      description: 'Design agencies and creative professionals',
      count: 8,
      createdDate: '2024-01-05'
    },
    {
      id: 4,
      name: 'Consulting',
      color: 'bg-green-100 text-green-800 border-green-200',
      description: 'Business consulting and advisory services',
      count: 6,
      createdDate: '2024-01-03'
    },
    {
      id: 5,
      name: 'Startup',
      color: 'bg-orange-100 text-orange-800 border-orange-200',
      description: 'Early-stage companies and entrepreneurs',
      count: 9,
      createdDate: '2024-01-01'
    }
  ]);

  const [searchTerm, setSearchTerm] = useState('');
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [editingTag, setEditingTag] = useState<TagData | null>(null);
  const [formData, setFormData] = useState({
    name: '',
    color: 'bg-blue-100 text-blue-800 border-blue-200',
    description: ''
  });

  const colorOptions = [
    { value: 'bg-blue-100 text-blue-800 border-blue-200', label: 'Blue', preview: 'bg-blue-100' },
    { value: 'bg-green-100 text-green-800 border-green-200', label: 'Green', preview: 'bg-green-100' },
    { value: 'bg-purple-100 text-purple-800 border-purple-200', label: 'Purple', preview: 'bg-purple-100' },
    { value: 'bg-pink-100 text-pink-800 border-pink-200', label: 'Pink', preview: 'bg-pink-100' },
    { value: 'bg-orange-100 text-orange-800 border-orange-200', label: 'Orange', preview: 'bg-orange-100' },
    { value: 'bg-yellow-100 text-yellow-800 border-yellow-200', label: 'Yellow', preview: 'bg-yellow-100' },
    { value: 'bg-red-100 text-red-800 border-red-200', label: 'Red', preview: 'bg-red-100' },
    { value: 'bg-gray-100 text-gray-800 border-gray-200', label: 'Gray', preview: 'bg-gray-100' }
  ];

  const filteredTags = tags.filter(tag =>
    tag.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    tag.description.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (editingTag) {
      setTags(tags.map(tag => 
        tag.id === editingTag.id 
          ? { ...tag, name: formData.name, color: formData.color, description: formData.description }
          : tag
      ));
      setEditingTag(null);
    } else {
      const newTag: TagData = {
        id: Date.now(),
        name: formData.name,
        color: formData.color,
        description: formData.description,
        count: 0,
        createdDate: new Date().toISOString().split('T')[0]
      };
      setTags([...tags, newTag]);
    }
    
    setFormData({ name: '', color: 'bg-blue-100 text-blue-800 border-blue-200', description: '' });
    setIsAddModalOpen(false);
  };

  const handleEdit = (tag: TagData) => {
    setEditingTag(tag);
    setFormData({
      name: tag.name,
      color: tag.color,
      description: tag.description
    });
    setIsAddModalOpen(true);
  };

  const handleDelete = (tagId: number) => {
    if (confirm('Are you sure you want to delete this tag?')) {
      setTags(tags.filter(tag => tag.id !== tagId));
    }
  };

  const closeModal = () => {
    setIsAddModalOpen(false);
    setEditingTag(null);
    setFormData({ name: '', color: 'bg-blue-100 text-blue-800 border-blue-200', description: '' });
  };

  return (
    <div className="flex-1 bg-white">
      <div className="p-6 border-b border-gray-200">
        <div className="flex items-center justify-between mb-4">
          <div>
            <h2 className="text-2xl font-semibold text-gray-900">Tags</h2>
            <p className="text-sm text-gray-500 mt-1">Organize and categorize your clients</p>
          </div>
          <button 
            onClick={() => setIsAddModalOpen(true)}
            className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors duration-200 flex items-center"
          >
            <Plus className="w-4 h-4 mr-2" />
            Add Tag
          </button>
        </div>
        
        <div className="relative">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
          <input
            type="text"
            placeholder="Search tags..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          />
        </div>
      </div>
      
      <div className="p-6">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 sm:gap-6">
          {filteredTags.map((tag) => (
            <div key={tag.id} className="bg-white border border-gray-200 rounded-lg p-4 sm:p-6 hover:shadow-md transition-shadow duration-200">
              <div className="flex items-start justify-between mb-4">
                <div className="flex items-center">
                  <div className="w-10 h-10 bg-gray-100 rounded-lg flex items-center justify-center mr-3">
                    <Hash className="w-5 h-5 text-gray-600" />
                  </div>
                  <div>
                    <span className={`inline-flex px-3 py-1 text-sm font-medium rounded-full border ${tag.color}`}>
                      {tag.name}
                    </span>
                  </div>
                </div>
                <div className="flex items-center space-x-1">
                  <button
                    onClick={() => handleEdit(tag)}
                    className="p-1 text-gray-400 hover:text-gray-600 rounded"
                  >
                    <Edit2 className="w-4 h-4" />
                  </button>
                  <button
                    onClick={() => handleDelete(tag.id)}
                    className="p-1 text-gray-400 hover:text-red-600 rounded"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
              
              <p className="text-sm text-gray-600 mb-4">{tag.description}</p>
              
              <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between text-sm text-gray-500 space-y-1 sm:space-y-0">
                <span>{tag.count} clients</span>
                <span>Created {new Date(tag.createdDate).toLocaleDateString()}</span>
              </div>
            </div>
          ))}
        </div>
        
        {filteredTags.length === 0 && (
          <div className="text-center py-12">
            <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <Tag className="w-8 h-8 text-gray-400" />
            </div>
            <p className="text-gray-500">No tags found</p>
          </div>
        )}
      </div>
      
      {isAddModalOpen && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-lg shadow-xl w-full max-w-md mx-4">
            <div className="flex items-center justify-between p-6 border-b border-gray-200">
              <h2 className="text-lg font-semibold text-gray-900">
                {editingTag ? 'Edit Tag' : 'Add New Tag'}
              </h2>
              <button
                onClick={closeModal}
                className="p-2 text-gray-400 hover:text-gray-600 rounded-lg hover:bg-gray-100 transition-colors duration-200"
              >
                ×
              </button>
            </div>
            
            <form onSubmit={handleSubmit} className="p-6 space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Tag Name
                </label>
                <input
                  type="text"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  required
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  placeholder="Enter tag name"
                />
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Color
                </label>
                <div className="grid grid-cols-4 gap-2">
                  {colorOptions.map((option) => (
                    <button
                      key={option.value}
                      type="button"
                      onClick={() => setFormData({ ...formData, color: option.value })}
                      className={`p-3 rounded-lg border-2 transition-colors duration-200 ${
                        formData.color === option.value
                          ? 'border-blue-500'
                          : 'border-gray-200 hover:border-gray-300'
                      }`}
                    >
                      <div className={`w-full h-4 rounded ${option.preview}`}></div>
                    </button>
                  ))}
                </div>
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Description
                </label>
                <textarea
                  value={formData.description}
                  onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                  rows={3}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent resize-none"
                  placeholder="Describe what this tag represents"
                />
              </div>
              
              <div className="flex space-x-3 pt-4">
                <button
                  type="button"
                  onClick={closeModal}
                  className="flex-1 px-4 py-2 text-gray-700 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors duration-200"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="flex-1 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors duration-200"
                >
                  {editingTag ? 'Update Tag' : 'Create Tag'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default TagsPage;