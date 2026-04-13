import { Eyebrow } from '../components/Eyebrow';

export function GalleryPage() {
  // Placeholder images - replace with actual school photos showing African children in primary school
  const galleryImages = [
    {
      src: 'https://images.unsplash.com/photo-1497486751825-1233686d5d80?w=800&q=80',
      caption: 'Students in classroom',
      category: 'Academics'
    },
    {
      src: 'https://images.unsplash.com/photo-1503676260728-1c00da094a0b?w=800&q=80',
      caption: 'Learning together',
      category: 'Academics'
    },
    {
      src: 'https://images.unsplash.com/photo-1544776193-352d25ca82cd?w=800&q=80',
      caption: 'Sports activities',
      category: 'Campus Life'
    },
    {
      src: 'https://images.unsplash.com/photo-1509062522246-3755977927d7?w=800&q=80',
      caption: 'Library reading time',
      category: 'Academics'
    },
    {
      src: 'https://images.unsplash.com/photo-1588072432836-e10032774350?w=800&q=80',
      caption: 'School campus',
      category: 'Facilities'
    },
    {
      src: 'https://images.unsplash.com/photo-1546410531-bb4caa6b424d?w=800&q=80',
      caption: 'Science class',
      category: 'Academics'
    },
    {
      src: 'https://images.unsplash.com/photo-1503676382389-4809596d5290?w=800&q=80',
      caption: 'Group activities',
      category: 'Community'
    },
    {
      src: 'https://images.unsplash.com/photo-1427504494785-3a9ca7044f45?w=800&q=80',
      caption: 'Creative learning',
      category: 'Campus Life'
    },
    {
      src: 'https://images.unsplash.com/photo-1503676260728-1c00da094a0b?w=800&q=80',
      caption: 'Student support',
      category: 'Community'
    }
  ];

  return (
    <div>
      {/* Intro Hero */}
      <section className="bg-[#F5F6F8] border-b border-[#DDE3EC]">
        <div className="max-w-[1440px] mx-auto px-6 lg:px-12 py-20 lg:py-32">
          <div className="max-w-4xl">
            <Eyebrow>GALLERY</Eyebrow>
            <h1 className="text-[48px] lg:text-[72px] mb-8" style={{ fontWeight: 300, lineHeight: 1.1 }}>
              Life at <span style={{ fontWeight: 600 }}>ABC Progressive</span>
            </h1>
            <p className="text-[18px] text-[#555555] leading-relaxed max-w-2xl">
              A glimpse into our classrooms, campus, and community — where learning comes alive every day.
            </p>
          </div>
        </div>
      </section>

      {/* Gallery Grid */}
      <section className="max-w-[1440px] mx-auto px-6 lg:px-12 py-20 lg:py-32">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {galleryImages.map((image, index) => (
            <div 
              key={index}
              className="group relative aspect-square overflow-hidden border-2 border-[#0E2D5B] cursor-pointer hover:border-[#1A5CB8] transition-colors"
            >
              <img 
                src={image.src}
                alt={image.caption}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity">
                <div className="absolute bottom-4 left-4 right-4">
                  <div className="text-[10px] text-[#C8A84B] uppercase tracking-wider mb-1">
                    {image.category}
                  </div>
                  <div className="text-white text-[14px]" style={{ fontWeight: 600 }}>
                    {image.caption}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-[#0E2D5B] text-white">
        <div className="max-w-[1440px] mx-auto px-6 lg:px-12 py-16 lg:py-20">
          <div className="max-w-3xl mx-auto text-center">
            <h3 className="text-[32px] lg:text-[36px] mb-4" style={{ fontWeight: 300 }}>
              Want to see more?
            </h3>
            <p className="text-[16px] text-[#E8F1FB] mb-8">
              Schedule a campus visit to experience ABC Progressive in person.
            </p>
            <a 
              href="/admissions"
              className="inline-block px-8 py-4 bg-[#C8A84B] text-white hover:bg-[#B39840] transition-colors"
              style={{ fontWeight: 600, fontSize: '15px' }}
            >
              Book a tour
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
