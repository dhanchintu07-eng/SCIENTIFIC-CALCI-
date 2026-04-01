import React, { useState } from 'react';
import { BrowserRouter as Router, Routes, Route, useNavigate } from 'react-router-dom';

// Landing Page
function LandingPage() {
  const navigate = useNavigate();
  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 to-green-100 flex items-center justify-center px-4">
      <div className="text-center">
        <h1 className="text-6xl font-bold text-green-700 mb-4">AgroLink</h1>
        <p className="text-2xl text-gray-700 mb-12">Connect Farmers Directly with Buyers</p>
        <div className="space-y-4">
          <button
            onClick={() => navigate('/farmer-login')}
            className="w-80 py-4 px-6 bg-green-600 hover:bg-green-700 text-white font-bold text-xl rounded-lg transform transition hover:scale-105"
          >
            Farmer Dashboard
          </button>
          <button
            onClick={() => navigate('/buyer-login')}
            className="w-80 py-4 px-6 bg-orange-500 hover:bg-orange-600 text-white font-bold text-xl rounded-lg transform transition hover:scale-105"
          >
            Buyer Dashboard
          </button>
        </div>
      </div>
    </div>
  );
}

// Farmer Registration Page
function FarmerLogin() {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    name: '',
    location: '',
    crop: '',
    status: 'Growing',
    contact: ''
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (formData.name && formData.location && formData.crop && formData.contact) {
      localStorage.setItem('farmerData', JSON.stringify(formData));
      navigate('/feed');
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 to-green-100 py-12 px-4">
      <div className="max-w-2xl mx-auto bg-white rounded-lg shadow-lg p-8">
        <h1 className="text-4xl font-bold text-green-700 mb-8 text-center">Farmer Registration</h1>
        <form onSubmit={handleSubmit} className="space-y-6">
          <div>
            <label className="block text-lg font-semibold text-gray-700 mb-2">Farmer Name</label>
            <input
              type="text"
              name="name"
              value={formData.name}
              onChange={handleChange}
              required
              className="w-full px-4 py-3 border-2 border-green-300 rounded-lg focus:outline-none focus:border-green-600"
              placeholder="Enter your name"
            />
          </div>

          <div>
            <label className="block text-lg font-semibold text-gray-700 mb-2">Location</label>
            <input
              type="text"
              name="location"
              value={formData.location}
              onChange={handleChange}
              required
              className="w-full px-4 py-3 border-2 border-green-300 rounded-lg focus:outline-none focus:border-green-600"
              placeholder="Enter your location"
            />
          </div>

          <div>
            <label className="block text-lg font-semibold text-gray-700 mb-2">Crop Type</label>
            <input
              type="text"
              name="crop"
              value={formData.crop}
              onChange={handleChange}
              required
              className="w-full px-4 py-3 border-2 border-green-300 rounded-lg focus:outline-none focus:border-green-600"
              placeholder="e.g., Rice, Wheat, Tomatoes"
            />
          </div>

          <div>
            <label className="block text-lg font-semibold text-gray-700 mb-2">Crop Status</label>
            <select
              name="status"
              value={formData.status}
              onChange={handleChange}
              className="w-full px-4 py-3 border-2 border-green-300 rounded-lg focus:outline-none focus:border-green-600"
            >
              <option value="Growing">Growing</option>
              <option value="Ready">Ready</option>
            </select>
          </div>

          <div>
            <label className="block text-lg font-semibold text-gray-700 mb-2">Contact Number</label>
            <input
              type="tel"
              name="contact"
              value={formData.contact}
              onChange={handleChange}
              required
              className="w-full px-4 py-3 border-2 border-green-300 rounded-lg focus:outline-none focus:border-green-600"
              placeholder="Enter your phone number"
            />
          </div>

          <button
            type="submit"
            className="w-full py-3 bg-green-600 hover:bg-green-700 text-white font-bold text-lg rounded-lg transform transition hover:scale-105"
          >
            Continue to Feed
          </button>
        </form>
      </div>
    </div>
  );
}

