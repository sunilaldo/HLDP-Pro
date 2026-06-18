import React, { useState } from 'react';
import { useHistory, Link } from 'react-router-dom';
import { authService } from '../api';

const Register = () => {
    const [formData, setFormData] = useState({ 
        name: '', 
        email: '', 
        password: '', 
        confirmPassword: '', 
        phone: '', 
        role: 'USER' 
    });
    const [errors, setErrors] = useState({});
    const [showPassword, setShowPassword] = useState(false);
    const [showConfirmPassword, setShowConfirmPassword] = useState(false);
    const [loading, setLoading] = useState(false);
    const [successMsg, setSuccessMsg] = useState('');
    const [otp, setOtp] = useState('');
    const [otpSent, setOtpSent] = useState(false);
    const [otpLoading, setOtpLoading] = useState(false);
    const [isEmailVerified, setIsEmailVerified] = useState(false);
    const history = useHistory();

    const validate = () => {
        let tempErrors = {};
        if (!formData.name || formData.name.length < 3) {
            tempErrors.name = "Full Name must be at least 3 characters";
        }
        
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!formData.email || !emailRegex.test(formData.email)) {
            tempErrors.email = "Please enter a valid email address (e.g. user@gmail.com)";
        }

        const phoneRegex = /^\d{10}$/;
        if (!formData.phone || !phoneRegex.test(formData.phone)) {
            tempErrors.phone = "Phone Number must contain exactly 10 digits";
        }

        if (!formData.password || formData.password.length < 6) {
            tempErrors.password = "Password must be at least 6 characters";
        }

        if (formData.password !== formData.confirmPassword) {
            tempErrors.confirmPassword = "Passwords do not match";
        }

        if (!isEmailVerified) {
            tempErrors.email = "Please verify your email with OTP first";
        }

        setErrors(tempErrors);
        return Object.keys(tempErrors).length === 0;
    };

    const handleSendOtp = async () => {
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!formData.email || !emailRegex.test(formData.email)) {
            setErrors({ email: "Please enter a valid email to receive OTP" });
            return;
        }

        setOtpLoading(true);
        setErrors({});
        try {
            await authService.sendOtp(formData.email);
            setOtpSent(true);
            setSuccessMsg('Verification code sent to your email.');
            setTimeout(() => setSuccessMsg(''), 5000);
        } catch (err) {
            setErrors({ email: err.response?.data?.message || 'Failed to send OTP' });
        } finally {
            setOtpLoading(false);
        }
    };

    const handleVerifyOtp = async () => {
        if (!otp || otp.length < 6) {
            setErrors({ otp: "Please enter the 6-digit code" });
            return;
        }

        setOtpLoading(true);
        setErrors({});
        try {
            await authService.verifyOtp(formData.email, otp);
            setIsEmailVerified(true);
            setSuccessMsg('Email verified successfully!');
            setTimeout(() => setSuccessMsg(''), 5000);
        } catch (err) {
            setErrors({ otp: err.response?.data?.message || 'Invalid verification code' });
        } finally {
            setOtpLoading(false);
        }
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        if (!validate()) return;

        setLoading(true);
        setErrors({});
        try {
            // Remove confirmPassword before sending to API
            const { confirmPassword, ...registerData } = formData;
            await authService.register(registerData);
            setSuccessMsg('Account created successfully. Please check your email for a welcome message.');
            setTimeout(() => {
                history.push('/login');
            }, 3000);
        } catch (err) {
            setErrors({ server: err.response?.data?.message || 'Registration failed' });
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="min-h-[90vh] flex items-center justify-center px-4 py-12 bg-gray-50">
            <div className="bg-white p-8 rounded-3xl shadow-2xl border border-gray-100 w-full max-w-md animate-in fade-in zoom-in duration-500">
                <div className="text-center mb-10">
                    <h2 className="text-4xl font-black text-gray-900 mb-2">Join HLDP</h2>
                    <p className="text-gray-500 font-bold">Fast & Fresh delivery starts here</p>
                </div>

                {successMsg && (
                    <div className="bg-green-50 text-green-600 p-4 rounded-2xl mb-6 text-sm font-black border border-green-100 flex items-center space-x-3">
                        <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                            <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                        </svg>
                        <span>{successMsg}</span>
                    </div>
                )}

                {errors.server && (
                    <div className="bg-red-50 text-red-500 p-4 rounded-2xl mb-6 text-sm font-black border border-red-100">
                        {errors.server}
                    </div>
                )}

                <form onSubmit={handleSubmit} className="space-y-5">
                    <div>
                        <label className="block text-sm font-black text-gray-700 mb-2 px-1">Full Name</label>
                        <input
                            type="text"
                            placeholder="John Doe"
                            className={`w-full px-5 py-4 rounded-2xl border ${errors.name ? 'border-red-300 bg-red-50' : 'border-gray-200'} focus:ring-4 focus:ring-brand-500/10 outline-none transition-all font-bold`}
                            value={formData.name}
                            onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        />
                        {errors.name && <p className="mt-2 text-xs text-red-500 font-bold px-1">{errors.name}</p>}
                    </div>

                    <div>
                        <label className="block text-sm font-black text-gray-700 mb-2 px-1">Email Address</label>
                        <div className="relative">
                            <input
                                type="email"
                                placeholder="user@gmail.com"
                                className={`w-full px-5 py-4 rounded-2xl border ${errors.email ? 'border-red-300 bg-red-50' : 'border-gray-200'} focus:ring-4 focus:ring-brand-500/10 outline-none transition-all font-bold pr-32`}
                                value={formData.email}
                                onChange={(e) => {
                                    setFormData({ ...formData, email: e.target.value });
                                    setIsEmailVerified(false);
                                    setOtpSent(false);
                                }}
                                disabled={isEmailVerified}
                            />
                            {!isEmailVerified && (
                                <button
                                    type="button"
                                    onClick={handleSendOtp}
                                    disabled={otpLoading || !formData.email}
                                    className="absolute right-2 top-1/2 -translate-y-1/2 px-4 py-2 bg-brand-500 text-white text-xs font-black rounded-xl hover:bg-brand-600 transition-all disabled:opacity-50"
                                >
                                    {otpLoading ? 'Sending...' : (otpSent ? 'Resend' : 'Send OTP')}
                                </button>
                            )}
                            {isEmailVerified && (
                                <div className="absolute right-4 top-1/2 -translate-y-1/2 text-green-500">
                                    <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" viewBox="0 0 20 20" fill="currentColor">
                                        <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                                    </svg>
                                </div>
                            )}
                        </div>
                        {errors.email && <p className="mt-2 text-xs text-red-500 font-bold px-1">{errors.email}</p>}
                    </div>

                    {otpSent && !isEmailVerified && (
                        <div className="animate-in fade-in slide-in-from-top-2">
                            <label className="block text-sm font-black text-gray-700 mb-2 px-1">Verification Code</label>
                            <div className="relative">
                                <input
                                    type="text"
                                    placeholder="Enter 6-digit code"
                                    maxLength="6"
                                    className={`w-full px-5 py-4 rounded-2xl border ${errors.otp ? 'border-red-300 bg-red-50' : 'border-gray-200'} focus:ring-4 focus:ring-brand-500/10 outline-none transition-all font-bold pr-32`}
                                    value={otp}
                                    onChange={(e) => setOtp(e.target.value.replace(/\D/g, ''))}
                                />
                                <button
                                    type="button"
                                    onClick={handleVerifyOtp}
                                    disabled={otpLoading || otp.length < 6}
                                    className="absolute right-2 top-1/2 -translate-y-1/2 px-4 py-2 bg-gray-900 text-white text-xs font-black rounded-xl hover:bg-black transition-all disabled:opacity-50"
                                >
                                    {otpLoading ? 'Verifying...' : 'Verify'}
                                </button>
                            </div>
                            {errors.otp && <p className="mt-2 text-xs text-red-500 font-bold px-1">{errors.otp}</p>}
                        </div>
                    )}

                    <div>
                        <label className="block text-sm font-black text-gray-700 mb-2 px-1">Phone Number</label>
                        <input
                            type="tel"
                            placeholder="9876543210"
                            className={`w-full px-5 py-4 rounded-2xl border ${errors.phone ? 'border-red-300 bg-red-50' : 'border-gray-200'} focus:ring-4 focus:ring-brand-500/10 outline-none transition-all font-bold`}
                            value={formData.phone}
                            onChange={(e) => {
                                const value = e.target.value.replace(/\D/g, '');
                                if (value.length <= 10) {
                                    setFormData({ ...formData, phone: value });
                                }
                            }}
                        />
                        {errors.phone && <p className="mt-2 text-xs text-red-500 font-bold px-1">{errors.phone}</p>}
                    </div>

                    <div>
                        <label className="block text-sm font-black text-gray-700 mb-2 px-1">Password</label>
                        <div className="relative">
                            <input
                                type={showPassword ? "text" : "password"}
                                placeholder="••••••••"
                                className={`w-full px-5 py-4 rounded-2xl border ${errors.password ? 'border-red-300 bg-red-50' : 'border-gray-200'} focus:ring-4 focus:ring-brand-500/10 outline-none transition-all font-bold`}
                                value={formData.password}
                                onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                            />
                            <button
                                type="button"
                                className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 hover:text-brand-500 transition-colors"
                                onClick={() => setShowPassword(!showPassword)}
                            >
                                {showPassword ? (
                                    <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                                    </svg>
                                ) : (
                                    <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13.875 18.825A10.05 10.05 0 0112 19c-4.478 0-8.268-2.943-9.543-7a9.97 9.97 0 011.563-3.029m5.858.908a3 3 0 114.243 4.243M9.878 9.878l4.242 4.242M9.88 9.88l-3.29-3.29m7.532 7.532l3.29 3.29M3 3l18 18" />
                                    </svg>
                                )}
                            </button>
                        </div>
                        {errors.password && <p className="mt-2 text-xs text-red-500 font-bold px-1">{errors.password}</p>}
                    </div>

                    <div>
                        <label className="block text-sm font-black text-gray-700 mb-2 px-1">Confirm Password</label>
                        <div className="relative">
                            <input
                                type={showConfirmPassword ? "text" : "password"}
                                placeholder="••••••••"
                                className={`w-full px-5 py-4 rounded-2xl border ${errors.confirmPassword ? 'border-red-300 bg-red-50' : 'border-gray-200'} focus:ring-4 focus:ring-brand-500/10 outline-none transition-all font-bold`}
                                value={formData.confirmPassword}
                                onChange={(e) => setFormData({ ...formData, confirmPassword: e.target.value })}
                            />
                            <button
                                type="button"
                                className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 hover:text-brand-500 transition-colors"
                                onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                            >
                                {showConfirmPassword ? (
                                    <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                                    </svg>
                                ) : (
                                    <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13.875 18.825A10.05 10.05 0 0112 19c-4.478 0-8.268-2.943-9.543-7a9.97 9.97 0 011.563-3.029m5.858.908a3 3 0 114.243 4.243M9.878 9.878l4.242 4.242M9.88 9.88l-3.29-3.29m7.532 7.532l3.29 3.29M3 3l18 18" />
                                    </svg>
                                )}
                            </button>
                        </div>
                        {errors.confirmPassword && <p className="mt-2 text-xs text-red-500 font-bold px-1">{errors.confirmPassword}</p>}
                    </div>

                    <button
                        type="submit" disabled={loading || !isEmailVerified}
                        className={`w-full py-5 bg-gray-900 text-white rounded-2xl font-black text-xl hover:bg-black transition-all shadow-xl shadow-gray-200 active:scale-95 flex items-center justify-center ${loading || !isEmailVerified ? 'opacity-70 pointer-events-none' : ''}`}
                    >
                        {loading ? (
                            <>
                                <svg className="animate-spin -ml-1 mr-3 h-6 w-6 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                                </svg>
                                Processing...
                            </>
                        ) : 'Create Account'}
                    </button>
                </form>
                
                <div className="mt-10 pt-8 border-t border-gray-100 text-center">
                    <p className="text-gray-500 font-bold">
                        Already have an account? <Link to="/login" className="text-brand-500 hover:text-brand-600 transition-colors">Sign In here</Link>
                    </p>
                </div>
            </div>
        </div>
    );
};

export default Register;
