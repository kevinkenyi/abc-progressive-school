import { Link } from 'react-router';
import { Mail, Phone, MapPin } from 'lucide-react';

export function Footer() {
  return (
    <footer className="bg-[#0A1E3D] text-white">
      <div className="max-w-[1440px] mx-auto px-6 lg:px-12 py-16">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 rounded-full bg-white flex items-center justify-center">
                <span className="text-[#0E2D5B] text-[14px]" style={{ fontWeight: 600 }}>ABC</span>
              </div>
              <span style={{ fontWeight: 600, fontSize: '16px' }}>ABC Progressive School</span>
            </div>
            <p className="text-[14px] text-[#DDE3EC] leading-relaxed">
              Building inclusive, independent<br />thinkers for a changing world of opportunity.
            </p>
          </div>

          {/* Navigation */}
          <div>
            <h4 className="mb-4" style={{ fontWeight: 600, fontSize: '14px', color: '#C8A84B', textTransform: 'uppercase', letterSpacing: '2px' }}>
              Navigate
            </h4>
            <div className="flex flex-col gap-3">
              <Link to="/about" className="text-[14px] text-[#DDE3EC] hover:text-white transition-colors">
                About us
              </Link>
              <Link to="/academics" className="text-[14px] text-[#DDE3EC] hover:text-white transition-colors">
                Academics
              </Link>
              <Link to="/admissions" className="text-[14px] text-[#DDE3EC] hover:text-white transition-colors">
                Admissions
              </Link>
              <Link to="/gallery" className="text-[14px] text-[#DDE3EC] hover:text-white transition-colors">
                Gallery
              </Link>
              <Link to="/news" className="text-[14px] text-[#DDE3EC] hover:text-white transition-colors">
                News
              </Link>
              <Link to="/contact" className="text-[14px] text-[#DDE3EC] hover:text-white transition-colors">
                Contact
              </Link>
            </div>
          </div>

          {/* Contact */}
          <div>
            <h4 className="mb-4" style={{ fontWeight: 600, fontSize: '14px', color: '#C8A84B', textTransform: 'uppercase', letterSpacing: '2px' }}>
              Contact
            </h4>
            <div className="flex flex-col gap-3">
              <div className="flex items-start gap-2 text-[14px] text-[#DDE3EC]">
                <MapPin size={16} className="mt-1 flex-shrink-0" />
                <span>Thongpiny, Juba,<br />South Sudan</span>
              </div>
              <div className="flex items-center gap-2 text-[14px] text-[#DDE3EC]">
                <Phone size={16} className="flex-shrink-0" />
                <span>+211 xxx xxx xxx</span>
              </div>
              <div className="flex items-center gap-2 text-[14px] text-[#DDE3EC]">
                <Mail size={16} className="flex-shrink-0" />
                <span>hello@abcprogressive.edu.ss</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-[#1A5CB8]/20">
        <div className="max-w-[1440px] mx-auto px-6 lg:px-12 py-6 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-[13px] text-[#DDE3EC]">
            © 2025 ABC Progressive School · All rights reserved
          </p>
          <Link 
            to="/portal" 
            className="text-[11px] text-[#555555] hover:text-[#C8A84B] transition-colors lowercase"
          >
            staff portal
          </Link>
        </div>
      </div>
    </footer>
  );
}
