import { useState } from 'react';
import { Link } from 'react-router';
import { UserPlus, Home, Eye, EyeOff, Building2, Phone, Mail, User } from 'lucide-react';

function getOAuthUrl() {
  const kimiAuthUrl = import.meta.env.VITE_KIMI_AUTH_URL;
  const appID = import.meta.env.VITE_APP_ID;
  const redirectUri = `${window.location.origin}/api/oauth/callback`;
  const state = btoa(redirectUri);
  const url = new URL(`${kimiAuthUrl}/api/oauth/authorize`);
  url.searchParams.set("client_id", appID);
  url.searchParams.set("redirect_uri", redirectUri);
  url.searchParams.set("response_type", "code");
  url.searchParams.set("scope", "profile");
  url.searchParams.set("state", state);
  return url.toString();
}

export default function Register() {
  const [showPassword, setShowPassword] = useState(false);

  return (
    <div className="min-h-screen bg-[#f5f5f5] flex items-center justify-center pt-16 px-4 py-8">
      <div className="w-full max-w-md">
        <div className="text-center mb-8">
          <Link to="/" className="inline-flex items-center gap-2 mb-4">
            <svg width="32" height="32" viewBox="0 0 32 32" fill="none">
              <path d="M4 28V14L16 4L28 14V28H20V20H12V28H4Z" stroke="#00a4d6" strokeWidth="2.5" fill="none" />
              <path d="M11 13H15V17H11V13Z" fill="#00a4d6" />
            </svg>
            <span className="text-xl font-bold text-brand-blue">Affordable Housing Finders</span>
          </Link>
          <h1 className="text-2xl font-bold text-[#333333]">Join as a Realtor</h1>
          <p className="text-[#666666] mt-1">List your properties and connect with renters</p>
        </div>

        <div className="bg-white rounded-lg shadow-card p-8">
          <button
            onClick={() => { window.location.href = getOAuthUrl(); }}
            className="w-full flex items-center justify-center gap-2 bg-brand-blue text-white py-3 rounded font-semibold hover:bg-brand-blue-hover transition-colors"
          >
            <UserPlus className="w-5 h-5" />
            Sign up with Portal
          </button>

          <div className="relative my-6">
            <div className="absolute inset-0 flex items-center"><div className="w-full border-t border-gray-200" /></div>
            <div className="relative flex justify-center text-sm"><span className="px-2 bg-white text-gray-500">or register with email</span></div>
          </div>

          <form className="space-y-4" onSubmit={(e) => e.preventDefault()}>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-[#333333] mb-1">First Name</label>
                <div className="relative">
                  <User className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                  <input type="text" className="w-full h-12 pl-10 pr-4 border border-gray-200 rounded focus:outline-none focus:border-brand-blue focus:ring-1 focus:ring-brand-blue" placeholder="John" />
                </div>
              </div>
              <div>
                <label className="block text-sm font-medium text-[#333333] mb-1">Last Name</label>
                <input type="text" className="w-full h-12 px-4 border border-gray-200 rounded focus:outline-none focus:border-brand-blue focus:ring-1 focus:ring-brand-blue" placeholder="Doe" />
              </div>
            </div>
            <div>
              <label className="block text-sm font-medium text-[#333333] mb-1">Email</label>
              <div className="relative">
                <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                <input type="email" className="w-full h-12 pl-10 pr-4 border border-gray-200 rounded focus:outline-none focus:border-brand-blue focus:ring-1 focus:ring-brand-blue" placeholder="you@example.com" />
              </div>
            </div>
            <div>
              <label className="block text-sm font-medium text-[#333333] mb-1">Phone</label>
              <div className="relative">
                <Phone className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                <input type="tel" className="w-full h-12 pl-10 pr-4 border border-gray-200 rounded focus:outline-none focus:border-brand-blue focus:ring-1 focus:ring-brand-blue" placeholder="(555) 123-4567" />
              </div>
            </div>
            <div>
              <label className="block text-sm font-medium text-[#333333] mb-1">Company</label>
              <div className="relative">
                <Building2 className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                <input type="text" className="w-full h-12 pl-10 pr-4 border border-gray-200 rounded focus:outline-none focus:border-brand-blue focus:ring-1 focus:ring-brand-blue" placeholder="Your real estate company" />
              </div>
            </div>
            <div>
              <label className="block text-sm font-medium text-[#333333] mb-1">Password</label>
              <div className="relative">
                <input type={showPassword ? 'text' : 'password'} className="w-full h-12 px-4 pr-12 border border-gray-200 rounded focus:outline-none focus:border-brand-blue focus:ring-1 focus:ring-brand-blue" placeholder="Create a password" />
                <button type="button" onClick={() => setShowPassword(!showPassword)} className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600">
                  {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                </button>
              </div>
            </div>
            <button type="submit" className="w-full btn-primary">Create Account</button>
          </form>

          <div className="mt-6 text-center space-y-2">
            <p className="text-sm text-[#666666]">
              Already have an account?{' '}
              <Link to="/login" className="text-brand-blue font-semibold hover:underline">Sign in</Link>
            </p>
            <Link to="/" className="inline-flex items-center gap-1 text-sm text-[#666666] hover:text-brand-blue transition-colors">
              <Home className="w-4 h-4" /> Back to home
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
