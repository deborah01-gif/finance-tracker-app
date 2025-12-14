import React, { useState } from 'react';
import { Check, BarChart3, AlertCircle } from 'lucide-react';

const AuthPage = ({ onLogin }) => {
  const [isLogin, setIsLogin] = useState(true);
  const [successMessage, setSuccessMessage] = useState('');
  const [errorMessage, setErrorMessage] = useState('');
  
  // Form States
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    password: ''
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    setErrorMessage('');
    setSuccessMessage('');
    
    // Get existing users from "Mock DB" (Local Storage)
    const existingUsers = JSON.parse(localStorage.getItem('finance_users') || '[]');

    // --- CREATE ACCOUNT LOGIC ---
    if (!isLogin) {
        // 1. Check if email already exists
        if (existingUsers.find(u => u.email === formData.email)) {
            setErrorMessage('User with this email already exists.');
            return;
        }

        // 2. Validate Password Length
        if (formData.password.length < 8) {
            setErrorMessage('Password must be at least 8 characters long.');
            return;
        }

        // 3. Save new user to "Mock DB"
        const newUser = {
            name: formData.fullName, 
            email: formData.email,
            password: formData.password
        };
        existingUsers.push(newUser);
        localStorage.setItem('finance_users', JSON.stringify(existingUsers));

        // 4. Switch to Sign In
        setSuccessMessage('Account created successfully! Please sign in.');
        setIsLogin(true); 
        // Clear password so they have to re-type it to confirm they know it
        setFormData({ ...formData, password: '' });
        return;
    }

    // --- SIGN IN LOGIC (STRICT) ---
    if (isLogin) {
        // 1. Check "Mock DB" for user
        const foundUser = existingUsers.find(
            u => u.email === formData.email && u.password === formData.password
        );

        if (foundUser) {
            // SUCCESS: Log them in with their stored data
            onLogin({
                name: foundUser.name, 
                email: foundUser.email
            });
        } else {
            // FAILURE: Strictly reject if not found
            setErrorMessage('Invalid email or password. Please check your credentials or create an account.');
        }
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center p-4">
      <div className="max-w-5xl w-full grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
        
        {/* Left Side: Marketing */}
        <div className="space-y-8 pr-8 hidden md:block">
            <div className="bg-emerald-100 w-16 h-16 rounded-2xl flex items-center justify-center mx-auto md:mx-0">
                <BarChart3 className="w-8 h-8 text-emerald-600" />
            </div>
            <h1 className="text-4xl font-bold text-gray-900 leading-tight">
                Manage Your Money
            </h1>
            <p className="text-lg text-gray-600">
                Track expenses, visualize spending patterns, and take control of your finances with our intuitive personal finance tracker.
            </p>
            <ul className="space-y-4">
                {['Real-time expense tracking', 'Smart analytics & insights', 'Export & backup your data'].map((item, idx) => (
                    <li key={idx} className="flex items-center gap-3 text-gray-700 font-medium">
                        <div className="w-2 h-2 rounded-full bg-emerald-500"></div>
                        {item}
                    </li>
                ))}
            </ul>
        </div>

        {/* Right Side: Form */}
        <div className="bg-white rounded-3xl shadow-xl p-8 md:p-10">
            {/* Toggle Switch */}
            <div className="bg-gray-100 p-1 rounded-xl flex mb-6">
                <button 
                    onClick={() => { setIsLogin(true); setSuccessMessage(''); setErrorMessage(''); }}
                    className={`flex-1 py-2.5 text-sm font-bold rounded-lg transition-all ${isLogin ? 'bg-white text-gray-800 shadow-sm' : 'text-gray-500 hover:text-gray-700'}`}
                >
                    Sign In
                </button>
                <button 
                    onClick={() => { setIsLogin(false); setSuccessMessage(''); setErrorMessage(''); }}
                    className={`flex-1 py-2.5 text-sm font-bold rounded-lg transition-all ${!isLogin ? 'bg-white text-gray-800 shadow-sm' : 'text-gray-500 hover:text-gray-700'}`}
                >
                    Create Account
                </button>
            </div>

            {/* Notifications */}
            {successMessage && (
                <div className="mb-6 p-4 bg-emerald-50 border border-emerald-100 rounded-xl flex items-center gap-3 text-emerald-700 text-sm font-medium animate-in fade-in">
                    <div className="bg-emerald-100 p-1 rounded-full"><Check className="w-4 h-4" /></div>
                    {successMessage}
                </div>
            )}
            {errorMessage && (
                <div className="mb-6 p-4 bg-red-50 border border-red-100 rounded-xl flex items-center gap-3 text-red-600 text-sm font-medium animate-in fade-in">
                    <AlertCircle className="w-5 h-5 flex-shrink-0" />
                    {errorMessage}
                </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-5">
                {!isLogin && (
                    <div>
                        <label className="block text-sm font-bold text-gray-700 mb-1.5">Full Name</label>
                        <input 
                            type="text" 
                            required
                            placeholder="John Doe"
                            className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-emerald-500 transition-all"
                            value={formData.fullName}
                            onChange={(e) => setFormData({...formData, fullName: e.target.value})}
                        />
                    </div>
                )}

                <div>
                    <label className="block text-sm font-bold text-gray-700 mb-1.5">Email</label>
                    <input 
                        type="email" 
                        required
                        placeholder="you@example.com"
                        className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-emerald-500 transition-all"
                        value={formData.email}
                        onChange={(e) => setFormData({...formData, email: e.target.value})}
                    />
                </div>

                <div>
                    <label className="block text-sm font-bold text-gray-700 mb-1.5">Password</label>
                    <input 
                        type="password" 
                        required
                        placeholder={!isLogin ? "Create Password" : "Password"}
                        className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-emerald-500 transition-all"
                        value={formData.password}
                        onChange={(e) => setFormData({...formData, password: e.target.value})}
                    />
                    {!isLogin && <p className="text-xs text-gray-400 mt-1">Password must be at least 8 characters long</p>}
                </div>

                <button type="submit" className="w-full bg-emerald-500 hover:bg-emerald-600 text-white font-bold py-3.5 rounded-xl transition-colors shadow-lg shadow-emerald-200">
                    {isLogin ? 'Sign In' : 'Create Account'}
                </button>
            </form>

            <div className="mt-8 relative flex items-center justify-center">
                <div className="absolute inset-0 flex items-center"><div className="w-full border-t border-gray-200"></div></div>
                <div className="relative bg-white px-4 text-sm text-gray-500 font-medium">or continue with</div>
            </div>

            <button className="mt-6 w-full bg-white border border-gray-200 text-gray-700 font-bold py-3.5 rounded-xl hover:bg-gray-50 transition-colors flex items-center justify-center gap-2">
                <svg className="w-5 h-5" viewBox="0 0 24 24">
                    <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" />
                    <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" />
                    <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" />
                    <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" />
                </svg>
                Google
            </button>
        </div>
      </div>
    </div>
  );
};

export default AuthPage;