import axios from 'axios';

const API_URL = 'http://localhost:8080/api';

const api = axios.create({
    baseURL: API_URL,
    headers: {
        'Content-Type': 'application/json',
    },
});

api.interceptors.request.use(
    (config) => {
        // Skip auth header for vendor endpoints to avoid stale user token 401s
        if (config.url.includes('/vendor/')) {
            return config;
        }
        
        const user = JSON.parse(localStorage.getItem('user'));
        if (user && user.accessToken) {
            config.headers['Authorization'] = 'Bearer ' + user.accessToken;
        }
        return config;
    },
    (error) => {
        return Promise.reject(error);
    }
);

export const authService = {
    login: (email, password) => api.post('/auth/signin', { email, password }),
    register: (userData) => api.post('/auth/signup', userData),
    logout: () => localStorage.removeItem('user'),
    sendOtp: (email) => api.post('/auth/send-otp', { email }),
    verifyOtp: (email, otp) => api.post('/auth/verify-otp', { email, otp }),
};

export const publicService = {
    getStores: () => api.get('/public/stores'),
    getStoreItems: (id) => api.get(`/public/stores/${id}/items`),
    getRestaurants: () => api.get('/public/restaurants'),
    getRestaurantMenu: (id) => api.get(`/public/restaurants/${id}/menu`),
};

export const orderService = {
    placeOrder: (orderData) => api.post('/orders', orderData),
    getOrders: () => api.get('/orders'),
    getOrder: (id) => api.get(`/orders/${id}`),
};

export const aiService = {
    getRecommendations: () => api.get('/ai/recommendations'),
    getPopular: () => api.get('/ai/popular'),
    getSearchSuggestions: (query) => api.get(`/ai/search-suggestions?query=${query}`),
};

export const chefService = {
    getChefs: () => api.get('/chefs'),
    getChefById: (id) => api.get(`/chefs/${id}`),
    createBooking: (bookingData) => api.post(`/book-chef`, bookingData),
    getUserBookings: (userId) => api.get(`/bookings/chef/user/${userId}`),
    getAllBookings: () => api.get('/chef-bookings'),
    updateBookingStatus: (id, status) => api.put(`/bookings/chef/${id}/status`, { status }),
};

export const reviewService = {
    getReviews: (productId) => api.get(`/reviews/${productId}`),
    addReview: (reviewData) => api.post('/reviews', reviewData),
};

export const vendorService = {
    login: (email, password) => api.post('/vendor/login', { email, password }),
    getGrowListings: () => api.get('/vendor/grow-listings'),
    acceptListing: (listingId) => api.put(`/vendor/accept/${listingId}`),
};

export const growSellService = {
    createListing: (formData) => api.post('/grow-sell/grow-listing', formData),
    getPendingListings: () => api.get('/grow-sell/pending'),
    getMyListings: (phone) => api.get(`/grow-sell/my-listings?phone=${phone}`),
    approveListing: (id) => api.put(`/grow-sell/approve/${id}`),
};

export default api;
