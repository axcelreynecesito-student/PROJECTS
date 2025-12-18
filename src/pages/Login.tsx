import { useState } from 'react';
import { Button } from '../components/ui/Button';
import { Input } from '../components/ui/Input';

interface LoginProps {
  onLogin: () => void;
}

export function Login({ onLogin }: LoginProps) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showForgotPassword, setShowForgotPassword] = useState(false);

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    onLogin();
  };

  const handleForgotPassword = (e: React.FormEvent) => {
    e.preventDefault();
    alert('Password reset link sent to your email!');
    setShowForgotPassword(false);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#0D3B2E] to-[#73A38D] flex items-center justify-center p-4">
      <div className="bg-white rounded-2xl shadow-2xl w-full max-w-md p-8">
        {/* Logo */}
        <div className="text-center mb-8">
          <div className="w-20 h-20 bg-[#0D3B2E] rounded-full mx-auto mb-4 flex items-center justify-center">
            <span className="text-3xl text-[#F2C94C]">CSU</span>
          </div>
          <h2 className="text-[#1A1A1A] mb-2">
            {showForgotPassword ? 'Forgot Password' : 'Welcome Back'}
          </h2>
          <p className="text-gray-600 text-sm">
            {showForgotPassword 
              ? 'Enter your email to reset your password' 
              : 'Student Violation & Ticketing System'
            }
          </p>
        </div>

        {/* Form */}
        {!showForgotPassword ? (
          <form onSubmit={handleLogin} className="space-y-4">
            <Input
              type="email"
              label="Email Address"
              placeholder="admin@csu.edu.ph"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
            <Input
              type="password"
              label="Password"
              placeholder="Enter your password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />

            <div className="flex items-center justify-between text-sm">
              <label className="flex items-center gap-2 text-gray-600">
                <input type="checkbox" className="rounded" />
                Remember me
              </label>
              <button
                type="button"
                onClick={() => setShowForgotPassword(true)}
                className="text-[#0D3B2E] hover:underline"
              >
                Forgot Password?
              </button>
            </div>

            <Button type="submit" className="w-full" size="lg">
              Login
            </Button>
          </form>
        ) : (
          <form onSubmit={handleForgotPassword} className="space-y-4">
            <Input
              type="email"
              label="Email Address"
              placeholder="Enter your email"
              required
            />

            <div className="flex gap-3">
              <Button
                type="button"
                variant="secondary"
                className="flex-1"
                onClick={() => setShowForgotPassword(false)}
              >
                Back to Login
              </Button>
              <Button type="submit" className="flex-1">
                Reset Password
              </Button>
            </div>
          </form>
        )}

        {/* Footer */}
        <p className="text-center text-xs text-gray-500 mt-8">
          © 2024 Caraga State University. All rights reserved.
        </p>
      </div>
    </div>
  );
}
