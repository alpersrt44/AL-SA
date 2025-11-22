import React, { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { listings } from '../mock/mockData';
import { MapPin, Eye, Heart, Phone, Mail, User, ChevronLeft, ChevronRight, BadgeCheck } from 'lucide-react';
import { Button } from '../components/ui/button';
import { Card, CardContent } from '../components/ui/card';
import { Badge } from '../components/ui/badge';
import { Textarea } from '../components/ui/textarea';
import { toast } from '../hooks/use-toast';

const ListingDetailPage = () => {
  const { id } = useParams();
  const listing = listings.find((l) => l.id === parseInt(id));
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const [isFavorite, setIsFavorite] = useState(false);
  const [message, setMessage] = useState('');

  if (!listing) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">İlan Bulunamadı</h2>
          <Link to="/">
            <Button className="bg-[#002C5F] hover:bg-[#003d7a]">Ana Sayfaya Dön</Button>
          </Link>
        </div>
      </div>
    );
  }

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
    return date.toLocaleDateString('tr-TR', { day: 'numeric', month: 'long', year: 'numeric' });
  };

  const nextImage = () => {
    setCurrentImageIndex((prev) => (prev + 1) % listing.images.length);
  };

  const prevImage = () => {
    setCurrentImageIndex((prev) => (prev - 1 + listing.images.length) % listing.images.length);
  };

  const handleSendMessage = () => {
    if (!message.trim()) {
      toast({ title: 'Hata', description: 'Lütfen bir mesaj yazın.', variant: 'destructive' });
      return;
    }
    toast({ title: 'Başarılı', description: 'Mesajınız gönderildi!' });
    setMessage('');
  };

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Main Content */}
          <div className="lg:col-span-2">
            {/* Image Gallery */}
            <Card className="mb-6 overflow-hidden">
              <div className="relative">
                <img
                  src={listing.images[currentImageIndex]}
                  alt={listing.title}
                  className="w-full h-96 object-cover"
                />
                {listing.images.length > 1 && (
                  <>
                    <button
                      onClick={prevImage}
                      className="absolute left-4 top-1/2 transform -translate-y-1/2 bg-white/80 p-2 rounded-full hover:bg-white transition-colors"
                    >
                      <ChevronLeft className="w-6 h-6" />
                    </button>
                    <button
                      onClick={nextImage}
                      className="absolute right-4 top-1/2 transform -translate-y-1/2 bg-white/80 p-2 rounded-full hover:bg-white transition-colors"
                    >
                      <ChevronRight className="w-6 h-6" />
                    </button>
                    <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2 bg-black/50 text-white px-3 py-1 rounded-full text-sm">
                      {currentImageIndex + 1} / {listing.images.length}
                    </div>
                  </>
                )}
              </div>
            </Card>

            {/* Title and Price */}
            <Card className="mb-6">
              <CardContent className="p-6">
                <div className="flex items-start justify-between mb-4">
                  <div>
                    <h1 className="text-3xl font-bold text-gray-900 mb-2">{listing.title}</h1>
                    <div className="flex items-center gap-4 text-gray-600">
                      <div className="flex items-center">
                        <MapPin className="w-4 h-4 mr-1" />
                        <span>{listing.location}</span>
                      </div>
                      <div className="flex items-center">
                        <Eye className="w-4 h-4 mr-1" />
                        <span>{listing.views} görüntülenme</span>
                      </div>
                    </div>
                  </div>
                  <button
                    onClick={() => setIsFavorite(!isFavorite)}
                    className="p-3 rounded-full hover:bg-gray-100 transition-colors"
                  >
                    <Heart
                      className={`w-6 h-6 ${isFavorite ? 'fill-red-500 text-red-500' : 'text-gray-600'}`}
                    />
                  </button>
                </div>
                <div className="flex items-center gap-4">
                  <p className="text-4xl font-bold text-[#002C5F]">{formatPrice(listing.price)}</p>
                  {listing.isUrgent && <Badge className="bg-red-500 text-white">ACİL</Badge>}
                </div>
              </CardContent>
            </Card>

            {/* Features */}
            <Card className="mb-6">
              <CardContent className="p-6">
                <h3 className="font-bold text-lg mb-4">Özellikler</h3>
                <div className="grid grid-cols-2 gap-4">
                  {Object.entries(listing.features).map(([key, value]) => (
                    <div key={key} className="flex justify-between border-b pb-2">
                      <span className="text-gray-600">{key}:</span>
                      <span className="font-semibold">{value}</span>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Description */}
            <Card>
              <CardContent className="p-6">
                <h3 className="font-bold text-lg mb-4">Açıklama</h3>
                <p className="text-gray-700 leading-relaxed">{listing.description}</p>
                <div className="mt-4 text-sm text-gray-500">
                  İlan Tarihi: {formatDate(listing.date)}
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Sidebar - Seller Info */}
          <div className="lg:col-span-1">
            <Card className="sticky top-24">
              <CardContent className="p-6">
                <div className="flex items-center mb-4">
                  <div className="w-12 h-12 bg-gray-200 rounded-full flex items-center justify-center mr-3">
                    <User className="w-6 h-6 text-gray-600" />
                  </div>
                  <div>
                    <h3 className="font-bold text-lg flex items-center">
                      {listing.seller.name}
                      {listing.seller.isVerified && (
                        <BadgeCheck className="w-5 h-5 ml-1 text-[#002C5F]" />
                      )}
                    </h3>
                    {listing.seller.isVerified && (
                      <span className="text-sm text-green-600">Doğrulanmış Kullanıcı</span>
                    )}
                  </div>
                </div>

                <div className="space-y-3 mb-6">
                  <Button className="w-full bg-[#002C5F] hover:bg-[#003d7a]" size="lg">
                    <Phone className="w-5 h-5 mr-2" />
                    {listing.seller.phone}
                  </Button>
                  <Button variant="outline" className="w-full" size="lg">
                    <Mail className="w-5 h-5 mr-2" />
                    E-posta Gönder
                  </Button>
                </div>

                <div className="border-t pt-4">
                  <h4 className="font-semibold mb-2">Satıcıya Mesaj Gönder</h4>
                  <Textarea
                    placeholder="Mesajınızı yazın..."
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    className="mb-2"
                    rows={4}
                  />
                  <Button
                    onClick={handleSendMessage}
                    className="w-full bg-[#FFD000] text-[#002C5F] hover:bg-[#ffdb33]"
                  >
                    Mesaj Gönder
                  </Button>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ListingDetailPage;
