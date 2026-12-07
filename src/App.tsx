import { Suspense, lazy } from 'react';
import { BrowserRouter, Route, Routes } from 'react-router-dom';
import { ReviewModeProvider } from './components/ReviewModeContext';
import { DemoStateProvider } from './components/DemoStateContext';
import { PublicLayout } from './components/PublicLayout';
import { HomePage } from './pages/public/HomePage';
import { AboutPage } from './pages/public/AboutPage';
import { HistoryPage } from './pages/public/HistoryPage';
import { MissionVisionPage } from './pages/public/MissionVisionPage';
import { LeadershipPage } from './pages/public/LeadershipPage';
import { ProgrammesPage } from './pages/public/ProgrammesPage';
import { ProgrammeDetailPage } from './pages/public/ProgrammeDetailPage';
import { ImpactPage } from './pages/public/ImpactPage';
import { StoriesPage } from './pages/public/StoriesPage';
import { GalleryPage } from './pages/public/GalleryPage';
import { CsrPage } from './pages/public/CsrPage';
import { VolunteerPage } from './pages/public/VolunteerPage';
import { CampaignsPage } from './pages/public/CampaignsPage';
import { DonatePage } from './pages/public/DonatePage';
import { NewsPage } from './pages/public/NewsPage';
import { AwardsPage } from './pages/public/AwardsPage';
import { TransparencyPage } from './pages/public/TransparencyPage';
import { ContactPage } from './pages/public/ContactPage';
import { PrivacyPolicyPage } from './pages/public/PrivacyPolicyPage';
import { TermsPage } from './pages/public/TermsPage';
import { RefundPolicyPage } from './pages/public/RefundPolicyPage';
import { NotFoundPage } from './pages/public/NotFoundPage';

const AdminDashboardPage = lazy(() =>
  import('./pages/admin/AdminDashboardPage').then((m) => ({ default: m.AdminDashboardPage }))
);

export function App() {
  return (
    <ReviewModeProvider>
      <DemoStateProvider>
        <BrowserRouter>
      <Suspense
        fallback={
          <div className="flex min-h-screen items-center justify-center bg-[#FAF8F4] text-sm text-[#4A5952]">
            Loading Anjandri Foundation…
          </div>
        }
      >
        <Routes>
          {/* Separate Admin Preview Interface */}
          <Route path="/admin" element={<AdminDashboardPage />} />

          {/* Public Website Routes */}
          <Route element={<PublicLayout />}>
            <Route path="/" element={<HomePage />} />
            <Route path="/about" element={<AboutPage />} />
            <Route path="/history" element={<HistoryPage />} />
            <Route path="/mission-vision" element={<MissionVisionPage />} />
            <Route path="/leadership" element={<LeadershipPage />} />
            <Route path="/programmes" element={<ProgrammesPage />} />
            <Route path="/programmes/:slug" element={<ProgrammeDetailPage />} />
            <Route path="/impact" element={<ImpactPage />} />
            <Route path="/stories" element={<StoriesPage />} />
            <Route path="/gallery" element={<GalleryPage />} />
            <Route path="/csr" element={<CsrPage />} />
            <Route path="/volunteer" element={<VolunteerPage />} />
            <Route path="/campaigns" element={<CampaignsPage />} />
            <Route path="/donate" element={<DonatePage />} />
            <Route path="/news" element={<NewsPage />} />
            <Route path="/awards" element={<AwardsPage />} />
            <Route path="/transparency" element={<TransparencyPage />} />
            <Route path="/contact" element={<ContactPage />} />
            <Route path="/privacy-policy" element={<PrivacyPolicyPage />} />
            <Route path="/terms" element={<TermsPage />} />
            <Route path="/refund-policy" element={<RefundPolicyPage />} />
            <Route path="*" element={<NotFoundPage />} />
          </Route>
        </Routes>
      </Suspense>
    </BrowserRouter>
      </DemoStateProvider>
    </ReviewModeProvider>
  );
}

export default App;
