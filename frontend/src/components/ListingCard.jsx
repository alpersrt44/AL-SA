import React from 'react';
import { Link } from 'react-router-dom';
import { MapPin, Eye, Heart } from 'lucide-react';
import { Card, CardContent } from './ui/card';
import { Badge } from './ui/badge';

const ListingCard = ({ listing, onToggleFavorite }) => {
  const formatPrice = (price) => {
    if (!price) return 'Fiyat Belirtilmemiş';
    return new Intl.NumberFormat('tr-TR', {
      style: 'currency',
      currency: 'TRY',
      minimumFractionDigits: 0,
    }).format(price);
  };

  const formatDate = (dateString) => {
    const date = new Date(dateString);
    const now = new Date();
    const diffTime = Math.abs(now - date);
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));

    if (diffDays === 0) return 'Bugün';
    if (diffDays === 1) return 'Dün';
    if (diffDays < 7) return `${diffDays} gün önce`;
    return date.toLocaleDateString('tr-TR');
  };

  return (
    <Card className="hover:shadow-lg transition-all duration-300 overflow-hidden group">
      <Link to={`/listing/${listing.id}`}>
        <div className="relative">
          <img
            src={listing.images[0]}
            alt={listing.title}
            className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-300"
          />
          {listing.isUrgent && (
            <Badge className="absolute top-2 left-2 bg-red-500 text-white">ACİL</Badge>
          )}
          <button
            onClick={(e) => {
              e.preventDefault();
              onToggleFavorite(listing.id);
            }}
            className="absolute top-2 right-2 bg-white p-2 rounded-full shadow-md hover:bg-gray-100 transition-colors"
          >
            <Heart
              className={`w-5 h-5 ${listing.isFavorite ? 'fill-red-500 text-red-500' : 'text-gray-600'}`}
            />
          </button>
        </div>
      </Link>
      <CardContent className="p-4">
        <Link to={`/listing/${listing.id}`}>
          <h3 className="font-semibold text-gray-900 mb-2 line-clamp-2 hover:text-[#002C5F] transition-colors">
            {listing.title}
          </h3>
          <p className="text-2xl font-bold text-[#002C5F] mb-2">{formatPrice(listing.price)}</p>
          <div className="flex items-center text-sm text-gray-600 mb-2">
            <MapPin className="w-4 h-4 mr-1" />
            <span>{listing.location}</span>
          </div>
          <div className="flex items-center justify-between text-sm text-gray-500">
            <span>{formatDate(listing.date)}</span>
            <div className="flex items-center">
              <Eye className="w-4 h-4 mr-1" />
              <span>{listing.views}</span>
            </div>
          </div>
        </Link>
      </CardContent>
    </Card>
  );
};

export default ListingCard;
