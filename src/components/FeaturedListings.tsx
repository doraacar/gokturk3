import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { storageService } from '../lib/storage';
import ListingCard from './ListingCard';

interface Listing {
  id: string;
  title: string;
  category: string;
  price: string;
  m2: string;
  description: string;
  image_url: string;
  location: string;
  graphic_type: string;
}

export default function FeaturedListings() {
  const [featuredListings, setFeaturedListings] = useState<Listing[]>([]);

  useEffect(() => {
    loadListings();
  }, []);

  const loadListings = async () => {
    try {
      const data = await storageService.listings.getAll();
      setFeaturedListings(data.slice(0, 3));
    } catch (error) {
      console.error('Error loading featured listings:', error);
    }
  };

  return (
    <section
      id="ilanlar"
      className="py-20 bg-white"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl sm:text-5xl md:text-6xl font-bold text-[#B22222] mb-4">
            Öne Çıkan İlanlar
          </h2>
          <p className="text-[#1A1A1A]/70 text-lg sm:text-xl max-w-3xl mx-auto">
            Seçkin portföyümüzden özenle seçilmiş gayrimenkul yatırım fırsatları
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {featuredListings.map((listing) => (
            <ListingCard key={listing.id} listing={listing} />
          ))}
        </div>

        <div className="flex justify-center mt-16">
          <Link
            to="/ilanlar"
            className="px-12 py-4 bg-[#B22222] text-white font-bold text-lg rounded-lg hover:bg-[#9B1C1C] transition-all duration-200 shadow-sm"
          >
            Tüm İlanları Görüntüle
          </Link>
        </div>
      </div>
    </section>
  );
}
