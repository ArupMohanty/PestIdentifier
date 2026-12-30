import React from 'react';
import { Link } from 'react-router-dom';
import { useAppContext } from '../context/AppContext';

// It's good practice to type function components with React.FC
const AppHeader: React.FC = () => {
  const { resetApp } = useAppContext();

  // By letting the Link handle navigation, we no longer need `useNavigate`
  // or a complex event handler. The onClick is now only responsible for
  // resetting the application state.

  return (
    <header className="app-header">
      {/* The `to="/"` prop handles the navigation.
          The `onClick` prop handles the state reset.
          This is cleaner and more declarative. */}
      <Link to="/" onClick={resetApp} className="brand-logo">
        PestQuote
      </Link>
    </header>
  );
};

export default AppHeader;