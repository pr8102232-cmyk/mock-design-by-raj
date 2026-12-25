import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';
import Layout from './components/Layout';
import HomePage from './pages/HomePage';
import StudioPage from './pages/StudioPage';
import AboutPage from './pages/AboutPage';
import WorkInProgressPage from './pages/WorkInProgressPage';
import VirtualDesignPage from './pages/VirtualDesignPage';
import InquiryPage from './pages/InquiryPage';
import PrivacyPolicyPage from './pages/PrivacyPolicyPage';
import TermsPage from './pages/TermsPage';

export default function App() {
  return (
    <BrowserRouter basename={import.meta.env.BASE_URL}>
      <Routes>
        <Route element={<Layout />}>
          <Route index element={<HomePage />} />
          <Route path="/about" element={<AboutPage />} />
          <Route path="/studio" element={<StudioPage />} />
          <Route path="/work-in-progress" element={<WorkInProgressPage />} />
          <Route path="/virtual-design" element={<VirtualDesignPage />} />
          <Route path="/inquire" element={<InquiryPage />} />
          <Route path="/privacy-policy" element={<PrivacyPolicyPage />} />
          <Route path="/terms-of-service" element={<TermsPage />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}
