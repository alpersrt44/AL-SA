import React, { useState } from 'react';
import { categories, listings } from '../mock/mockData';
import CategoryCard from '../components/CategoryCard';
import ListingCard from '../components/ListingCard';

const HomePage = () => {
  const [allListings, setAllListings] = useState(listings);

  const handleToggleFavorite = (id) => {
    setAllListings((prev) =>
      prev.map((listing) =>
        listing.id === id ? { ...listing, isFavorite: !listing.isFavorite } : listing
      )
    );
  };

  const recentListings = allListings.slice(0, 6);

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <section className="bg-gradient-to-b from-[#002C5F] to-[#004080] text-white py-12">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-4xl font-bold mb-4">Türkiye'nin 1 Numaralı İlan Sitesi</h2>
          <p className="text-xl mb-8">Emlak, Vasıta, İkinci El, İş İlanları ve daha fazlası...</p>
        </div>
      </section>

      {/* Categories Section */}
      <section className="container mx-auto px-4 py-12">
        <h3 className="text-2xl font-bold text-gray-900 mb-6">Kategoriler</h3>
        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-4 gap-4">
          {categories.map((category) => (
            <CategoryCard key={category.id} category={category} />
          ))}
        </div>
      </section>

      {/* Recent Listings Section */}
      <section className="container mx-auto px-4 py-12">
        <div className="flex items-center justify-between mb-6">
          <h3 className="text-2xl font-bold text-gray-900">Son İlanlar</h3>
          <a href="/search" className="text-[#002C5F] hover:underline font-semibold">
            Tümünü Gör
          </a>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {recentListings.map((listing) => (
            <ListingCard
              key={listing.id}
              listing={listing}
              onToggleFavorite={handleToggleFavorite}
            />
          ))}
        </div>
      </section>

      {/* Features Section */}
      <section className="bg-white py-12">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
            <div className="p-6">
              <div className="w-16 h-16 bg-[#FFD000] rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-3xl">🔒</span>
              </div>
              <h4 className="font-bold text-lg mb-2">Güvenli Alışveriş</h4>
              <p className="text-gray-600">Güvenli e-ticaret sistemi ile alışveriş yapabilirsiniz.</p>
            </div>
            <div className="p-6">
              <div className="w-16 h-16 bg-[#FFD000] rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-3xl">✅</span>
              </div>
              <h4 className="font-bold text-lg mb-2">Doğrulanmış İlanlar</h4>
              <p className="text-gray-600">Doğrulanmış kullanıcılar ve güvenilir ilanlar.</p>
            </div>
            <div className="p-6">
              <div className="w-16 h-16 bg-[#FFD000] rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-3xl">📱</span>
              </div>
              <h4 className="font-bold text-lg mb-2">Mobil Uygulama</h4>
              <p className="text-gray-600">Her yerden ilan verebilir ve arama yapabilirsiniz.</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default HomePage;
