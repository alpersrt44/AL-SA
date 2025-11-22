import React, { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import { categories, subCategories, listings, cities } from '../mock/mockData';
import ListingCard from '../components/ListingCard';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../components/ui/select';
import { Input } from '../components/ui/input';
import { Button } from '../components/ui/button';
import { SlidersHorizontal } from 'lucide-react';

const CategoryPage = () => {
  const { slug } = useParams();
  const [allListings, setAllListings] = useState(listings);
  const [filteredListings, setFilteredListings] = useState([]);
  const [selectedCity, setSelectedCity] = useState('');
  const [minPrice, setMinPrice] = useState('');
  const [maxPrice, setMaxPrice] = useState('');
  const [sortBy, setSortBy] = useState('date');

  const category = categories.find((cat) => cat.slug === slug);
  const subs = subCategories[slug] || [];

  useEffect(() => {
    let filtered = allListings.filter((listing) => listing.category === slug);

    if (selectedCity) {
      filtered = filtered.filter((listing) => listing.location.includes(selectedCity));
    }

    if (minPrice) {
      filtered = filtered.filter((listing) => listing.price >= parseInt(minPrice));
    }

    if (maxPrice) {
      filtered = filtered.filter((listing) => listing.price <= parseInt(maxPrice));
    }

    if (sortBy === 'price-asc') {
      filtered.sort((a, b) => (a.price || 0) - (b.price || 0));
    } else if (sortBy === 'price-desc') {
      filtered.sort((a, b) => (b.price || 0) - (a.price || 0));
    } else if (sortBy === 'date') {
      filtered.sort((a, b) => new Date(b.date) - new Date(a.date));
    }

    setFilteredListings(filtered);
  }, [slug, allListings, selectedCity, minPrice, maxPrice, sortBy]);

  const handleToggleFavorite = (id) => {
    setAllListings((prev) =>
      prev.map((listing) =>
        listing.id === id ? { ...listing, isFavorite: !listing.isFavorite } : listing
      )
    );
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="container mx-auto px-4 py-8">
        {/* Header */}
        <div className="bg-white rounded-lg shadow-sm p-6 mb-6">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">{category?.name}</h1>
          <p className="text-gray-600">{filteredListings.length} ilan bulundu</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
          {/* Filters Sidebar */}
          <div className="lg:col-span-1">
            <div className="bg-white rounded-lg shadow-sm p-6 sticky top-24">
              <div className="flex items-center mb-4">
                <SlidersHorizontal className="w-5 h-5 mr-2 text-[#002C5F]" />
                <h3 className="font-bold text-lg">Filtrele</h3>
              </div>

              {/* City Filter */}
              <div className="mb-4">
                <label className="block text-sm font-medium text-gray-700 mb-2">Şehir</label>
                <Select value={selectedCity} onValueChange={setSelectedCity}>
                  <SelectTrigger>
                    <SelectValue placeholder="Tüm Şehirler" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">Tüm Şehirler</SelectItem>
                    {cities.slice(0, 10).map((city) => (
                      <SelectItem key={city} value={city}>
                        {city}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              {/* Price Range */}
              <div className="mb-4">
                <label className="block text-sm font-medium text-gray-700 mb-2">Fiyat Aralığı</label>
                <div className="flex gap-2">
                  <Input
                    type="number"
                    placeholder="Min"
                    value={minPrice}
                    onChange={(e) => setMinPrice(e.target.value)}
                  />
                  <Input
                    type="number"
                    placeholder="Max"
                    value={maxPrice}
                    onChange={(e) => setMaxPrice(e.target.value)}
                  />
                </div>
              </div>

              {/* Sort */}
              <div className="mb-4">
                <label className="block text-sm font-medium text-gray-700 mb-2">Sıralama</label>
                <Select value={sortBy} onValueChange={setSortBy}>
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="date">En Yeni</SelectItem>
                    <SelectItem value="price-asc">En Düşük Fiyat</SelectItem>
                    <SelectItem value="price-desc">En Yüksek Fiyat</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <Button
                className="w-full bg-[#002C5F] hover:bg-[#003d7a]"
                onClick={() => {
                  setSelectedCity('');
                  setMinPrice('');
                  setMaxPrice('');
                  setSortBy('date');
                }}
              >
                Filtreleri Temizle
              </Button>
            </div>
          </div>

          {/* Listings Grid */}
          <div className="lg:col-span-3">
            {filteredListings.length > 0 ? (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {filteredListings.map((listing) => (
                  <ListingCard
                    key={listing.id}
                    listing={listing}
                    onToggleFavorite={handleToggleFavorite}
                  />
                ))}  
              </div>
            ) : (
              <div className="bg-white rounded-lg shadow-sm p-12 text-center">
                <p className="text-gray-600 text-lg">Bu kategoride ilan bulunamadı.</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default CategoryPage;
