import { Outlet } from 'react-router-dom';
import { Navbar } from './Navbar';
import { Footer } from './Footer';
import { MobileStickyBar } from './MobileStickyBar';

export function PublicLayout() {
  return (
    <div className="flex min-h-screen flex-col bg-[#FAF8F4] text-[#162620] pb-16 md:pb-0">
      <Navbar />
      <main id="main-content" className="flex-1">
        <Outlet />
      </main>
      <Footer />
      <MobileStickyBar />
    </div>
  );
}
