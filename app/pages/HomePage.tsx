import { Eyebrow } from '../components/Eyebrow';
import { Button } from '../components/Button';
import { AnnouncementTicker } from '../components/AnnouncementTicker';
import { Link } from 'react-router';

export function HomePage() {
  const pillars = [
    {
      number: '01',
      title: 'Academic rigour',
      description: 'Structured curriculum aligned with South Sudan national standards. Regular assessments track individual progress from P1 through P8.'
    },
    {
      number: '02',
      title: 'Character development',
      description: 'We teach values alongside academics. Our students leave ABC Progressive with integrity, confidence, and community spirit.'
    },
    {
      number: '03',
      title: 'Family partnership',
      description: 'Parents receive detailed report cards each term with marks, teacher comments, and goals. Two-way communication is the foundation of our community.'
    }
  ];

  const newsItems = [
    {
      date: 'APRIL 2026',
      title: 'Term 2 results to be collected Friday',
      excerpt: 'All parents are reminded to collect their child\'s report card and fee balance statement on Monday. Teachers will be on-site for brief consultations.'
    },
    {
      date: 'MARCH 2026',
      title: 'Sports Day preparations underway',
      excerpt: 'Students from all classes are practising for the annual sports week events. The community members are warmly invited to attend on 28 April.'
    },
    {
      date: 'MARCH 2026',
      title: 'New books added to the School library',
      excerpt: 'Over 90 new titles have been added to our library, covering subjects from history to fiction — supporting reading across all age groups.'
    }
  ];

  const photoGridItems = [
    {
      image: 'https://images.unsplash.com/photo-1497486751825-1233686d5d80?w=800&q=80',
      caption: 'Students learning in classroom',
      category: 'Academics'
    },
    {
      image: 'https://images.unsplash.com/photo-1503676260728-1c00da094a0b?w=800&q=80',
      caption: 'Morning assembly',
      category: 'Campus Life'
    },
    {
      image: 'https://images.unsplash.com/photo-1544776193-352d25ca82cd?w=800&q=80',
      caption: 'Sports & activities',
      category: 'Campus Life'
    },
    {
      image: 'https://images.unsplash.com/photo-1509062522246-3755977927d7?w=800&q=80',
      caption: 'Reading time',
      category: 'Academics'
    },
    {
      image: 'https://images.unsplash.com/photo-1588072432836-e10032774350?w=800&q=80',
      caption: 'Our campus',
      category: 'Facilities'
    }
  ];

  const admissionSteps = [
    {
      number: '1',
      title: 'Visit the campus',
      description: 'Come to our campus in Thongpiny to meet the team and see our classrooms, and talk with us about your child.'
    },
    {
      number: '2',
      title: 'Submit registration',
      description: 'Collect a registration form from the school office. Bring a birth certificate, passport photo, and previous school reports (if applicable).'
    },
    {
      number: '3',
      title: 'Profile reviewed',
      description: 'Once reviewed, we will contact you to confirm your child\'s class placement and next school term start date.'
    }
  ];

  return (
    <div>
      {/* Hero Section - 50/50 Split */}
      <section className="grid grid-cols-1 lg:grid-cols-2 min-h-[600px]">
        {/* Left - Navy Background */}
        <div className="bg-[#0E2D5B] text-white px-6 lg:px-12 py-16 lg:py-24 flex flex-col justify-center order-2 lg:order-1">
          <div className="max-w-xl">
            <Eyebrow className="text-[#C8A84B]">EST. JUBA, SOUTH SUDAN</Eyebrow>
            <h1 className="text-[48px] lg:text-[64px] mb-6" style={{ fontWeight: 300, lineHeight: 1.1 }}>
              Shaping <span style={{ fontWeight: 600 }}>tomorrow's</span><br />
              leaders today
            </h1>
            <p className="text-[16px] mb-8 leading-relaxed text-[#E8F1FB]" style={{ fontWeight: 400 }}>
              We inspire curiosity, independence and a life-long love of learning — helping our children become contributing members of our community and the world.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Button variant="gold" href="/admissions">
                Apply for admission
              </Button>
              <Button variant="ghost-white" href="/about">
                Explore the school
              </Button>
            </div>
          </div>
        </div>

        {/* Right - Photo Area */}
        <div className="relative min-h-[400px] lg:min-h-full bg-[#E8F1FB] order-1 lg:order-2">
          <img 
            src="https://images.unsplash.com/photo-1427504494785-3a9ca7044f45?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080"
            alt="Students at ABC Progressive" 
            className="w-full h-full object-cover"
          />
          <div className="absolute bottom-6 right-6 bg-white/90 px-4 py-2 text-[11px] text-[#555555]">
            Students at ABC Progressive · Thongpiny campus
          </div>
        </div>
      </section>

      {/* Announcement Ticker */}
      <AnnouncementTicker />

      {/* About Intro - 2 Column Editorial */}
      <section className="max-w-[1440px] mx-auto px-6 lg:px-12 py-20 lg:py-32">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20">
          <div>
            <Eyebrow>ABOUT THE SCHOOL</Eyebrow>
            <h2 className="text-[36px] lg:text-[48px]" style={{ fontWeight: 300, lineHeight: 1.2 }}>
              A school that believes in the <span style={{ fontWeight: 600 }}>whole child</span>
            </h2>
          </div>
          <div className="space-y-6">
            <p>
              ABC Progressive School is one of Thongpiny's most dedicated learning communities. We combine a rigorous academic curriculum with strong character formation — because we believe that test scores and values must grow together.
            </p>
            <p>
              From Primary 1 through Primary 8, our teachers know each student by name and track their growth every single term. We are a school where every child is seen, every parent is heard, and every teacher is invested.
            </p>
          </div>
        </div>
      </section>

      {/* Pillars Row - 3 Column Grid with Borders */}
      <section className="border-t border-b border-[#DDE3EC]">
        <div className="max-w-[1440px] mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-3">
            {pillars.map((pillar, index) => (
              <div 
                key={pillar.number}
                className={`px-6 lg:px-12 py-12 ${index < pillars.length - 1 ? 'lg:border-r border-[#DDE3EC]' : ''} ${index < pillars.length - 1 ? 'border-b lg:border-b-0 border-[#DDE3EC]' : ''}`}
              >
                <div className="text-[72px] text-[#0E2D5B] mb-4" style={{ fontWeight: 200, lineHeight: 1 }}>
                  {pillar.number}
                </div>
                <h4 className="text-[20px] mb-3" style={{ fontWeight: 600 }}>
                  {pillar.title}
                </h4>
                <p className="text-[14px] text-[#555555] leading-relaxed">
                  {pillar.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Photo Grid - Masonry Style */}
      <section className="max-w-[1440px] mx-auto px-6 lg:px-12 py-20 lg:py-32">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          <div className="lg:row-span-2 relative border-2 border-[#0E2D5B] overflow-hidden aspect-[3/4]">
            <img 
              src={photoGridItems[0].image}
              alt={photoGridItems[0].label}
              className="w-full h-full object-cover"
            />
            <div className="absolute bottom-4 left-4 bg-white/90 px-3 py-1 text-[11px] text-[#555555] uppercase tracking-wider">
              {photoGridItems[0].label}
            </div>
          </div>
          {photoGridItems.slice(1).map((item, index) => (
            <div key={index} className="relative border-2 border-[#0E2D5B] overflow-hidden aspect-square">
              <img 
                src={item.image}
                alt={item.label}
                className="w-full h-full object-cover"
              />
              <div className="absolute bottom-4 left-4 bg-white/90 px-3 py-1 text-[11px] text-[#555555] uppercase tracking-wider">
                {item.label}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* News Section */}
      <section className="bg-[#F5F6F8]">
        <div className="max-w-[1440px] mx-auto px-6 lg:px-12 py-20 lg:py-32">
          <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-12">
            <h2 className="text-[36px] lg:text-[42px] mb-4 md:mb-0" style={{ fontWeight: 300 }}>
              Latest from the school
            </h2>
            <Link to="/news" className="text-[14px] text-[#1A5CB8] hover:underline" style={{ fontWeight: 400 }}>
              View all news →
            </Link>
          </div>
          
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-0 lg:divide-x divide-[#DDE3EC]">
            {newsItems.map((item, index) => (
              <div key={index} className="py-8 lg:px-8 border-b lg:border-b-0 border-[#DDE3EC] last:border-b-0">
                <Eyebrow>{item.date}</Eyebrow>
                <h4 className="text-[20px] mb-3" style={{ fontWeight: 600, lineHeight: 1.3 }}>
                  {item.title}
                </h4>
                <p className="text-[14px] text-[#555555] leading-relaxed">
                  {item.excerpt}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Admissions Section */}
      <section className="max-w-[1440px] mx-auto px-6 lg:px-12 py-20 lg:py-32">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Left - Steps */}
          <div>
            <Eyebrow>ADMISSIONS</Eyebrow>
            <h2 className="text-[36px] lg:text-[42px] mb-12" style={{ fontWeight: 300 }}>
              Joining ABC Progressive is straightforward
            </h2>
            
            <div className="space-y-8">
              {admissionSteps.map((step) => (
                <div key={step.number} className="flex gap-4">
                  <div className="w-10 h-10 rounded-full border-2 border-[#1A5CB8] flex items-center justify-center flex-shrink-0">
                    <span className="text-[#1A5CB8]" style={{ fontWeight: 600 }}>
                      {step.number}
                    </span>
                  </div>
                  <div>
                    <h4 className="text-[18px] mb-2" style={{ fontWeight: 600 }}>
                      {step.title}
                    </h4>
                    <p className="text-[14px] text-[#555555] leading-relaxed">
                      {step.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Right - CTA Block */}
          <div className="bg-[#0E2D5B] text-white px-8 lg:px-12 py-12 flex flex-col justify-center">
            <h3 className="text-[32px] mb-4" style={{ fontWeight: 300 }}>
              Ready to apply?
            </h3>
            <p className="text-[15px] mb-8 text-[#E8F1FB]" style={{ fontWeight: 400, lineHeight: 1.7 }}>
              Applications for Thongpiny's 2025/26 academic year are now open. Places are limited — we encourage early enquiries.
            </p>
            <Button variant="gold" href="/admissions" className="w-fit">
              Start your enquiry
            </Button>
            
            <div className="mt-8 pt-8 border-t border-white/20">
              <div className="text-[12px] text-[#E8F1FB] mb-1" style={{ fontWeight: 400 }}>
                Or call us at:
              </div>
              <div className="text-[18px]" style={{ fontWeight: 600 }}>
                Thongpiny, Juba, South Sudan
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}