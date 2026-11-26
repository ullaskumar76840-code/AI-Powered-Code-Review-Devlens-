import React, { useState } from 'react';
import LandingPage from './Component/LandingPage';
import AuthSidebar from './Component/AuthPage';
import CodeReviewPage from './Component/IdeWorkspace';
import Markdown from "react-markdown";
import './App.css';

export default function App() {
  const [currentPage, setCurrentPage] = useState('landing');
  const [isAuthOpen, setIsAuthOpen] = useState(false);
  const [user, setUser] = useState(null);

  const handleOpenAuth = () => {
    setIsAuthOpen(true);
  };

  const handleCloseAuth = () => {
    setIsAuthOpen(false);
  };

  const handleAuthSuccess = (userData) => {
    setUser(userData);
    setIsAuthOpen(false);
    setCurrentPage('review');
  };

  const handleOpenIde = () => {
    setCurrentPage('review');
  };

  const handleLogout = () => {
    setUser(null);
    setCurrentPage('landing');
  };

  return (
    <div className="app-root">
      {currentPage === 'landing' ? (
        <>
          <LandingPage
            onOpenAuth={handleOpenAuth}
            onOpenIde={handleOpenIde}
          />
          <AuthSidebar
            isOpen={isAuthOpen}
            onClose={handleCloseAuth}
            onAuthSuccess={handleAuthSuccess}
          />
        </>
      ) : (
        <CodeReviewPage
          user={user}
          onBackToHome={handleLogout}
        />
      )}
    </div>
  );
}