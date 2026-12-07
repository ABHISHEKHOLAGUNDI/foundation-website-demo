import { Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import { PageHead } from '../../components/PageHead';

export function NotFoundPage() {
  return (
    <section className="mx-auto max-w-2xl px-4 py-24 text-center">
      <PageHead title="Page Not Found" />
      <p className="font-mono text-xs uppercase tracking-widest text-[#C2592B]">404</p>
      <h1 className="mt-2 font-serif text-4xl font-semibold text-[#162620]">Page Not Found</h1>
      <p className="mt-3 text-sm text-[#4A5952]">
        The route you visited does not exist in this Phase 1 build. Use the button below to return
        to the Anjandri Foundation homepage.
      </p>
      <Link
        to="/"
        className="mt-7 inline-flex items-center gap-2 rounded-md bg-[#1E4D3B] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#15382A]"
      >
        <ArrowLeft className="h-4 w-4" />
        <span>Return Home</span>
      </Link>
    </section>
  );
}
