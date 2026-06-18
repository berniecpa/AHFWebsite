import { useEffect, useRef, useState } from 'react';

export default function TrustStatement() {
  const ref = useRef<HTMLDivElement>(null);
  const [revealed, setRevealed] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) { setRevealed(true); observer.disconnect(); } },
      { threshold: 0.3 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section className="bg-white py-10" ref={ref}>
      <div className={`max-w-[800px] mx-auto px-6 text-center transition-all duration-500 ease-out ${revealed ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-5'}`}>
        <p className="text-xl font-semibold text-[#333333]">
          We have <span className="text-brand-blue font-bold">helped millions</span> of families find an affordable place to call home.
        </p>
        <p className="mt-3 text-base text-[#666666]">
          Find and apply to rentals easily for free. Trusted by over 700 government agencies since 2005.
        </p>
      </div>
    </section>
  );
}
