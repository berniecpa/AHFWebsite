import { useEffect, useRef } from 'react';
import { Link } from 'react-router';

const cards = [
  { image: '/assets/renter-card-bg.jpg', title: 'Renter Benefits', description: 'Find affordable rentals and waiting lists in your area, and apply for free.', link: '/properties' },
  { image: '/assets/owner-card-bg.jpg', title: 'Owner Benefits', description: 'List your property and pre-screen applicants to find reliable renters, fast.', link: '/list-property' },
  { image: '/assets/government-card-bg.jpg', title: 'Government Partners', description: 'Innovative solutions to complex challenges in affordable housing.', link: '#' },
];

export default function GetToKnowSection() {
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
    <section className="bg-[#f5f5f5] py-14 md:py-16" ref={ref}>
      <div className="section-container">
        <h2 className="text-2xl font-bold text-[#333333] mb-8 scroll-reveal">Get to know Affordable Housing Finders</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {cards.map((card, i) => (
            <Link key={card.title} to={card.link} className={`scroll-reveal scroll-reveal-delay-${i + 1} group relative block overflow-hidden rounded-lg aspect-[16/10]`}>
              <img src={card.image} alt={card.title} className="absolute inset-0 w-full h-full object-cover transition-transform duration-500 group-hover:scale-105" />
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />
              <div className="absolute bottom-0 left-0 right-0 p-6">
                <h3 className="text-xl font-bold text-white mb-1.5">{card.title}</h3>
                <p className="text-sm text-white/90 leading-relaxed mb-2">{card.description}</p>
                <span className="text-base font-semibold text-white underline decoration-white/60 underline-offset-2 group-hover:decoration-white transition-all">Learn More</span>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
