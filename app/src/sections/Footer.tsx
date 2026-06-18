import { Home, Facebook, Instagram, Linkedin, Youtube } from 'lucide-react';

function LogoWhite() {
  return (
    <div className="flex items-center gap-2">
      <svg width="32" height="32" viewBox="0 0 32 32" fill="none">
        <path d="M4 28V14L16 4L28 14V28H20V20H12V28H4Z" stroke="white" strokeWidth="2.5" fill="none" />
        <path d="M11 13H15V17H11V13Z" fill="white" />
      </svg>
      <div className="leading-tight">
        <span className="text-lg font-bold text-white block -mb-0.5">Affordable</span>
        <span className="text-lg font-bold text-white">Housing<span className="font-normal text-white/80"> Finders</span></span>
      </div>
    </div>
  );
}

function TwitterXIcon() {
  return <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" /></svg>;
}

const companyLinks = ['About Us', 'FAQ(s)', 'Contact Us', 'Scam Alert!', 'Privacy', 'Terms', 'Sitemap'];
const getStartedLinks = ['Find Affordable Rentals', 'Find Housing Authorities', 'List Your Property', 'Renter Benefits', 'Owner Benefits', 'Plans & Pricing'];
const socialLinks = [
  { label: 'Facebook', icon: Facebook },
  { label: 'Instagram', icon: Instagram },
  { label: 'LinkedIn', icon: Linkedin },
  { label: 'YouTube', icon: Youtube },
  { label: 'X (formerly Twitter)', icon: null, custom: TwitterXIcon },
];

export default function Footer() {
  return (
    <footer>
      <div className="bg-brand-blue py-10">
        <div className="section-container flex flex-col md:flex-row items-center md:items-start gap-6">
          <LogoWhite />
          <p className="text-white text-base md:ml-8 md:flex-1">
            Affordable Housing Finders is the largest resource for affordable apartments, condos, houses, and townhouses, including section 8 rental housing and housing agency waiting lists nationwide.
          </p>
        </div>
      </div>
      <div className="bg-footer-dark py-12 pb-6">
        <div className="section-container">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-10 mb-10">
            <div>
              <h4 className="text-lg font-semibold text-white mb-4">Company</h4>
              <ul className="space-y-2">{companyLinks.map((l) => <li key={l}><span className="text-sm text-white hover:opacity-80 transition-opacity cursor-pointer">{l}</span></li>)}</ul>
            </div>
            <div>
              <h4 className="text-lg font-semibold text-white mb-4">Get Started</h4>
              <ul className="space-y-2">{getStartedLinks.map((l) => <li key={l}><span className="text-sm text-white hover:opacity-80 transition-opacity cursor-pointer">{l}</span></li>)}</ul>
            </div>
            <div>
              <h4 className="text-lg font-semibold text-white mb-4">Explore Affordable Housing</h4>
              <ul className="space-y-2.5">{socialLinks.map((l) => <li key={l.label}><span className="flex items-center gap-2.5 text-sm text-white hover:opacity-80 transition-opacity cursor-pointer">{l.custom ? <l.custom /> : l.icon ? <l.icon className="w-[18px] h-[18px]" /> : null}{l.label}</span></li>)}</ul>
            </div>
          </div>
          <div className="border-t border-white/20 pt-6 flex flex-col md:flex-row items-center justify-between gap-4">
            <p className="text-sm text-white">&copy; 2026 Affordable Housing Finders</p>
            <span className="flex items-center gap-1.5 text-sm text-white hover:opacity-80 transition-opacity cursor-pointer">
              <Home className="w-4 h-4" /> Fair Housing & Equal Opportunity
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
}
