import { useState, useEffect, useRef } from 'react';
import { ChevronDown } from 'lucide-react';

const cityData = [
  { title: 'Top Cities for Affordable Apartments', links: ['Apartments for rent in Chicago', 'Apartments for rent in Los Angeles', 'Apartments for rent in Philadelphia', 'Apartments for rent in Houston', 'Apartments for rent in Phoenix', 'Apartments for rent in San Antonio'] },
  { title: 'Top Cities for Affordable Houses', links: ['Houses for rent in Philadelphia', 'Houses for rent in Detroit', 'Houses for rent in Saint Louis', 'Houses for rent in Cleveland', 'Houses for rent in Baltimore', 'Houses for rent in Memphis'] },
];

function CityCard({ card, index }: { card: typeof cityData[0]; index: number }) {
  const [expanded, setExpanded] = useState(false);
  const visible = expanded ? card.links : card.links.slice(0, 3);
  return (
    <div className={`scroll-reveal scroll-reveal-delay-${index + 1} bg-white border border-[#e0e0e0] rounded p-6`}>
      <h3 className="text-lg font-semibold text-[#333333] pb-4 mb-4 border-b border-[#e0e0e0]">{card.title}</h3>
      <div className="space-y-3">
        {visible.map((link) => (
          <span key={link} className="block text-base text-brand-blue hover:underline transition-all cursor-pointer">{link}</span>
        ))}
      </div>
      <button onClick={() => setExpanded(!expanded)} className="flex items-center justify-center gap-1.5 w-full mt-5 text-brand-blue font-medium hover:underline transition-all">
        {expanded ? 'Show Less' : 'Show More'} <ChevronDown className={`w-4 h-4 transition-transform duration-300 ${expanded ? 'rotate-180' : ''}`} />
      </button>
    </div>
  );
}

export default function ExploreMoreSection() {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => { entries.forEach((e) => { if (e.isIntersecting) { e.target.classList.add('revealed'); observer.unobserve(e.target); } }); },
      { threshold: 0.2 }
    );
    ref.current?.querySelectorAll('.scroll-reveal').forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  return (
    <section className="bg-white py-14 md:py-16" ref={ref}>
      <div className="section-container">
        <h2 className="text-2xl font-bold text-[#333333] mb-8 scroll-reveal">Explore More Affordable Housing</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {cityData.map((card, i) => <CityCard key={card.title} card={card} index={i} />)}
        </div>
      </div>
    </section>
  );
}
