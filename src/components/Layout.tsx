import React, { Suspense } from 'react';
import { Outlet } from 'react-router-dom';
import AppHeader from './AppHeader';

const Layout = () => {
  return (
    <div className="app-container">
      <AppHeader />
      <main className="screen-content">
        {/* Suspense provides a fallback UI while lazy-loaded components are fetched */}
        <Suspense
          fallback={
            <div className="screen-container centered">
              <div className="loader"></div>
            </div>
          }
        >
          <Outlet />
        </Suspense>
      </main>
    </div>
  );
};

export default Layout;