
import React, { useState, useEffect } from 'react';
import Header from './components/layout/Header';
import Footer from './components/layout/Footer';
import Dashboard from './components/dashboard/Dashboard';
import DocumentAnalyzer from './components/features/DocumentAnalyzer';
import WillGenerator from './components/features/WillGenerator';
import RightsEducation from './components/features/RightsEducation';
import SassaAssistant from './components/features/SassaAssistant';
import AuthModal from './components/auth/AuthModal';
import { User } from './types';

type View = 'dashboard' | 'analyzer' | 'will' | 'education' | 'sassa';

const App: React.FC = () => {
  const [user, setUser] = useState<User | null>(null);
  const [view, setView] = useState<View>('dashboard');
  const [isAuthModalOpen, setIsAuthModalOpen] = useState(false);

  // Simulate checking for a logged-in user on component mount
  useEffect(() => {
    // In a real app, you'd check localStorage or a token here.
    // For this demo, we start logged out.
  }, []);

  const handleLogin = (email: string) => {
    // Simulate a successful login
    setUser({ email, name: email.split('@')[0] });
    setIsAuthModalOpen(false);
    setView('dashboard');
  };

  const handleLogout = () => {
    setUser(null);
    setView('dashboard');
  };

  const handleSignUp = (email: string) => {
    // Simulate sign-up and auto-login
    setUser({ email, name: email.split('@')[0] });
    setIsAuthModalOpen(false);
    setView('dashboard');
  };

  const renderView = () => {
    switch (view) {
      case 'analyzer':
        return <DocumentAnalyzer />;
      case 'will':
        return <WillGenerator />;
      case 'education':
        return <RightsEducation />;
      case 'sassa':
        return <SassaAssistant />;
      case 'dashboard':
      default:
        return <Dashboard setView={setView} user={user} openAuthModal={() => setIsAuthModalOpen(true)} />;
    }
  };

  return (
    <div className="flex flex-col min-h-screen bg-gray-50 font-sans text-gray-800">
      <Header 
        user={user} 
        onLogin={() => setIsAuthModalOpen(true)} 
        onLogout={handleLogout} 
        onLogoClick={() => setView('dashboard')}
      />
      <main className="flex-grow container mx-auto px-4 py-8 md:py-12">
        {renderView()}
      </main>
      <Footer />
      {isAuthModalOpen && !user && (
        <AuthModal
          onClose={() => setIsAuthModalOpen(false)}
          onLogin={handleLogin}
          onSignUp={handleSignUp}
        />
      )}
    </div>
  );
};

export default App;
