import { Button } from '../components/Button';

export function NotFoundPage() {
  return (
    <div className="min-h-[70vh] flex items-center justify-center bg-[#F5F6F8] px-6">
      <div className="text-center max-w-2xl">
        <div className="text-[120px] text-[#0E2D5B] mb-4" style={{ fontWeight: 200, lineHeight: 1 }}>
          404
        </div>
        <h1 className="text-[36px] lg:text-[48px] mb-4" style={{ fontWeight: 300 }}>
          Page not found
        </h1>
        <p className="text-[16px] text-[#555555] mb-8 leading-relaxed">
          The page you're looking for doesn't exist or has been moved.
        </p>
        <Button variant="gold" href="/">
          Return to homepage
        </Button>
      </div>
    </div>
  );
}
