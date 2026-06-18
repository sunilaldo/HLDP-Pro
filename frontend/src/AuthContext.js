import React, { createContext, useState, useContext, useEffect } from 'react';

const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {
    const [user, setUser] = useState(null);
    const [vendor, setVendorState] = useState(null);
    const [loading, setLoading] = useState(true);
    const [location, setLocationState] = useState(null);

    useEffect(() => {
        const savedUser = localStorage.getItem('user');
        if (savedUser) {
            setUser(JSON.parse(savedUser));
        }

        const savedVendor = localStorage.getItem('vendor');
        if (savedVendor) {
            setVendorState(JSON.parse(savedVendor));
        }
        
        const savedLocation = localStorage.getItem('location');
        if (savedLocation) {
            setLocationState(savedLocation);
        }
        
        setLoading(false);
    }, []);

    const login = (userData) => {
        localStorage.setItem('user', JSON.stringify(userData));
        setUser(userData);
    };

    const vendorLogin = (vendorData) => {
        localStorage.setItem('vendor', JSON.stringify(vendorData));
        setVendorState(vendorData);
    };

    const logout = () => {
        localStorage.removeItem('user');
        localStorage.removeItem('vendor');
        setUser(null);
        setVendorState(null);
    };

    const setLocation = (loc) => {
        localStorage.setItem('location', loc);
        setLocationState(loc);
    };

    return (
        <AuthContext.Provider value={{ user, vendor, login, vendorLogin, logout, loading, location, setLocation }}>
            {children}
        </AuthContext.Provider>
    );
};

export const useAuth = () => useContext(AuthContext);
