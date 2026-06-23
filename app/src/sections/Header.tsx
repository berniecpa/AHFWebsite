import { useState } from "react";
import { Link } from "react-router";
import {
  ChevronDown,
  Menu,
  X,
  LogOut,
  User,
  Shield,
  PlusCircle,
  Building2,
  Newspaper,
} from "lucide-react";
import { useAuth } from "@/hooks/useAuth";

function Logo() {
  return (
    <img
      src="/logo.png"
      alt="Affordable Housing Finders"
      className="h-10 w-auto"
    />
  );
}

function DropdownMenu({
  label,
  items,
}: {
  label: string;
  items: { label: string; href: string }[];
}) {
  const [isOpen, setIsOpen] = useState(false);
  return (
    <div
      className="relative"
      onMouseEnter={() => setIsOpen(true)}
      onMouseLeave={() => setIsOpen(false)}
    >
      <button className="flex items-center gap-1 text-sm font-medium text-[#333333] hover:text-brand-blue transition-colors py-2">
        {label} <ChevronDown className="w-4 h-4" />
      </button>
      {isOpen && (
        <div className="absolute top-full left-0 bg-white rounded shadow-lg border border-gray-100 py-2 min-w-[200px] z-50">
          {items.map(item => (
            <Link
              key={item.label}
              to={item.href}
              className="block px-4 py-2 text-sm text-[#333333] hover:text-brand-blue hover:bg-gray-50 transition-colors"
            >
              {item.label}
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}

export default function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const { user, isAuthenticated, isAdmin, isRealtor, logout } = useAuth();

  return (
    <header className="fixed top-0 left-0 right-0 z-[100] bg-white shadow-[0_2px_4px_rgba(0,0,0,0.08)]">
      <div className="section-container">
        <div className="flex items-center justify-between h-16">
          <Link to="/" className="flex-shrink-0">
            <Logo />
          </Link>

          <nav className="hidden lg:flex items-center gap-6 ml-8">
            <DropdownMenu
              label="Renters"
              items={[
                { label: "Find Affordable Rentals", href: "/properties" },
                { label: "Renter Benefits", href: "#" },
                { label: "Waiting Lists", href: "#" },
              ]}
            />
            <DropdownMenu
              label="Owners"
              items={[
                { label: "List Your Property", href: "/list-property" },
                { label: "Owner Benefits", href: "#" },
                { label: "Plans & Pricing", href: "#" },
              ]}
            />
            <Link
              to="/properties"
              className="text-sm font-medium text-[#333333] hover:text-brand-blue transition-colors py-2"
            >
              Find Housing
            </Link>
            <a
              href="https://blog.affordablehousingfinders.com"
              className="text-sm font-medium text-[#333333] hover:text-brand-blue transition-colors py-2"
            >
              Blog
            </a>
            {isAdmin && (
              <Link
                to="/admin"
                className="flex items-center gap-1 text-sm font-medium text-brand-blue hover:text-brand-dark-blue transition-colors py-2"
              >
                <Shield className="w-4 h-4" /> Admin
              </Link>
            )}
          </nav>

          <div className="hidden lg:flex items-center gap-4 ml-auto">
            {isAuthenticated ? (
              <div className="flex items-center gap-4">
                {isRealtor && (
                  <Link
                    to="/list-property"
                    className="flex items-center gap-1.5 text-sm font-medium text-white bg-cta-green px-4 py-2 rounded hover:bg-cta-green-hover transition-colors"
                  >
                    <PlusCircle className="w-4 h-4" /> List Property
                  </Link>
                )}
                <div className="flex items-center gap-3">
                  <div className="flex items-center gap-2">
                    <div className="w-8 h-8 rounded-full bg-brand-blue flex items-center justify-center text-white text-sm font-semibold">
                      {user?.name?.charAt(0)?.toUpperCase() || (
                        <User className="w-4 h-4" />
                      )}
                    </div>
                    <span className="text-sm font-medium text-[#333333]">
                      {user?.name || "User"}
                    </span>
                  </div>
                  <button
                    onClick={logout}
                    className="text-sm text-[#666666] hover:text-red-500 transition-colors flex items-center gap-1"
                  >
                    <LogOut className="w-4 h-4" /> Sign out
                  </button>
                </div>
              </div>
            ) : (
              <>
                <Link
                  to="/login"
                  className="text-sm font-medium text-[#333333] hover:text-brand-blue transition-colors"
                >
                  Sign in
                </Link>
                <Link to="/register" className="btn-green">
                  Join as Realtor
                </Link>
              </>
            )}
          </div>

          <button
            className="lg:hidden p-2"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          >
            {mobileMenuOpen ? (
              <X className="w-6 h-6" />
            ) : (
              <Menu className="w-6 h-6" />
            )}
          </button>
        </div>
      </div>

      {mobileMenuOpen && (
        <div className="lg:hidden bg-white border-t border-gray-100 shadow-lg">
          <div className="section-container py-4 space-y-3">
            <Link
              to="/properties"
              className="flex items-center gap-2 text-sm font-medium text-[#333333] py-2"
              onClick={() => setMobileMenuOpen(false)}
            >
              <Building2 className="w-4 h-4" /> Find Rentals
            </Link>
            <Link
              to="/list-property"
              className="flex items-center gap-2 text-sm font-medium text-[#333333] py-2"
              onClick={() => setMobileMenuOpen(false)}
            >
              <PlusCircle className="w-4 h-4" /> List Property
            </Link>
            <a
              href="https://blog.affordablehousingfinders.com"
              className="flex items-center gap-2 text-sm font-medium text-[#333333] py-2"
              onClick={() => setMobileMenuOpen(false)}
            >
              <Newspaper className="w-4 h-4" /> Blog
            </a>
            {isAdmin && (
              <Link
                to="/admin"
                className="flex items-center gap-2 text-sm font-medium text-brand-blue py-2"
                onClick={() => setMobileMenuOpen(false)}
              >
                <Shield className="w-4 h-4" /> Admin Dashboard
              </Link>
            )}
            <div className="border-t border-gray-100 pt-3 space-y-3">
              {isAuthenticated ? (
                <>
                  <div className="flex items-center gap-2 text-sm font-medium text-[#333333]">
                    <User className="w-4 h-4" /> {user?.name || "User"}
                  </div>
                  <button
                    onClick={() => {
                      logout();
                      setMobileMenuOpen(false);
                    }}
                    className="flex items-center gap-2 text-sm text-red-500"
                  >
                    <LogOut className="w-4 h-4" /> Sign out
                  </button>
                </>
              ) : (
                <>
                  <Link
                    to="/login"
                    className="block text-sm font-medium text-[#333333] py-2"
                    onClick={() => setMobileMenuOpen(false)}
                  >
                    Sign in
                  </Link>
                  <Link
                    to="/register"
                    className="btn-green w-full text-center block"
                    onClick={() => setMobileMenuOpen(false)}
                  >
                    Join as Realtor
                  </Link>
                </>
              )}
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
