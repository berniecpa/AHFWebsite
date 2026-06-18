import { useState } from 'react';
import { Link } from 'react-router';
import { PlusCircle, Home, DollarSign, MapPin, BedDouble, Bath, Maximize, FileText, Image, CheckCircle } from 'lucide-react';
import { trpc } from '@/providers/trpc';
import { useAuth } from '@/hooks/useAuth';

export default function ListProperty() {
  const { isAuthenticated } = useAuth();
  const [submitted, setSubmitted] = useState(false);
  const [form, setForm] = useState({
    title: '', description: '', address: '', city: '', state: '', zipCode: '',
    propertyType: 'apartment' as 'apartment' | 'house' | 'condo' | 'townhouse',
    bedrooms: 1, bathrooms: 1, squareFeet: '', monthlyRent: '',
  });

  const createMutation = trpc.property.create.useMutation({
    onSuccess: () => setSubmitted(true),
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.monthlyRent) return;
    createMutation.mutate({
      ...form,
      monthlyRent: parseFloat(form.monthlyRent),
      squareFeet: form.squareFeet ? parseInt(form.squareFeet) : undefined,
      images: [],
    });
  };

  const update = (field: string, value: string | number) => setForm((f) => ({ ...f, [field]: value }));

  if (!isAuthenticated) {
    return (
      <div className="min-h-screen bg-[#f5f5f5] flex items-center justify-center pt-16 px-4">
        <div className="bg-white rounded-lg shadow-card p-8 text-center max-w-md">
          <Home className="w-12 h-12 text-brand-blue mx-auto mb-4" />
          <h2 className="text-xl font-bold text-[#333333] mb-2">Sign in required</h2>
          <p className="text-[#666666] mb-6">You need to sign in as a realtor to list properties.</p>
          <div className="flex gap-3 justify-center">
            <Link to="/login" className="btn-primary">Sign In</Link>
            <Link to="/register" className="btn-green">Join as Realtor</Link>
          </div>
        </div>
      </div>
    );
  }

  if (submitted) {
    return (
      <div className="min-h-screen bg-[#f5f5f5] flex items-center justify-center pt-16 px-4">
        <div className="bg-white rounded-lg shadow-card p-8 text-center max-w-md">
          <CheckCircle className="w-16 h-16 text-cta-green mx-auto mb-4" />
          <h2 className="text-2xl font-bold text-[#333333] mb-2">Property Listed!</h2>
          <p className="text-[#666666] mb-6">Your property has been successfully listed and is now visible to renters.</p>
          <div className="flex gap-3 justify-center">
            <Link to="/properties" className="btn-primary">View Listings</Link>
            <button onClick={() => { setSubmitted(false); setForm({ ...form, title: '', description: '', address: '' }); }} className="btn-green">List Another</button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#f5f5f5] pt-16">
      <div className="bg-white border-b border-gray-200 py-8">
        <div className="section-container">
          <div className="flex items-center gap-3 mb-2">
            <PlusCircle className="w-8 h-8 text-brand-blue" />
            <h1 className="text-3xl font-bold text-[#333333]">List Your Property</h1>
          </div>
          <p className="text-[#666666]">Fill in the details below to list your property for renters.</p>
        </div>
      </div>

      <div className="section-container py-8">
        <form onSubmit={handleSubmit} className="max-w-3xl">
          <div className="bg-white rounded-lg shadow-card p-8 mb-6">
            <h2 className="text-lg font-semibold text-[#333333] mb-4 flex items-center gap-2"><FileText className="w-5 h-5 text-brand-blue" /> Basic Information</h2>
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-[#333333] mb-1">Property Title *</label>
                <input required type="text" value={form.title} onChange={(e) => update('title', e.target.value)} className="w-full h-12 px-4 border border-gray-200 rounded focus:outline-none focus:border-brand-blue" placeholder="e.g., Spacious 2BR Apartment Downtown" />
              </div>
              <div>
                <label className="block text-sm font-medium text-[#333333] mb-1">Description</label>
                <textarea value={form.description} onChange={(e) => update('description', e.target.value)} rows={4} className="w-full px-4 py-3 border border-gray-200 rounded focus:outline-none focus:border-brand-blue resize-none" placeholder="Describe your property..." />
              </div>
              <div>
                <label className="block text-sm font-medium text-[#333333] mb-1">Property Type *</label>
                <select value={form.propertyType} onChange={(e) => update('propertyType', e.target.value)} className="w-full h-12 px-4 border border-gray-200 rounded focus:outline-none focus:border-brand-blue bg-white">
                  <option value="apartment">Apartment</option>
                  <option value="house">House</option>
                  <option value="condo">Condo</option>
                  <option value="townhouse">Townhouse</option>
                </select>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-lg shadow-card p-8 mb-6">
            <h2 className="text-lg font-semibold text-[#333333] mb-4 flex items-center gap-2"><MapPin className="w-5 h-5 text-brand-blue" /> Location</h2>
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-[#333333] mb-1">Street Address *</label>
                <input required type="text" value={form.address} onChange={(e) => update('address', e.target.value)} className="w-full h-12 px-4 border border-gray-200 rounded focus:outline-none focus:border-brand-blue" placeholder="123 Main St" />
              </div>
              <div className="grid grid-cols-3 gap-4">
                <div>
                  <label className="block text-sm font-medium text-[#333333] mb-1">City *</label>
                  <input required type="text" value={form.city} onChange={(e) => update('city', e.target.value)} className="w-full h-12 px-4 border border-gray-200 rounded focus:outline-none focus:border-brand-blue" placeholder="Chicago" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-[#333333] mb-1">State *</label>
                  <input required type="text" value={form.state} onChange={(e) => update('state', e.target.value)} className="w-full h-12 px-4 border border-gray-200 rounded focus:outline-none focus:border-brand-blue" placeholder="IL" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-[#333333] mb-1">ZIP Code *</label>
                  <input required type="text" value={form.zipCode} onChange={(e) => update('zipCode', e.target.value)} className="w-full h-12 px-4 border border-gray-200 rounded focus:outline-none focus:border-brand-blue" placeholder="60601" />
                </div>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-lg shadow-card p-8 mb-6">
            <h2 className="text-lg font-semibold text-[#333333] mb-4 flex items-center gap-2"><DollarSign className="w-5 h-5 text-brand-blue" /> Details & Pricing</h2>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              <div>
                <label className="block text-sm font-medium text-[#333333] mb-1 flex items-center gap-1"><BedDouble className="w-4 h-4" /> Bedrooms</label>
                <input type="number" min={0} value={form.bedrooms} onChange={(e) => update('bedrooms', parseInt(e.target.value) || 0)} className="w-full h-12 px-4 border border-gray-200 rounded focus:outline-none focus:border-brand-blue" />
              </div>
              <div>
                <label className="block text-sm font-medium text-[#333333] mb-1 flex items-center gap-1"><Bath className="w-4 h-4" /> Bathrooms</label>
                <input type="number" min={0} step={0.5} value={form.bathrooms} onChange={(e) => update('bathrooms', parseFloat(e.target.value) || 0)} className="w-full h-12 px-4 border border-gray-200 rounded focus:outline-none focus:border-brand-blue" />
              </div>
              <div>
                <label className="block text-sm font-medium text-[#333333] mb-1 flex items-center gap-1"><Maximize className="w-4 h-4" /> Sq Ft</label>
                <input type="number" min={0} value={form.squareFeet} onChange={(e) => update('squareFeet', e.target.value)} className="w-full h-12 px-4 border border-gray-200 rounded focus:outline-none focus:border-brand-blue" placeholder="800" />
              </div>
              <div>
                <label className="block text-sm font-medium text-[#333333] mb-1 flex items-center gap-1"><DollarSign className="w-4 h-4" /> Monthly Rent *</label>
                <input required type="number" min={0} value={form.monthlyRent} onChange={(e) => update('monthlyRent', e.target.value)} className="w-full h-12 px-4 border border-gray-200 rounded focus:outline-none focus:border-brand-blue" placeholder="1200" />
              </div>
            </div>
          </div>

          <div className="bg-white rounded-lg shadow-card p-8 mb-6">
            <h2 className="text-lg font-semibold text-[#333333] mb-4 flex items-center gap-2"><Image className="w-5 h-5 text-brand-blue" /> Photos</h2>
            <div className="border-2 border-dashed border-gray-200 rounded-lg p-8 text-center hover:border-brand-blue transition-colors cursor-pointer">
              <Image className="w-10 h-10 text-gray-300 mx-auto mb-2" />
              <p className="text-sm text-[#666666]">Drag and drop photos here, or click to browse</p>
              <p className="text-xs text-gray-400 mt-1">JPG, PNG up to 10MB each</p>
            </div>
          </div>

          <div className="flex gap-4">
            <button type="submit" disabled={createMutation.isPending} className="btn-primary disabled:opacity-50">
              {createMutation.isPending ? 'Listing...' : 'List Property'}
            </button>
            <Link to="/" className="px-6 py-3 border border-gray-200 rounded text-[#666666] hover:bg-gray-50 transition-colors">Cancel</Link>
          </div>
        </form>
      </div>
    </div>
  );
}
