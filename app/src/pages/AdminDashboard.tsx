import { useEffect } from 'react';
import { useNavigate } from 'react-router';
import { Users, Building2, Shield, Home, BedDouble, MapPin } from 'lucide-react';
import { trpc } from '@/providers/trpc';
import { useAuth } from '@/hooks/useAuth';

export default function AdminDashboard() {
  const navigate = useNavigate();
  const { isAdmin, isLoading: authLoading } = useAuth();

  useEffect(() => {
    if (!authLoading && !isAdmin) {
      navigate('/');
    }
  }, [isAdmin, authLoading, navigate]);

  const { data: stats } = trpc.admin.stats.useQuery(undefined, { enabled: isAdmin });
  const { data: usersData } = trpc.admin.users.useQuery(undefined, { enabled: isAdmin });
  const { data: propertiesData } = trpc.admin.allProperties.useQuery(undefined, { enabled: isAdmin });

  if (authLoading) {
    return (
      <div className="min-h-screen bg-[#f5f5f5] flex items-center justify-center pt-16">
        <div className="animate-spin w-8 h-8 border-4 border-brand-blue border-t-transparent rounded-full" />
      </div>
    );
  }

  if (!isAdmin) return null;

  const statCards = [
    { label: 'Total Users', value: stats?.totalUsers || 0, icon: Users, color: 'bg-blue-50 text-blue-600' },
    { label: 'Realtors', value: stats?.totalRealtors || 0, icon: Shield, color: 'bg-green-50 text-green-600' },
    { label: 'Total Properties', value: stats?.totalProperties || 0, icon: Building2, color: 'bg-purple-50 text-purple-600' },
    { label: 'Available', value: stats?.availableProperties || 0, icon: Home, color: 'bg-orange-50 text-orange-600' },
  ];

  return (
    <div className="min-h-screen bg-[#f5f5f5] pt-16">
      <div className="bg-white border-b border-gray-200 py-6">
        <div className="section-container">
          <div className="flex items-center gap-3">
            <Shield className="w-8 h-8 text-brand-blue" />
            <div>
              <h1 className="text-2xl font-bold text-[#333333]">Admin Dashboard</h1>
              <p className="text-sm text-[#666666]">Manage users, properties, and platform analytics</p>
            </div>
          </div>
        </div>
      </div>

      <div className="section-container py-8">
        {/* Stats */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
          {statCards.map((stat) => (
            <div key={stat.label} className="bg-white rounded-lg shadow-card p-6">
              <div className="flex items-center justify-between mb-3">
                <span className="text-sm font-medium text-[#666666]">{stat.label}</span>
                <div className={`w-10 h-10 rounded-lg flex items-center justify-center ${stat.color}`}>
                  <stat.icon className="w-5 h-5" />
                </div>
              </div>
              <p className="text-2xl font-bold text-[#333333]">{stat.value}</p>
            </div>
          ))}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Recent Users */}
          <div className="bg-white rounded-lg shadow-card overflow-hidden">
            <div className="px-6 py-4 border-b border-gray-100 flex items-center justify-between">
              <h2 className="text-lg font-semibold text-[#333333] flex items-center gap-2"><Users className="w-5 h-5 text-brand-blue" /> Recent Users</h2>
              <span className="text-sm text-[#666666]">{usersData?.total || 0} total</span>
            </div>
            <div className="divide-y divide-gray-50 max-h-[500px] overflow-y-auto">
              {usersData?.items?.map((user) => (
                <div key={user.id} className="px-6 py-4 flex items-center justify-between hover:bg-gray-50 transition-colors">
                  <div className="flex items-center gap-3">
                    <div className="w-9 h-9 rounded-full bg-brand-blue/10 flex items-center justify-center text-brand-blue font-semibold text-sm">
                      {user.name?.charAt(0)?.toUpperCase() || 'U'}
                    </div>
                    <div>
                      <p className="text-sm font-medium text-[#333333]">{user.name || 'Unnamed'}</p>
                      <p className="text-xs text-[#666666]">{user.email || 'No email'}</p>
                    </div>
                  </div>
                  <span className={`text-xs font-medium px-2.5 py-1 rounded-full capitalize ${
                    user.role === 'admin' ? 'bg-red-100 text-red-700' : user.role === 'realtor' ? 'bg-green-100 text-green-700' : 'bg-gray-100 text-gray-700'
                  }`}>{user.role}</span>
                </div>
              ))}
              {(!usersData?.items || usersData.items.length === 0) && (
                <div className="px-6 py-8 text-center text-sm text-[#666666]">No users yet</div>
              )}
            </div>
          </div>

          {/* Recent Properties */}
          <div className="bg-white rounded-lg shadow-card overflow-hidden">
            <div className="px-6 py-4 border-b border-gray-100 flex items-center justify-between">
              <h2 className="text-lg font-semibold text-[#333333] flex items-center gap-2"><Building2 className="w-5 h-5 text-brand-blue" /> Recent Properties</h2>
              <span className="text-sm text-[#666666]">{propertiesData?.total || 0} total</span>
            </div>
            <div className="divide-y divide-gray-50 max-h-[500px] overflow-y-auto">
              {propertiesData?.items?.map((property) => (
                <div key={property.id} className="px-6 py-4 hover:bg-gray-50 transition-colors">
                  <div className="flex items-start justify-between mb-1">
                    <p className="text-sm font-medium text-[#333333] line-clamp-1">{property.title}</p>
                    <span className="text-sm font-bold text-brand-blue whitespace-nowrap ml-2">${Number(property.monthlyRent).toLocaleString()}</span>
                  </div>
                  <p className="text-xs text-[#666666] flex items-center gap-1 mb-1">
                    <MapPin className="w-3 h-3" /> {property.city}, {property.state}
                  </p>
                  <div className="flex items-center gap-3 text-xs text-[#666666]">
                    <span className="flex items-center gap-0.5"><BedDouble className="w-3 h-3" /> {property.bedrooms || 0}bd</span>
                    <span className="capitalize px-1.5 py-0.5 rounded bg-green-100 text-green-700">{property.status}</span>
                    <span className="capitalize">{property.propertyType}</span>
                  </div>
                </div>
              ))}
              {(!propertiesData?.items || propertiesData.items.length === 0) && (
                <div className="px-6 py-8 text-center text-sm text-[#666666]">No properties yet</div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
