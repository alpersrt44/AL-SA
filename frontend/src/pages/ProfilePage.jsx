import React, { useState } from 'react';
import { listings } from '../mock/mockData';
import ListingCard from '../components/ListingCard';
import { Card, CardContent } from '../components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../components/ui/tabs';
import { User, Package, Heart } from 'lucide-react';

const ProfilePage = ({ user }) => {
  const [allListings, setAllListings] = useState(listings);
  const userListings = allListings.slice(0, 3);
  const favoriteListings = allListings.filter((l) => l.isFavorite);

  const handleToggleFavorite = (id) => {
    setAllListings((prev) =>
      prev.map((listing) =>
        listing.id === id ? { ...listing, isFavorite: !listing.isFavorite } : listing
      )
    );
  };

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="container mx-auto px-4">
        {/* Profile Header */}
        <Card className="mb-8">
          <CardContent className="p-6">
            <div className="flex items-center">
              <div className="w-20 h-20 bg-[#002C5F] rounded-full flex items-center justify-center mr-6">
                <User className="w-10 h-10 text-white" />
              </div>
              <div>
                <h1 className="text-3xl font-bold text-gray-900">{user?.name || 'Kullanıcı'}</h1>
                <p className="text-gray-600">{user?.email || 'ornek@email.com'}</p>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Tabs */}
        <Tabs defaultValue="listings" className="w-full">
          <TabsList className="grid w-full max-w-md grid-cols-2 mb-8">
            <TabsTrigger value="listings" className="flex items-center">
              <Package className="w-4 h-4 mr-2" />
              İlanlarım ({userListings.length})
            </TabsTrigger>
            <TabsTrigger value="favorites" className="flex items-center">
              <Heart className="w-4 h-4 mr-2" />
              Favorilerim ({favoriteListings.length})
            </TabsTrigger>
          </TabsList>

          <TabsContent value="listings">
            {userListings.length > 0 ? (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {userListings.map((listing) => (
                  <ListingCard
                    key={listing.id}
                    listing={listing}
                    onToggleFavorite={handleToggleFavorite}
                  />
                ))}
              </div>
            ) : (
              <Card>
                <CardContent className="p-12 text-center">
                  <Package className="w-16 h-16 mx-auto mb-4 text-gray-400" />
                  <p className="text-gray-600 text-lg">Henüz ilanınız yok.</p>
                </CardContent>
              </Card>
            )}
          </TabsContent>

          <TabsContent value="favorites">
            {favoriteListings.length > 0 ? (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {favoriteListings.map((listing) => (
                  <ListingCard
                    key={listing.id}
                    listing={listing}
                    onToggleFavorite={handleToggleFavorite}
                  />
                ))}
              </div>
            ) : (
              <Card>
                <CardContent className="p-12 text-center">
                  <Heart className="w-16 h-16 mx-auto mb-4 text-gray-400" />
                  <p className="text-gray-600 text-lg">Henüz favori ilanınız yok.</p>
                </CardContent>
              </Card>
            )}
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
};

export default ProfilePage;
