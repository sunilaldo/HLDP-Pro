import React from 'react';
import { Route, Redirect } from 'react-router-dom';
import { useAuth } from '../AuthContext';

const AdminProtectedRoute = ({ component: Component, ...rest }) => {
  const { user } = useAuth();
  
  // Note: Since we are using mock login in AdminLogin, we also check localStorage.isAdmin
  const isAdmin = user?.role === 'admin' || localStorage.getItem('isAdmin') === 'true';

  return (
    <Route
      {...rest}
      render={(props) => {
        if (isAdmin) {
          return <Component {...props} />;
        } else {
          return (
            <Redirect
              to={{
                pathname: '/login',
                state: { from: props.location },
              }}
            />
          );
        }
      }}
    />
  );
};

export default AdminProtectedRoute;
