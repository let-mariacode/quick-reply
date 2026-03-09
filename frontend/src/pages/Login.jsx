import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { authService } from '../services/authService';
import AuthInput from '../components/AuthInput';
import LoginIcon from '../assets/login_icon.svg';

const Login = () => {
  const [isLogin, setIsLogin] = useState(true);
  const [formData, setFormData] = useState({ username: '', email: '', password: '' });
  const [error, setError] = useState('');
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');

    try {
      if (isLogin) {
        await authService.login(formData.username, formData.password);
        navigate('/');
      } else {
        await authService.register(formData);
        setIsLogin(true); // Перемикаємо на логін після успішної реєстрації
        alert("Registration successful! Please login.");
      }
    } catch (err) {
      setError(err.response?.data?.detail || "Something went wrong. Please try again.");
    }
  };

  return (
    <div className="min-h-screen flex flex-col items-center pt-24 px-6">

      <div className="mb-12 flex flex-col items-center">
        <img src={LoginIcon} alt="Logo" className="w-12 h-12 mb-4" />
        <h1 className="text-4xl font-playfair text-[#1e1e2d] font-medium tracking-tight">
          QuickReply
        </h1>
      </div>

      <div className="w-full max-w-[440px]">
        <div className="flex border border-gray-200 rounded-lg overflow-hidden mb-12 bg-white">
          <button
            onClick={() => { setIsLogin(true); setError(''); }}
            className={`flex-1 py-3 text-sm font-semibold transition-colors ${
              isLogin ? 'bg-[#1e1e2d] text-white' : 'text-gray-500 hover:bg-gray-50'
            }`}
          >
            Login
          </button>
          <button
            onClick={() => { setIsLogin(false); setError(''); }}
            className={`flex-1 py-3 text-sm font-semibold transition-colors ${
              !isLogin ? 'bg-[#1e1e2d] text-white' : 'text-gray-500 hover:bg-gray-50'
            }`}
          >
            Sign Up
          </button>
        </div>

        {error && (
          <div className="mb-6 p-3 bg-red-50 border border-red-200 text-red-600 text-sm rounded-lg text-center">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-6">
          <AuthInput
            label="Username"
            type="text"
            value={formData.username}
            onChange={(e) => setFormData({...formData, username: e.target.value})}
          />

          {!isLogin && (
            <AuthInput
              label="Email"
              type="email"
              value={formData.email}
              onChange={(e) => setFormData({...formData, email: e.target.value})}
            />
          )}

          <AuthInput
            label="Password"
            type="password"
            value={formData.password}
            onChange={(e) => setFormData({...formData, password: e.target.value})}
          />

          <button className="w-full bg-[#1e1e2d] text-white py-4 rounded-lg font-bold text-sm hover:bg-[#2d2d3f] transition-all mt-4">
            {isLogin ? 'Login' : 'Create Account'}
          </button>
        </form>
      </div>
    </div>
  );
};

export default Login;