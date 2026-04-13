import { Link } from 'react-router';
import { Eyebrow } from '../components/Eyebrow';
import newsData from '../data/news.json';

export function NewsPage() {
  return (
    <div>
      {/* Intro Hero */}
      <section className="bg-[#F5F6F8] border-b border-[#DDE3EC]">
        <div className="max-w-[1440px] mx-auto px-6 lg:px-12 py-20 lg:py-32">
          <div className="max-w-4xl">
            <Eyebrow>NEWS & UPDATES</Eyebrow>
            <h1 className="text-[48px] lg:text-[72px] mb-8" style={{ fontWeight: 300, lineHeight: 1.1 }}>
              Latest from the <span style={{ fontWeight: 600 }}>school</span>
            </h1>
            <p className="text-[18px] text-[#555555] leading-relaxed max-w-2xl">
              Stay informed about school events, announcements, and community news.
            </p>
          </div>
        </div>
      </section>

      {/* News List */}
      <section className="max-w-[1440px] mx-auto px-6 lg:px-12 py-20 lg:py-32">
        <div className="space-y-12">
          {newsData.map((item) => (
            <article 
              key={item.slug}
              className="border-b border-[#DDE3EC] pb-12 last:border-b-0"
            >
              <Eyebrow>{item.date}</Eyebrow>
              <h2 className="text-[32px] lg:text-[42px] mb-4" style={{ fontWeight: 300, lineHeight: 1.2 }}>
                <Link 
                  to={`/news/${item.slug}`}
                  className="hover:text-[#1A5CB8] transition-colors"
                >
                  {item.title}
                </Link>
              </h2>
              <p className="text-[16px] text-[#555555] leading-relaxed mb-6 max-w-3xl">
                {item.excerpt}
              </p>
              <Link 
                to={`/news/${item.slug}`}
                className="text-[14px] text-[#1A5CB8] hover:underline"
                style={{ fontWeight: 600 }}
              >
                Read full article →
              </Link>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
}
