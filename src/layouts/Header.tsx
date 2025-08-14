import React from 'react';
import { Scale, Menu, X, User, MessageSquare, Calendar } from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';

interface HeaderProps {
  currentUser: any;
  userType: 'client' | 'lawyer' | null;
  onLogout: () => void;
}

export default function Header({ currentUser, userType, onLogout }: HeaderProps) {

  const [isMobileMenuOpen, setIsMobileMenuOpen] = React.useState(false);
  const navigate = useNavigate();

  const onAuthClick = () => {
    navigate('/signup');
  };

  return (
    <header className="bg-white shadow-lg sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center py-4">
          {/* Logo */}
          <Link to="/" className="flex items-center space-x-2">
            <Scale className="h-8 w-8 text-blue-600" />
            <span className="text-2xl font-bold text-gray-800">LawConnect</span>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center space-x-8">
            <a href="/findlawyers" className="text-gray-700 hover:text-blue-600 transition-colors">Find Lawyers</a>
            <a href="/" className="text-gray-700 hover:text-blue-600 transition-colors">How it Works</a>
            <a href="login" className="text-gray-700 hover:text-blue-600 transition-colors">For Lawyers</a>

            {currentUser ? (
              <div className="flex items-center space-x-4">
                {userType === 'client' && (
                  <>
                    <button className="flex items-center space-x-1 text-gray-700 hover:text-blue-600 transition-colors">
                      <Calendar className="h-4 w-4" />
                      <span>My Bookings</span>
                    </button>
                    <button className="flex items-center space-x-1 text-gray-700 hover:text-blue-600 transition-colors">
                      <MessageSquare className="h-4 w-4" />
                      <span>Messages</span>
                    </button>
                  </>
                )}
                {userType === 'lawyer' && (
                  <>
                    <button className="flex items-center space-x-1 text-gray-700 hover:text-blue-600 transition-colors">
                      <User className="h-4 w-4" />
                      <span>Profile</span>
                    </button>
                    <button className="flex items-center space-x-1 text-gray-700 hover:text-blue-600 transition-colors">
                      <Calendar className="h-4 w-4" />
                      <span>Schedule</span>
                    </button>
                  </>
                )}
                <span className="text-gray-600">Welcome, {currentUser.name}</span>
                <button
                  onClick={onLogout}
                  className="bg-red-500 text-white px-4 py-2 rounded-lg hover:bg-red-600 transition-colors"
                >
                  Logout
                </button>
              </div>
            ) : (
              <button
                onClick={onAuthClick}
                className="bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-800 transition-colors"
              >
                Sign In / Register
              </button>
            )}
          </nav>

          {/* Mobile menu button */}
          <button
            className="md:hidden"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          >
            {isMobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>

        {/* Mobile Navigation */}
        {isMobileMenuOpen && (
          <div className="md:hidden py-4 border-t">
            <div className="flex flex-col space-y-4">
              <a href="#" className="text-gray-700 hover:text-blue-600 transition-colors">Find Lawyers</a>
              <a href="#" className="text-gray-700 hover:text-blue-600 transition-colors">How it Works</a>
              <a href="#" className="text-gray-700 hover:text-blue-600 transition-colors">For Lawyers</a>
              {!currentUser && (
                <button
                  onClick={onAuthClick}
                  className="bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700 transition-colors w-full"
                >
                  Sign In / Register
                </button>
              )}
            </div>
          </div>
        )}
      </div>
    </header>
  );
}