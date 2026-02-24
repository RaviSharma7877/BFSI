import { Outlet, Link, useLocation } from 'react-router-dom';
import { useState } from 'react';
import { Menu, X } from 'lucide-react';
import { Separator } from '@/components/ui/separator';

const navLinks = [
  { path: '/for-brands', label: 'For Brands' },
  { path: '/for-publishers', label: 'For Publishers' },
  { path: '/standards', label: 'Standards' },
  { path: '/contact', label: 'Contact' },
];

export function Layout() {
  const location = useLocation();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const isActive = (path: string) => location.pathname === path;

  return (
    <div className="min-h-screen flex flex-col bg-white">
      {/* Navigation */}
      <header className="sticky top-0 z-50 bg-white border-b border-gray-100">
        <div className="container-institutional">
          <nav className="flex items-center justify-between h-16 lg:h-20">
            {/* Logo */}
            <Link to="/" className="text-lg font-medium tracking-tight text-[#1a1a1a]">
              BFSI Acquisition
            </Link>

            {/* Desktop Navigation */}
            <div className="hidden md:flex items-center gap-8">
              {navLinks.map((link) => (
                <Link
                  key={link.path}
                  to={link.path}
                  className={`text-sm transition-colors ${
                    isActive(link.path)
                      ? 'text-[#0b1f3a] font-medium'
                      : 'text-gray-600 hover:text-[#1a1a1a]'
                  }`}
                >
                  {link.label}
                </Link>
              ))}
            </div>

            {/* Mobile Menu Button */}
            <button
              className="md:hidden p-2 -mr-2"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              aria-label="Toggle menu"
            >
              {mobileMenuOpen ? (
                <X className="w-5 h-5 text-[#1a1a1a]" />
              ) : (
                <Menu className="w-5 h-5 text-[#1a1a1a]" />
              )}
            </button>
          </nav>
        </div>

        {/* Mobile Navigation */}
        {mobileMenuOpen && (
          <div className="md:hidden border-t border-gray-100 bg-white">
            <div className="container-institutional py-4">
              <div className="flex flex-col gap-4">
                {navLinks.map((link) => (
                  <Link
                    key={link.path}
                    to={link.path}
                    className={`text-sm py-2 ${
                      isActive(link.path)
                        ? 'text-[#0b1f3a] font-medium'
                        : 'text-gray-600'
                    }`}
                    onClick={() => setMobileMenuOpen(false)}
                  >
                    {link.label}
                  </Link>
                ))}
              </div>
            </div>
          </div>
        )}
      </header>

      {/* Main Content */}
      <main className="flex-1">
        <Outlet />
      </main>

      {/* Footer */}
      <footer className="bg-white border-t border-gray-200">
        <div className="container-institutional py-12 lg:py-16">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 lg:gap-12">
            {/* Brand */}
            <div className="md:col-span-2">
              <Link to="/" className="text-lg font-medium tracking-tight text-[#1a1a1a]">
                BFSI Acquisition
              </Link>
              <p className="mt-4 text-sm text-gray-500 max-w-sm leading-relaxed">
                High-intent customer acquisition for regulated financial institutions. 
                Structural discipline in banking and insurance verticals.
              </p>
            </div>

            {/* Navigation */}
            <div>
              <h4 className="text-sm font-medium text-[#1a1a1a] mb-4">Navigation</h4>
              <ul className="space-y-3">
                {navLinks.map((link) => (
                  <li key={link.path}>
                    <Link
                      to={link.path}
                      className="text-sm text-gray-500 hover:text-[#1a1a1a] transition-colors"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Contact */}
            <div>
              <h4 className="text-sm font-medium text-[#1a1a1a] mb-4">Inquiries</h4>
              <p className="text-sm text-gray-500 leading-relaxed">
                For institutional discussions or partnership inquiries, please visit our contact page.
              </p>
              <Link
                to="/contact"
                className="inline-flex mt-4 text-sm text-[#0b1f3a] hover:underline"
              >
                Get in touch
              </Link>
            </div>
          </div>

          <Separator className="my-8 lg:my-12" />

          <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
            <p className="text-xs text-gray-400">
              {new Date().getFullYear()} BFSI Acquisition. All rights reserved.
            </p>
            <p className="text-xs text-gray-400">
              Regulated financial services customer acquisition
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
