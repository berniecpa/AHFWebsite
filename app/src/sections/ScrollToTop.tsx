import { ArrowUp } from 'lucide-react';
import { useScrollPosition } from '@/hooks/useScrollPosition';

export default function ScrollToTop() {
  const scrollY = useScrollPosition();
  const isVisible = scrollY > 200;

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <button
      onClick={scrollToTop}
      className={`fixed bottom-6 right-6 z-[1000] w-12 h-12 bg-white rounded-full shadow-scroll-top flex items-center justify-center transition-all duration-300 hover:scale-105 hover:shadow-lg cursor-pointer ${
        isVisible ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'
      }`}
      aria-label="Scroll to top"
    >
      <ArrowUp className="w-6 h-6 text-brand-blue" />
    </button>
  );
}
