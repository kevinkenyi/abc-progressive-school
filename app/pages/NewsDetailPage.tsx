import { useParams, Link } from 'react-router';
import { Eyebrow } from '../components/Eyebrow';
import { Button } from '../components/Button';
import { ArrowLeft } from 'lucide-react';
import newsData from '../data/news.json';

export function NewsDetailPage() {
  const { slug } = useParams();
  const article = newsData.find(item => item.slug === slug);

  if (!article) {
    return (
      <div className="min-h-[60vh] flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-[36px] mb-4" style={{ fontWeight: 300 }}>
            Article not found
          </h1>
          <Link to="/news" className="text-[#1A5CB8] hover:underline">
            ← Back to news
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div>
      {/* Article Header */}
      <section className="bg-[#F5F6F8] border-b border-[#DDE3EC]">
        <div className="max-w-[1440px] mx-auto px-6 lg:px-12 py-20 lg:py-32">
          <Link 
            to="/news"
            className="inline-flex items-center gap-2 text-[14px] text-[#1A5CB8] hover:underline mb-8"
          >
            <ArrowLeft size={16} />
            Back to all news
          </Link>
          
          <div className="max-w-3xl">
            <Eyebrow>{article.date}</Eyebrow>
            <h1 className="text-[48px] lg:text-[64px] mb-6" style={{ fontWeight: 300, lineHeight: 1.1 }}>
              {article.title}
            </h1>
          </div>
        </div>
      </section>

      {/* Article Content */}
      <section className="max-w-[1440px] mx-auto px-6 lg:px-12 py-20 lg:py-32">
        <div className="max-w-3xl">
          <div className="prose prose-lg">
            {article.content.split('\n\n').map((paragraph, index) => (
              <p 
                key={index}
                className="text-[16px] text-[#1a1a1a] leading-relaxed mb-6"
              >
                {paragraph}
              </p>
            ))}
          </div>

          <div className="mt-12 pt-8 border-t border-[#DDE3EC]">
            <Link 
              to="/news"
              className="inline-flex items-center gap-2 text-[14px] text-[#1A5CB8] hover:underline"
            >
              <ArrowLeft size={16} />
              Back to all news
            </Link>
          </div>
        </div>
      </section>

      {/* Related CTA */}
      <section className="bg-[#0E2D5B] text-white">
        <div className="max-w-[1440px] mx-auto px-6 lg:px-12 py-16 lg:py-20">
          <div className="max-w-3xl mx-auto text-center">
            <h3 className="text-[32px] lg:text-[36px] mb-4" style={{ fontWeight: 300 }}>
              Interested in joining our community?
            </h3>
            <p className="text-[16px] text-[#E8F1FB] mb-8">
              Learn more about admissions and how to enroll your child at ABC Progressive.
            </p>
            <Button variant="gold" href="/admissions">
              View admissions info
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
}
