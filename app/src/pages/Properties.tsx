import { useState } from 'react';
import { useSearchParams } from 'react-router';
import { Search, MapPin, BedDouble, Bath, Square, ArrowRight, Filter, Home } from 'lucide-react';
import { trpc } from '@/providers/trpc';

export default function Properties() {
  const [searchParams] = useSearchParams();
  const initialCity = searchParams.get('city') || '';
  const [cityFilter, setCityFilter] = useState(initialCity);
  const [typeFilter, setTypeFilter] = useState<string>('');
  const [bedFilter, setBedFilter] = useState<string>('');

  const { data, isLoading } = trpc.property.list.useQuery({
    city: cityFilter || undefined,
    propertyType: typeFilter as 'apartment' | 'house' | 'condo' | 'townhouse' || undefined,
    bedrooms: bedFilter ? parseInt(bedFilter) : undefined,
    limit: 50,
  });

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
  };

  const properties = data?.items || [];

  return (
    <div className="min-h-screen bg-[#f5f5f5] pt-16">
      <div className="bg-white border-b border-gray-200 py-8">
        <div className="section-container">
          <h1 className="text-3xl font-bold text-[#333333] mb-2">Find Affordable Rentals</h1>
          <p className="text-[#666666] mb-6">Browse available properties in your area</p>

          <form onSubmit={handleSearch} className="relative max-w-2xl">
            <input
              type="text"
              placeholder="Search by city, address, or ZIP code"
              value={cityFilter}
              onChange={(e) => setCityFilter(e.target.value)}
              className="w-full h-14 pl-5 pr-14 text-base bg-[#f5f5f5] rounded border border-gray-200 outline-none focus:border-brand-blue focus:ring-1 focus:ring-brand-blue"
            />
            <button type="submit" className="absolute right-0 top-0 h-14 px-4 text-gray-400 hover:text-brand-blue transition-colors">
              <Search className="w-5 h-5" />
            </button>
          </form>

          <div className="flex flex-wrap gap-3 mt-4">
            <div className="flex items-center gap-2">
              <Filter className="w-4 h-4 text-gray-400" />
              <select value={typeFilter} onChange={(e) => setTypeFilter(e.target.value)} className="h-10 px-3 bg-[#f5f5f5] border border-gray-200 rounded text-sm outline-none focus:border-brand-blue">
                <option value="">All Types</option>
                <option value="apartment">Apartment</option>
                <option value="house">House</option>
                <option value="condo">Condo</option>
                <option value="townhouse">Townhouse</option>
              </select>
            </div>
            <select value={bedFilter} onChange={(e) => setBedFilter(e.target.value)} className="h-10 px-3 bg-[#f5f5f5] border border-gray-200 rounded text-sm outline-none focus:border-brand-blue">
              <option value="">Any Beds</option>
              <option value="1">1+ Bed</option>
              <option value="2">2+ Beds</option>
              <option value="3">3+ Beds</option>
              <option value="4">4+ Beds</option>
            </select>
          </div>
        </div>
      </div>

      <div className="section-container py-8">
        {isLoading ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[...Array(6)].map((_, i) => (
              <div key={i} className="bg-white rounded-lg shadow-card p-6 animate-pulse">
                <div className="h-48 bg-gray-200 rounded mb-4" />
                <div className="h-6 bg-gray-200 rounded w-3/4 mb-2" />
                <div className="h-4 bg-gray-200 rounded w-1/2 mb-4" />
                <div className="h-4 bg-gray-200 rounded w-1/4" />
              </div>
            ))}
          </div>
        ) : properties.length === 0 ? (
          <div className="text-center py-16">
            <Building2Large />
            <h3 className="text-xl font-semibold text-[#333333] mt-4">No properties found</h3>
            <p className="text-[#666666] mt-2">Try adjusting your search criteria or check back later for new listings.</p>
          </div>
        ) : (
          <>
            <p className="text-sm text-[#666666] mb-4">{data?.total || 0} properties found</p>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {properties.map((property) => (
                <div key={property.id} className="bg-white rounded-lg shadow-card overflow-hidden hover:shadow-card-hover transition-shadow">
                  <div className="h-48 bg-gradient-to-br from-brand-blue/20 to-brand-blue/5 flex items-center justify-center">
                    {property.images && Array.isArray(property.images) && property.images.length > 0 ? (
                      <img src={property.images[0]} alt={property.title} className="w-full h-full object-cover" />
                    ) : (
                      <HomeIcon />
                    )}
                  </div>
                  <div className="p-6">
                    <div className="flex items-start justify-between mb-2">
                      <h3 className="text-lg font-semibold text-[#333333] line-clamp-1">{property.title}</h3>
                      <span className="text-lg font-bold text-brand-blue whitespace-nowrap ml-2">${Number(property.monthlyRent).toLocaleString()}/mo</span>
                    </div>
                    <p className="text-sm text-[#666666] flex items-center gap-1 mb-3">
                      <MapPin className="w-4 h-4 flex-shrink-0" />
                      <span className="line-clamp-1">{property.address}, {property.city}, {property.state} {property.zipCode}</span>
                    </p>
                    <div className="flex items-center gap-4 text-sm text-[#666666]">
                      {property.bedrooms !== null && property.bedrooms !== undefined && (
                        <span className="flex items-center gap-1"><BedDouble className="w-4 h-4" /> {property.bedrooms} {property.bedrooms === 1 ? 'Bed' : 'Beds'}</span>
                      )}
                      {property.bathrooms && Number(property.bathrooms) > 0 && (
                        <span className="flex items-center gap-1"><Bath className="w-4 h-4" /> {property.bathrooms} {Number(property.bathrooms) === 1 ? 'Bath' : 'Baths'}</span>
                      )}
                      {property.squareFeet && (
                        <span className="flex items-center gap-1"><Square className="w-4 h-4" /> {property.squareFeet.toLocaleString()} sqft</span>
                      )}
                    </div>
                    <div className="mt-4 pt-4 border-t border-gray-100 flex items-center justify-between">
                      <span className="text-xs font-medium px-2.5 py-1 rounded-full bg-green-100 text-green-700 capitalize">{property.status}</span>
                      <span className="text-sm text-brand-blue font-medium flex items-center gap-1 cursor-pointer hover:underline">
                        View Details <ArrowRight className="w-4 h-4" />
                      </span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </>
        )}
      </div>
    </div>
  );
}

function Building2Large() {
  return <svg width="64" height="64" viewBox="0 0 24 24" fill="none" stroke="#cccccc" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M6 22V4a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v18Z"/><path d="M6 12H4a2 2 0 0 0-2 2v6h20v-6a2 2 0 0 0-2-2h-2"/><path d="M6 12h12"/><path d="M10 6h4"/><path d="M10 10h4"/><path d="M10 14h4"/><path d="M10 18h4"/></svg>;
}

function HomeIcon() {
  return <Home className="w-12 h-12 text-brand-blue/30" />;
}
