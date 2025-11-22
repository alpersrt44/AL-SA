import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Search, Heart, User, Plus } from 'lucide-react';
import { Button } from './ui/button';
import { Input } from './ui/input';

const Header = ({ isAuthenticated, onLogout }) => {
  const [searchQuery, setSearchQuery] = useState('');
  const navigate = useNavigate();

  const handleSearch = (e) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      navigate(`/search?q=${encodeURIComponent(searchQuery)}`);
    }
  };

  return (
    <header className="bg-white border-b border-gray-200 sticky top-0 z-50 shadow-sm">
      <div className="container mx-auto px-4">
        {/* Top Bar */}
        <div className="flex items-center justify-between py-3">
          {/* Logo */}
          <Link to="/" className="flex items-center">
            <div className="bg-[#FFD000] px-4 py-2 rounded">
              <h1 className="text-2xl font-bold text-[#002C5F]">sahibinden.com</h1>
            </div>
          </Link>

          {/* Search Bar */}
          <form onSubmit={handleSearch} className="flex-1 max-w-2xl mx-8">
            <div className="relative">
              <Input
                type="text"
                placeholder="Kelime, ilan no veya mağaza adı ile ara"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-4 pr-12 py-2 border-2 border-gray-300 rounded-lg focus:border-[#002C5F] focus:ring-0"
              />
              <button
                type="submit"
                className="absolute right-2 top-1/2 transform -translate-y-1/2 bg-[#002C5F] text-white p-2 rounded hover:bg-[#003d7a] transition-colors"
              >
                <Search className="w-5 h-5" />
              </button>
            </div>
          </form>

          {/* Right Actions */}
          <div className="flex items-center gap-3">
            {isAuthenticated ? (
              <>
                <Link to="/favorites">
                  <Button variant="ghost" size="icon" className="text-gray-700 hover:text-[#002C5F]">
                    <Heart className="w-5 h-5" />
                  </Button>
                </Link>
                <Link to="/profile">
                  <Button variant="ghost" size="icon" className="text-gray-700 hover:text-[#002C5F]">
                    <User className="w-5 h-5" />
                  </Button>
                </Link>
                <Button onClick={onLogout} variant="outline" className="text-sm">
                  Çıkış
                </Button>
              </>
            ) : (
              <>
                <Link to="/login">
                  <Button variant="ghost" className="text-[#002C5F] hover:bg-gray-100">
                    <User className="w-5 h-5 mr-2" />
                    Giriş Yap
                  </Button>
                </Link>
              </>
            )}
            <Link to="/add-listing">
              <Button className="bg-[#FFD000] text-[#002C5F] hover:bg-[#ffdb33] font-semibold">
                <Plus className="w-5 h-5 mr-2" />
                Ücretsiz İlan Ver
              </Button>
            </Link>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;
