import React, { useState } from 'react';
import { useHistory, Link } from 'react-router-dom';
import { authService, vendorService } from '../api';
import { useAuth } from '../AuthContext';

const Login = () => {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState('');
    const [success, setSuccess] = useState('');
    const [loading, setLoading] = useState(false);
    const [showPassword, setShowPassword] = useState(false);
    const [selectedCategory, setSelectedCategory] = useState('Users');
    const { login, vendorLogin } = useAuth();
    const history = useHistory();

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        setError('');
        setSuccess('');

        if (selectedCategory === 'Admin') {
            if (email === 'admin@hldp.com' && password === 'admin123') {
                const adminData = {
                    id: 1,
                    email: email,
                    name: 'Super Admin',
                    role: 'admin'
                };
                login(adminData);
                localStorage.setItem('isAdmin', 'true');
                setSuccess('Admin Login Successful! Redirecting...');
                setTimeout(() => {
                    history.push('/admin/dashboard');
                }, 1500);
            } else {
                setError('Invalid admin credentials.');
            }
            setLoading(false);
            return;
        }

        try {
            let response;
            if (selectedCategory === 'Vendors') {
                response = await vendorService.login(email, password);
                const vendorData = response.data;
                vendorLogin(vendorData);
                localStorage.setItem("vendor", JSON.stringify(vendorData));
                setSuccess('Vendor Login Successful! Redirecting to dashboard...');
                setTimeout(() => history.push('/vendor-dashboard'), 1500);
            } else {
                response = await authService.login(email, password);
                const userData = response.data;
                login(userData);
                setSuccess('Login Successful! Redirecting...');
                setTimeout(() => history.push('/'), 1500);
            }
        } catch (err) {
            setError(err.response?.data || err.message || 'Invalid credentials');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="min-h-[80vh] flex items-center justify-center px-4">
            <div className="bg-white p-8 rounded-[2.5rem] shadow-2xl border border-gray-100 w-full max-w-md relative overflow-hidden">
                <div className="absolute top-0 left-0 w-full h-2 bg-brand-500"></div>
                <h2 className="text-4xl font-black text-gray-900 mb-2 text-center tracking-tight">Welcome Back</h2>
                
                {/* Category Selection Tabs */}
                <div className="flex bg-gray-100 p-1.5 rounded-2xl mb-8">
                    {['Users', 'Vendors', 'Admin'].map((cat) => (
                        <button
                            key={cat}
                            type="button"
                            onClick={() => setSelectedCategory(cat)}
                            className={`flex-1 py-2.5 text-sm font-bold rounded-xl transition-all ${
                                selectedCategory === cat
                                    ? 'bg-white text-brand-500 shadow-sm'
                                    : 'text-gray-500 hover:text-gray-700'
                            }`}
                        >
                            {cat}
                        </button>
                    ))}
                </div>

                {error && <div className="bg-red-50 text-red-500 p-4 rounded-2xl mb-6 text-sm font-bold border border-red-100 animate-in fade-in slide-in-from-top-2">{error}</div>}
                {success && <div className="bg-brand-50 text-brand-600 p-4 rounded-2xl mb-6 text-sm font-bold border border-brand-100 animate-in fade-in slide-in-from-top-2">{success}</div>}
                <form onSubmit={handleSubmit} className="space-y-6">
                    <div>
                        <label className="block text-sm font-bold text-gray-700 mb-1">Email Address</label>
                        <input
                            type="email"
                            required
                            className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:ring-2 focus:ring-brand-500 focus:border-brand-500 outline-none transition-all"
                            placeholder="name@example.com"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                        />
                    </div>
                    <div>
                        <label className="block text-sm font-bold text-gray-700 mb-1">Password</label>
                        <div className="relative">
                            <input
                                type={showPassword ? "text" : "password"}
                                required
                                className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:ring-2 focus:ring-brand-500 focus:border-brand-500 outline-none transition-all"
                                placeholder="••••••••"
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                            />
                            <button
                                type="button"
                                className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 hover:text-brand-500 transition-colors"
                                onClick={() => setShowPassword(!showPassword)}
                            >
                                {showPassword ? (
                                    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                                    </svg>
                                ) : (
                                    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13.875 18.825A10.05 10.05 0 0112 19c-4.478 0-8.268-2.943-9.543-7a9.97 9.97 0 011.563-3.029m5.858.908a3 3 0 114.243 4.243M9.878 9.878l4.242 4.242M9.88 9.88l-3.29-3.29m7.532 7.532l3.29 3.29M3 3l18 18" />
                                    </svg>
                                )}
                            </button>
                        </div>
                        <div className="mt-2 text-right">
                            <Link to="/forgot-password" title="Forgot Password Page" className="text-sm font-bold text-brand-500 hover:text-brand-600 transition-colors">
                                Forgot Password?
                            </Link>
                        </div>
                    </div>
                    <button
                        type="submit"
                        disabled={loading}
                        className={`w-full py-4 bg-brand-500 text-white rounded-xl font-bold text-lg shadow-lg hover:bg-brand-600 transition-all ${loading ? 'opacity-70 cursor-not-allowed' : ''}`}
                    >
                        {loading ? 'Logging in...' : 'Sign In'}
                    </button>
                </form>
                <p className="mt-6 text-center text-gray-600 font-medium">
                    New here? <Link to="/register" className="text-brand-500 hover:underline">Create an account</Link>
                </p>
            </div>
        </div>
    );
};

export default Login;
