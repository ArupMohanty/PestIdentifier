// src/App.tsx

import React from 'react';
import { Routes, Route } from 'react-router-dom';
import AppHeader from './components/AppHeader';
import LandingScreen from './screens/LandingScreen';
import SubmissionScreen from './screens/SubmissionScreen';
import IdentificationScreen from './screens/IdentificationScreen';
import ScopeScreen from './screens/ScopeScreen';
import DetailsScreen from './screens/DetailsScreen';
import QuoteScreen from './screens/QuoteScreen'; // Import the new QuoteScreen
import ConfirmationScreen from './screens/ConfirmationScreen';

function App() {
  return (
    <div className="App">
      <AppHeader />
      <main className="main-content">
        <Routes>
          <Route path="/" element={<LandingScreen />} />
          <Route path="/submit" element={<SubmissionScreen />} />
          <Route path="/identify" element={<IdentificationScreen />} />
          <Route path="/scope" element={<ScopeScreen />} />
          <Route path="/details" element={<DetailsScreen />} />
          <Route path="/quote" element={<QuoteScreen />} /> {/* Add the new route for the quote screen */}
          <Route path="/confirm" element={<ConfirmationScreen />} />
        </Routes>
      </main>
    </div>
  );
}

export default App;