// Buyer Registration Page
function BuyerLogin() {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    name: '',
    location: '',
    purchaseSize: '',
    occupation: '',
    purpose: ''
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (formData.name && formData.location && formData.purchaseSize && formData.occupation) {
      localStorage.setItem('buyerData', JSON.stringify(formData));
      navigate('/feed');
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-orange-50 to-orange-100 py-12 px-4">
      <div className="max-w-2xl mx-auto bg-white rounded-lg shadow-lg p-8">
        <h1 className="text-4xl font-bold text-orange-600 mb-8 text-center">Buyer Registration</h1>
        <form onSubmit={handleSubmit} className="space-y-6">
          <div>
            <label className="block text-lg font-semibold text-gray-700 mb-2">Buyer Name</label>
            <input
              type="text"
              name="name"
              value={formData.name}
              onChange={handleChange}
              required
              className="w-full px-4 py-3 border-2 border-orange-300 rounded-lg focus:outline-none focus:border-orange-600"
              placeholder="Enter your name"
            />
          </div>

          <div>
            <label className="block text-lg font-semibold text-gray-700 mb-2">Location</label>
            <input
              type="text"
              name="location"
              value={formData.location}
              onChange={handleChange}
              required
              className="w-full px-4 py-3 border-2 border-orange-300 rounded-lg focus:outline-none focus:border-orange-600"
              placeholder="Enter your location"
            />
          </div>

          <div>
            <label className="block text-lg font-semibold text-gray-700 mb-2">Purchase Capacity</label>
            <input
              type="text"
              name="purchaseSize"
              value={formData.purchaseSize}
              onChange={handleChange}
              required
              className="w-full px-4 py-3 border-2 border-orange-300 rounded-lg focus:outline-none focus:border-orange-600"
              placeholder="e.g., 100kg, 500kg, 1 ton"
            />
          </div>

          <div>
            <label className="block text-lg font-semibold text-gray-700 mb-2">Occupation</label>
            <input
              type="text"
              name="occupation"
              value={formData.occupation}
              onChange={handleChange}
              required
              className="w-full px-4 py-3 border-2 border-orange-300 rounded-lg focus:outline-none focus:border-orange-600"
              placeholder="e.g., Wholesaler, Retailer, Restaurant"
            />
          </div>

          <div>
            <label className="block text-lg font-semibold text-gray-700 mb-2">Purpose (Optional)</label>
            <textarea
              name="purpose"
              value={formData.purpose}
              onChange={handleChange}
              className="w-full px-4 py-3 border-2 border-orange-300 rounded-lg focus:outline-none focus:border-orange-600"
              placeholder="Why did you join AgroLink?"
            />
          </div>

          <button
            type="submit"
            className="w-full py-3 bg-orange-500 hover:bg-orange-600 text-white font-bold text-lg rounded-lg transform transition hover:scale-105"
          >
            Continue to Feed
          </button>
        </form>
      </div>
    </div>
  );
}

// Feed Page
function FeedPage() {
  const navigate = useNavigate();
  const [posts, setPosts] = useState([
    {
      id: 1,
      crop: 'Rice',
      price: 25,
      farmer: 'Ramesh Kumar',
      location: 'Bengaluru',
      image: 'https://images.unsplash.com/photo-1586080875515-7ff85ee2b576?w=500&q=80',
      contact: '+91 98765 43210',
      liked: false
    },
    {
      id: 2,
      crop: 'Tomatoes',
      price: 18,
      farmer: 'Lakshmi Devi',
      location: 'Mysuru',
      image: 'https://images.unsplash.com/photo-1592841494993-52519a60a2e7?w=500&q=80',
      contact: '+91 87654 32109',
      liked: false
    },
    {
      id: 3,
      crop: 'Wheat',
      price: 30,
      farmer: 'Vikram Sharma',
      location: 'Indore',
      image: 'https://images.unsplash.com/photo-1625246333195-78d9c38ad576?w=500&q=80',
      contact: '+91 76543 21098',
      liked: false
    }
  ]);

  const handleLike = (id) => {
    setPosts(posts.map(post => post.id === id ? { ...post, liked: !post.liked } : post));
  };

  const handleShare = (post) => {
    console.log('Shared:', post.crop);
  };

  const handleContact = (contact) => {
    alert('Contact: ' + contact);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 to-blue-50 py-12 px-4">
      <div className="max-w-4xl mx-auto">
        <div className="flex justify-between items-center mb-12">
          <h1 className="text-4xl font-bold text-green-700">AgroLink Feed</h1>
          <button
            onClick={() => navigate('/')}
            className="px-6 py-2 bg-red-500 hover:bg-red-600 text-white font-bold rounded-lg transform transition hover:scale-105"
          >
            Logout
          </button>
        </div>
        <div className="space-y-8">
          {posts.map((post) => (
            <div key={post.id} className="bg-white rounded-lg shadow-lg overflow-hidden hover:shadow-2xl transform transition hover:scale-105">
              <img src={post.image} alt={post.crop} className="w-full h-64 object-cover" />
              <div className="p-6">
                <h3 className="text-3xl font-bold text-gray-800 mb-2">{post.crop}</h3>
                <p className="text-2xl font-bold text-green-600 mb-3">₹{post.price}/kg</p>
                <p className="text-gray-700 mb-1"><strong>Farmer:</strong> {post.farmer}</p>
                <p className="text-gray-700 mb-6"><strong>Location:</strong> {post.location}</p>
                <div className="flex gap-3">
                  <button
                    onClick={() => handleLike(post.id)}
                    className={`flex-1 py-2 px-4 font-bold rounded-lg transform transition hover:scale-105 ${
                      post.liked 
                        ? 'bg-red-500 text-white' 
                        : 'bg-gray-200 text-gray-800 hover:bg-gray-300'
                    }`}
                  >
                    {post.liked ? 'Liked' : 'Like'}
                  </button>
                  <button
                    onClick={() => handleShare(post)}
                    className="flex-1 py-2 px-4 bg-blue-200 text-blue-800 font-bold rounded-lg transform transition hover:scale-105 hover:bg-blue-300"
                  >
                    Share
                  </button>
                  <button
                    onClick={() => handleContact(post.contact)}
                    className="flex-1 py-2 px-4 bg-green-200 text-green-800 font-bold rounded-lg transform transition hover:scale-105 hover:bg-green-300"
                  >
                    Contact
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

// Main App
export default function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<LandingPage />} />
        <Route path="/farmer-login" element={<FarmerLogin />} />
        <Route path="/buyer-login" element={<BuyerLogin />} />
        <Route path="/feed" element={<FeedPage />} />
      </Routes>
    </Router>
  );
}