import { useEffect, useRef } from 'react';
import { Link } from 'react-router';

function Section8Icon() {
  return (
    <svg width="60" height="60" viewBox="0 0 60 60" fill="none">
      <path d="M10 50V25L30 10L50 25V50H38V35H22V50H10Z" stroke="#00a4d6" strokeWidth="2.5" fill="none" />
      <text x="30" y="42" textAnchor="middle" fill="#00a4d6" fontSize="16" fontWeight="bold" fontFamily="Inter, sans-serif">8</text>
    </svg>
  );
}

function AgencyIcon() {
  return (
    <svg width="60" height="60" viewBox="0 0 60 60" fill="none">
      <rect x="10" y="22" width="40" height="28" stroke="#00a4d6" strokeWidth="2" fill="none" rx="1" />
      <path d="M18 22V16H24V22" stroke="#00a4d6" strokeWidth="2" fill="none" />
      <path d="M36 22V16H42V22" stroke="#00a4d6" strokeWidth="2" fill="none" />
      <path d="M6 50H54" stroke="#00a4d6" strokeWidth="2" />
      <rect x="22" y="32" width="8" height="10" stroke="#00a4d6" strokeWidth="1.5" fill="none" />
      <rect x="34" y="32" width="8" height="6" stroke="#00a4d6" strokeWidth="1.5" fill="none" />
      <path d="M10 22L30 10L50 22" stroke="#00a4d6" strokeWidth="2" fill="none" />
    </svg>
  );
}

function RevoListIcon() {
  return <div className="flex items-center"><span className="text-lg font-bold text-cta-green">Revo</span><span className="text-lg font-bold text-gray-500">List</span></div>;
}

const cards = [
  { icon: <Section8Icon />, title: 'About Section 8', description: 'The Section 8 Housing Choice Voucher Program ("Section 8") is the largest and most successful low-income housing assistance program in the country.', buttonText: 'Learn More About Section 8', href: '#' },
  { icon: <AgencyIcon />, title: 'Find Housing Agency', description: 'A PHA is a public agency charged with providing safe, sanitary and decent housing to the most vulnerable populations in their community at the right price.', buttonText: 'Find a Housing Agency', href: '#' },
  { icon: <RevoListIcon />, title: 'Waiting List', description: "Due to overwhelming demand, many waiting lists for Section 8 fill up quickly. Those waiting lists will only open for brief periods of time when they are able to accept more applicants. It's important to check for openings often.", buttonText: 'Find Open Waiting Lists', href: '#' },
];

export default function Section8Section() {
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
        <h2 className="text-2xl font-bold text-[#333333] mb-8 scroll-reveal">Find out more about the Section 8 housing program</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {cards.map((card, i) => (
            <div key={card.title} className={`scroll-reveal scroll-reveal-delay-${i + 1} bg-white rounded-lg shadow-card p-8 flex flex-col hover:shadow-card-hover transition-shadow duration-200`}>
              <div className="mb-4">{card.icon}</div>
              <h3 className="text-lg font-semibold text-[#333333] mb-3">{card.title}</h3>
              <p className="text-base text-[#666666] leading-relaxed mb-6 flex-grow">{card.description}</p>
              <Link to={card.href} className="btn-primary w-full text-center">{card.buttonText}</Link>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
