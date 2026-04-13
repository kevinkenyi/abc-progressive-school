import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router';
import { Menu, X } from 'lucide-react';
import { Button } from './Button';

export function Navigation() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    setMobileMenuOpen(false);
  }, [location]);

  useEffect(() => {
    if (mobileMenuOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [mobileMenuOpen]);

  const navLinks = [
    { label: 'About', path: '/about' },
    { label: 'Academics', path: '/academics' },
    { label: 'Admissions', path: '/admissions' },
    { label: 'Gallery', path: '/gallery' },
    { label: 'Contact', path: '/contact' },
  ];

  return (
    <nav className={`sticky top-0 z-50 bg-white transition-shadow duration-200 ${scrolled ? 'shadow-sm border-b border-[#DDE3EC]' : 'border-b border-[#DDE3EC]'}`}>
      <div className="max-w-[1440px] mx-auto px-6 lg:px-12">
        <div className="flex items-center justify-between h-20">
          {/* Logo and School Name */}
          <Link to="/" className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-full bg-[#0E2D5B] flex items-center justify-center">
              <span className="text-white text-[18px]" style={{ fontWeight: 600 }}>ABC</span>
            </div>
            <div className="flex flex-col">
              <span className="text-[#0E2D5B]" style={{ fontWeight: 600, fontSize: '16px', lineHeight: '1.2' }}>
                ABC Progressive School
              </span>
              <span className="text-[#555555] text-[12px]">Thongpiny, Juba, South Sudan</span>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden lg:flex items-center gap-8">
            {navLinks.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                className={`text-[15px] transition-colors ${
                  location.pathname === link.path
                    ? 'text-[#1A5CB8]'
                    : 'text-[#1a1a1a] hover:text-[#1A5CB8]'
                }`}
                style={{ fontWeight: 400 }}
              >
                {link.label}
              </Link>
            ))}
            <Link 
              to="/admissions" 
              className="px-6 py-3 transition-all duration-200 inline-block text-center cursor-pointer border no-underline bg-transparent text-[#1A5CB8] border-[#1A5CB8] hover:bg-[#1A5CB8] hover:text-white"
            >
              Enquire now
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <button
            className="lg:hidden text-[#0E2D5B]"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          >
            {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {mobileMenuOpen && (
        <div className="lg:hidden border-t border-[#DDE3EC] bg-white">
          <div className="px-6 py-4 flex flex-col gap-4">
            {navLinks.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                className={`text-[15px] py-2 ${
                  location.pathname === link.path
                    ? 'text-[#1A5CB8]'
                    : 'text-[#1a1a1a]'
                }`}
                style={{ fontWeight: 400 }}
                onClick={() => setMobileMenuOpen(false)}
              >
                {link.label}
              </Link>
            ))}
            <Button variant="outlined-blue" href="/admissions" className="w-full mt-2">
              Enquire now
            </Button>
          </div>
        </div>
      )}
    </nav>
  );
}