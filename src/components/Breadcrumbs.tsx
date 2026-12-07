import { ChevronRight, Home } from 'lucide-react';
import { Link } from 'react-router-dom';

export interface BreadcrumbItem {
  label: string;
  to?: string;
}

export function Breadcrumbs({ items }: { items: BreadcrumbItem[] }) {
  return (
    <nav aria-label="Breadcrumb" className="flex flex-wrap items-center gap-1.5 text-xs text-[#4A5952]">
      <Link to="/" className="inline-flex items-center gap-1 hover:text-[#162620] transition-colors">
        <Home className="h-3.5 w-3.5" />
        <span>Home</span>
      </Link>
      {items.map((item, idx) => (
        <span key={item.label + idx} className="inline-flex items-center gap-1.5">
          <ChevronRight className="h-3.5 w-3.5 text-[#9E9687]" />
          {item.to ? (
            <Link to={item.to} className="hover:text-[#162620] transition-colors">
              {item.label}
            </Link>
          ) : (
            <span className="font-medium text-[#162620]">{item.label}</span>
          )}
        </span>
      ))}
    </nav>
  );
}
