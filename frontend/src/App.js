// Triggering re-compile for vendor dashboard fix
import React from 'react';
import { BrowserRouter as Router, Route, Switch } from 'react-router-dom';
import { AuthProvider } from './AuthContext';
import { CartProvider } from './CartContext';
import Home from './pages/Home';
import Login from './pages/Login';
import Register from './pages/Register';
import StoreDetails from './pages/StoreDetails';
import RestaurantDetails from './pages/RestaurantDetails';
import CartPage from './pages/CartPage';
import CheckoutPage from './pages/CheckoutPage';
import OrderSuccess from './pages/OrderSuccess';
import OrderTracking from './pages/OrderTracking';
import ForgotPassword from './pages/ForgotPassword';
import ResetPassword from './pages/ResetPassword';
import BookChef from './pages/BookChef';
import ChefProfile from './pages/ChefProfile';
import FoodRescue from './pages/FoodRescue';
import ChefRegister from './pages/ChefRegister';
import Navbar from './components/Navbar';
import ChatBot from './components/ChatBot';
import StayFit from './pages/StayFit';
import GrowSell from './pages/GrowSell';
import VendorDashboard from './pages/VendorDashboard';
import AdminDashboard from './pages/AdminDashboard';
import AdminOrders from './pages/AdminOrders';
import AdminHomeChefBookings from './pages/AdminHomeChefBookings';
import AdminVendorBookings from './pages/AdminVendorBookings';
import AdminUsers from './pages/AdminUsers';
import AdminProducts from './pages/AdminProducts';
import AdminProtectedRoute from './components/AdminProtectedRoute';

function App() {
    return (
        <AuthProvider>
            <CartProvider>
                <Router>
                    <Route render={({ location }) => {
                        const isAdminRoute = location.pathname.startsWith('/admin');
                        return (
                            <div className="flex flex-col min-h-screen">
                                {!isAdminRoute && <Navbar />}
                                <main className={isAdminRoute ? "flex-grow" : "flex-grow pt-16"}>
                                    <Switch>
                                        <Route exact path="/" component={Home} />
                                        <Route path="/login" component={Login} />
                                        <Route path="/register" component={Register} />
                                        <Route path="/store/:id" component={StoreDetails} />
                                        <Route path="/restaurant/:id" component={RestaurantDetails} />
                                        <Route path="/book-chef" component={BookChef} />
                                        <Route path="/chef-register" component={ChefRegister} />
                                        <Route path="/chef/:id" component={ChefProfile} />
                                        <Route path="/stay-fit" component={StayFit} />
                                        <Route path="/food-rescue" component={FoodRescue} />
                                        <Route path="/grow-sell" component={GrowSell} />
                                        <Route path="/vendor-dashboard" component={VendorDashboard} />
                                        <Route path="/forgot-password" component={ForgotPassword} />
                                        <Route path="/reset-password" component={ResetPassword} />
                                        <Route path="/cart" component={CartPage} />
                                        <Route path="/checkout" component={CheckoutPage} />
                                        <Route path="/order-success" component={OrderSuccess} />
                                        <Route path="/orders" component={OrderTracking} />
                                        {/* Admin Routes */}
                                        <AdminProtectedRoute path="/admin/dashboard" component={AdminDashboard} />
                                        <AdminProtectedRoute path="/admin/orders" component={AdminOrders} />
                                        <AdminProtectedRoute path="/admin/homechef-bookings" component={AdminHomeChefBookings} />
                                        <AdminProtectedRoute path="/admin/vendor-bookings" component={AdminVendorBookings} />
                                        <AdminProtectedRoute path="/admin/users" component={AdminUsers} />
                                        <AdminProtectedRoute path="/admin/products" component={AdminProducts} />
                                    </Switch>
                                </main>
                                {!isAdminRoute && <ChatBot />}
                            </div>
                        );
                    }} />
                </Router>
            </CartProvider>
        </AuthProvider>
    );
}

export default App;
