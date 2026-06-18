import { useEffect, useState } from 'react';
import { Search } from 'lucide-react';
import { useNavigate } from 'react-router';

function HouseMask({ children }: { children: React.ReactNode }) {
  return (
    <div className="relative w-full h-full">
      <svg className="absolute inset-0 w-full h-full" viewBox="0 0 480 400" preserveAspectRatio="xMidYMid slice">
        <defs>
          <mask id="house-mask">
            <rect width="480" height="400" fill="white" />
            <path d="M80 400V200L200 100L320 200V400H260V280H140V400H80Z" fill="black" />
            <path d="M155 220H185V250H155V220Z" fill="black" />
          </mask>
        </defs>
        <rect width="480" height="400" fill="white" mask="url(#house-mask)" />
      </svg>
      <div className="absolute inset-0 z-10">{children}</div>
    </div>
  );
}

export default function HeroSection() {
  const [isLoaded, setIsLoaded] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const navigate = useNavigate();

  useEffect(() => {
    const timer = setTimeout(() => setIsLoaded(true), 200);
    return () => clearTimeout(timer);
  }, []);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      navigate(`/properties?city=${encodeURIComponent(searchQuery.trim())}`);
    }
  };

  return (
    <section className="relative w-full h-[400px] md:h-[420px] overflow-hidden pt-16">
      <div className="absolute inset-0">
        <img src="/assets/asset_1.jpg" alt="Happy family in their home" className="w-full h-full object-cover object-center" />
      </div>
      <div className="absolute left-0 top-0 w-[45%] h-full hidden md:block">
        <HouseMask>
          <div className="w-full h-full">
            <img src="/assets/asset_1.jpg" alt="" className="w-full h-full object-cover object-center" aria-hidden="true" />
          </div>
        </HouseMask>
      </div>
      <div className="absolute right-0 top-0 w-full md:w-[60%] h-full bg-gradient-to-l from-black/50 via-black/40 to-transparent" />
      <div className="relative z-10 h-full flex items-center justify-center md:justify-end">
        <div className={`section-container w-full flex flex-col items-center md:items-end justify-center h-full transition-all duration-700 ${isLoaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
          <div className="w-full md:w-[55%] md:ml-auto text-center md:text-left">
            <h1 className="text-3xl md:text-4xl font-bold text-white mb-6 drop-shadow-[0_2px_4px_rgba(0,0,0,0.3)]">
              Find your next home
            </h1>
            <form onSubmit={handleSearch} className="relative w-full max-w-[600px] mx-auto md:mx-0">
              <input
                type="text"
                placeholder="Search for address, city, county, or ZIP code"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full h-14 pl-5 pr-14 text-base bg-white rounded outline-none placeholder:text-gray-400"
              />
              <button type="submit" className="absolute right-0 top-0 h-14 px-4 text-gray-400 hover:text-brand-blue transition-colors">
                <Search className="w-5 h-5" />
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
