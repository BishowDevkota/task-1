import Link from "next/link";
import { ArrowLeft } from "lucide-react";

export default function NotFound() {
  return (
    <div className="min-h-screen bg-cream flex items-center justify-center px-6">
      <div className="text-center animate-slide-up">
        <p className="font-mono text-gold text-xs tracking-[0.3em] uppercase mb-4">
          404
        </p>
        <h1 className="font-display text-6xl md:text-8xl font-light text-ink-900 mb-4">
          Not Found
        </h1>
        <p className="text-ink-500 text-sm max-w-xs mx-auto mb-10">
          The page you&apos;re looking for doesn&apos;t exist or has been moved.
        </p>
        <Link
          href="/"
          className="inline-flex items-center gap-2 bg-ink-950 text-cream px-8 py-3 text-sm font-medium hover:bg-ink-800 transition-colors"
        >
          <ArrowLeft size={14} />
          Back to Home
        </Link>
      </div>
    </div>
  );
}
