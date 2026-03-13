import { useState } from 'react';
import { Link } from 'react-router-dom';
import { MapPin, Maximize2, Eye } from 'lucide-react';
import { PlotMapGraphic, VillaArchitectureGraphic, TopographicMapGraphic } from './ListingGraphics';

interface ListingCardProps {
  listing: {
    id: string;
    title: string;
    category: string;
    price: string;
    m2: string;
    description: string;
    image_url: string;
    location: string;
    graphic_type: string;
  };
}

export default function ListingCard({ listing }: ListingCardProps) {
  const [imageError, setImageError] = useState(false);
  const hasValidImage = listing.image_url && listing.image_url.trim() !== '' && !imageError;

  const getGraphicComponent = (type: string) => {
    switch (type) {
      case 'plot':
        return <PlotMapGraphic />;
      case 'villa':
        return <VillaArchitectureGraphic />;
      case 'topographic':
        return <TopographicMapGraphic />;
      default:
        return <PlotMapGraphic />;
    }
  };

  return (
    <div className="group bg-white rounded-lg overflow-hidden border border-gray-200 hover:border-[#B22222] hover:shadow-lg transition-all duration-200">
      <div className="relative h-64 bg-[#FAFAFA]">
        {hasValidImage ? (
          <img
            src={listing.image_url}
            alt={listing.title}
            className="w-full h-full object-cover"
            onError={() => setImageError(true)}
            loading="lazy"
          />
        ) : (
          <div className="w-full h-full">
            {getGraphicComponent(listing.graphic_type)}
          </div>
        )}
        <div className="absolute top-4 right-4 bg-[#B22222] text-white px-4 py-2 rounded-md font-semibold text-sm">
          {listing.category}
        </div>
      </div>

      <div className="p-6">
        <h3 className="text-xl font-bold text-[#1A1A1A] mb-3">
          {listing.title}
        </h3>

        <p className="text-[#1A1A1A]/60 text-sm mb-4 line-clamp-2">
          {listing.description}
        </p>

        <div className="flex items-center text-[#1A1A1A]/60 mb-4">
          <MapPin size={18} className="mr-2 text-[#B22222]" />
          <span className="text-sm">{listing.location}</span>
        </div>

        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center text-[#1A1A1A]/60">
            <Maximize2 size={18} className="mr-2 text-[#B22222]" />
            <span className="text-sm">{listing.m2}</span>
          </div>
        </div>

        <div className="border-t border-gray-200 pt-4 flex items-center justify-between">
          <span className="text-2xl font-bold text-[#B22222]">
            {listing.price}
          </span>
          <Link
            to={`/ilanlar/${listing.id}`}
            className="flex items-center gap-2 bg-[#B22222] hover:bg-[#9B1C1C] text-white px-4 py-2 rounded-lg transition-all duration-200"
          >
            <Eye size={18} />
            <span className="font-semibold">Detay</span>
          </Link>
        </div>
      </div>
    </div>
  );
}
