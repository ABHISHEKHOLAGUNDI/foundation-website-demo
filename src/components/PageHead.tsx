import { useEffect } from 'react';

interface PageHeadProps {
  title: string;
  description?: string;
}

/**
 * Sets document title and meta description cleanly per route for SEO & accessibility.
 */
export function PageHead({ title, description }: PageHeadProps) {
  useEffect(() => {
    document.title = `${title} | Anjandri Foundation`;
    if (description) {
      let meta = document.querySelector('meta[name="description"]');
      if (!meta) {
        meta = document.createElement('meta');
        meta.setAttribute('name', 'description');
        document.head.appendChild(meta);
      }
      meta.setAttribute('content', description);
    }
    window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
  }, [title, description]);

  return null;
}
