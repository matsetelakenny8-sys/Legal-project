
import React, { useState } from 'react';
import Modal from '../ui/Modal';
import Input from '../ui/Input';
import Button from '../ui/Button';

interface AuthModalProps {
  onClose: () => void;
  onLogin: (email: string) => void;
  onSignUp: (email: string) => void;
}

const AuthModal: React.FC<AuthModalProps> = ({ onClose, onLogin, onSignUp }) => {
  const [isLoginView, setIsLoginView] = useState(true);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email || !password) {
      setError('Please fill in all fields.');
      return;
    }
    setError('');
    if (isLoginView) {
      onLogin(email);
    } else {
      onSignUp(email);
    }
  };

  return (
    <Modal isOpen={true} onClose={onClose} title={isLoginView ? 'Login' : 'Sign Up'}>
      <form onSubmit={handleSubmit} className="space-y-4">
        {error && <p className="text-red-500 text-sm">{error}</p>}
        <Input
          id="email"
          label="Email Address"
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
          placeholder="you@example.com"
        />
        <Input
          id="password"
          label="Password"
          type="password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
          placeholder="••••••••"
        />
        <Button type="submit" className="w-full">
          {isLoginView ? 'Login' : 'Create Account'}
        </Button>
        <p className="text-sm text-center text-gray-600">
          {isLoginView ? "Don't have an account?" : "Already have an account?"}{' '}
          <button
            type="button"
            onClick={() => setIsLoginView(!isLoginView)}
            className="font-medium text-blue-600 hover:text-blue-500"
          >
            {isLoginView ? 'Sign Up' : 'Login'}
          </button>
        </p>
      </form>
    </Modal>
  );
};

export default AuthModal;
