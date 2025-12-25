import React from 'react';
import { BrowserRouter as Router, Route, Routes } from 'react-router-dom';
import StdPage from './pages/StdPage';

const App = () => {
  return (
    <Router>
      <div className="flex h-screen bg-gray-100">
        <main className="flex-1 overflow-y-auto p-5">
          <Routes>
            <Route path="/" element={<StdPage />} />
            <Route path="/stand" element={<StdPage />} />
          </Routes>
        </main>
      </div>
    </Router>
  );
};

export default App;