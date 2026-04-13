import { Eyebrow } from '../components/Eyebrow';

export function AboutPage() {
  const leaders = [
    {
      name: 'Dr. Sarah Makuei',
      role: 'Head of School',
      image: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=400&q=80',
      bio: '15 years of educational leadership across East Africa'
    },
    {
      name: 'James Deng',
      role: 'Academic Director',
      image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&q=80',
      bio: 'Mathematics specialist, former national curriculum advisor'
    },
    {
      name: 'Grace Ayuen',
      role: 'Primary Coordinator',
      image: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?w=400&q=80',
      bio: 'Early years education, trained in Kampala and Nairobi'
    },
    {
      name: 'Peter Garang',
      role: 'Student Welfare Officer',
      image: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=400&q=80',
      bio: 'Pastoral care and student support services'
    }
  ];

  const values = [
    {
      title: 'Excellence',
      description: 'We set high standards and help each child reach their personal best, academically and personally.'
    },
    {
      title: 'Integrity',
      description: 'Honesty, accountability, and doing what is right even when no one is watching.'
    },
    {
      title: 'Community',
      description: 'Building a school where students, parents, and staff work together toward shared goals.'
    },
    {
      title: 'Resilience',
      description: 'Teaching children to face challenges with courage and to see setbacks as learning opportunities.'
    }
  ];

  return (
    <div>
      {/* Intro Hero - Typographic */}
      <section className="bg-[#F5F6F8] border-b border-[#DDE3EC]">
        <div className="max-w-[1440px] mx-auto px-6 lg:px-12 py-20 lg:py-32">
          <div className="max-w-4xl">
            <Eyebrow>ABOUT US</Eyebrow>
            <h1 className="text-[48px] lg:text-[72px] mb-8" style={{ fontWeight: 300, lineHeight: 1.1 }}>
              Building inclusive, <span style={{ fontWeight: 600 }}>independent</span> thinkers
            </h1>
            <p className="text-[18px] text-[#555555] leading-relaxed max-w-2xl">
              ABC Progressive School was founded with one simple mission: to provide quality education that helps every child discover their strengths, build their character, and prepare for a world of opportunity.
            </p>
          </div>
        </div>
      </section>

      {/* School Story - 2 Column Editorial */}
      <section className="max-w-[1440px] mx-auto px-6 lg:px-12 py-20 lg:py-32">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20">
          <div>
            <Eyebrow>OUR STORY</Eyebrow>
            <h2 className="text-[36px] lg:text-[48px]" style={{ fontWeight: 300, lineHeight: 1.2 }}>
              From humble beginnings to <span style={{ fontWeight: 600 }}>recognised excellence</span>
            </h2>
          </div>
          <div className="space-y-6">
            <p>
              ABC Progressive School began in 2010 with just three classrooms and a handful of dedicated teachers. Our founders saw the need for a school that combined rigorous academics with strong moral values — a place where children from all backgrounds could learn, grow, and thrive together.
            </p>
            <p>
              Today, we serve over 400 students from Primary 1 through Primary 8. Our teachers are trained locally and internationally, our curriculum aligns with South Sudan national standards, and our students consistently perform well in regional assessments.
            </p>
            <p>
              But we haven't forgotten our roots. We remain a school that knows every student by name, that values partnership with parents, and that believes education is about more than just test scores — it's about shaping the leaders of tomorrow.
            </p>
          </div>
        </div>
      </section>

      {/* Leadership Team */}
      <section className="bg-[#F5F6F8]">
        <div className="max-w-[1440px] mx-auto px-6 lg:px-12 py-20 lg:py-32">
          <div className="mb-12">
            <Eyebrow>LEADERSHIP TEAM</Eyebrow>
            <h2 className="text-[36px] lg:text-[42px]" style={{ fontWeight: 300 }}>
              Meet the team
            </h2>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {leaders.map((leader) => (
              <div key={leader.name} className="bg-white">
                <div className="aspect-[3/4] overflow-hidden bg-[#E8F1FB]">
                  <img 
                    src={leader.image}
                    alt={leader.name}
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="p-6">
                  <h4 className="text-[18px] mb-1" style={{ fontWeight: 600 }}>
                    {leader.name}
                  </h4>
                  <div className="text-[12px] text-[#C8A84B] uppercase tracking-wider mb-3" style={{ fontWeight: 400 }}>
                    {leader.role}
                  </div>
                  <p className="text-[13px] text-[#555555] leading-relaxed">
                    {leader.bio}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="max-w-[1440px] mx-auto px-6 lg:px-12 py-20 lg:py-32">
        <div className="mb-12">
          <Eyebrow>OUR VALUES</Eyebrow>
          <h2 className="text-[36px] lg:text-[42px]" style={{ fontWeight: 300 }}>
            What we stand for
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-8">
          {values.map((value, index) => (
            <div 
              key={value.title}
              className={`py-8 ${index < 2 ? 'border-b border-[#DDE3EC]' : ''}`}
            >
              <h4 className="text-[24px] mb-3" style={{ fontWeight: 600 }}>
                {value.title}
              </h4>
              <p className="text-[15px] text-[#555555] leading-relaxed">
                {value.description}
              </p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
