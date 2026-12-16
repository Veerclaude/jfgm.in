import { useEffect, useState } from 'react';
import { BrowserRouter, Navigate, Route, Routes, useLocation } from 'react-router-dom';
import { LanguageProvider } from './context/LanguageContext';
import Header from './components/Header';
import Navbar from './components/Navbar';
import QuotesCarousel from './components/QuotesCarousel';
import Footer from './components/Footer';
import SearchModal from './components/SearchModal';

import Home from './pages/Home';
import CollegeProfilePage, { ManagementPage, ObjectivesPage } from './pages/About';
import History from './pages/History';
import VisionMission from './pages/VisionMission';
import PrincipalMessagePage, {
  AdministrativeStaffPage,
  DirectorMessagePage,
  GoverningBodyPage,
  ManagerMessagePage,
} from './pages/Administration';
import CoursesPage, {
  DepartmentsPage,
  FacultyPage,
} from './pages/Academics';
import DepartmentDetail from './pages/DepartmentDetail';
import AdmissionProcessPage, {
  AdmissionEnquiryPage,
  EligibilityPage,
  FeeStructurePage,
} from './pages/Admission';
import {
  CareerGuidancePage,
  DigiShaktiPage,
  ExaminationPage,
  ResultsPage,
  ScholarshipPage,
} from './pages/StudentCorner';
import LibraryPage, {
  ClassroomsPage,
  LaboratoriesPage,
  SportsPage,
} from './pages/Facilities';
import { IqacPage, NaacPage } from './pages/QualityPages';
import Gallery from './pages/Gallery';
import Contact from './pages/Contact';
import NotFound from './pages/NotFound';

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [pathname]);
  return null;
}

function AppShell() {
  const { pathname } = useLocation();
  const [searchOpen, setSearchOpen] = useState(false);
  const [navAnimationNonce, setNavAnimationNonce] = useState(0);

  return (
    <div style={{ display: 'flex', flexDirection: 'column', minHeight: '100vh' }}>
      <ScrollToTop />
      <Header onOpenSearch={() => setSearchOpen(true)} />
      <Navbar
        onOpenSearch={() => setSearchOpen(true)}
        onNavigateSection={() => setNavAnimationNonce((prev) => prev + 1)}
      />

      <main id="main-content" style={{ flex: 1 }}>
        <div key={`${pathname}-${navAnimationNonce}`} className="route-stage">
          <Routes>
          <Route path="/" element={<Home />} />

          {/* About Us */}
          <Route path="/about" element={<CollegeProfilePage />} />
          <Route path="/about/history" element={<History />} />
          <Route path="/about/vision-mission" element={<VisionMission />} />
          <Route path="/about/objectives" element={<ObjectivesPage />} />
          <Route path="/about/management" element={<ManagementPage />} />

          {/* Administration */}
          <Route
            path="/administration"
            element={<Navigate to="/administration/principal-message" replace />}
          />
          <Route path="/administration/principal-message" element={<PrincipalMessagePage />} />
          <Route path="/administration/director-message" element={<DirectorMessagePage />} />
          <Route path="/administration/manager-message" element={<ManagerMessagePage />} />
          <Route path="/administration/governing-body" element={<GoverningBodyPage />} />
          <Route path="/administration/staff" element={<AdministrativeStaffPage />} />

          {/* Academics */}
          <Route path="/academics" element={<Navigate to="/academics/courses" replace />} />
          <Route path="/academics/courses" element={<CoursesPage />} />
          <Route path="/academics/departments" element={<DepartmentsPage />} />
          <Route path="/academics/departments/:slug" element={<DepartmentDetail />} />
          <Route path="/academics/faculty" element={<FacultyPage />} />

          {/* Admission */}
          <Route path="/admission" element={<Navigate to="/admission/process" replace />} />
          <Route path="/admission/process" element={<AdmissionProcessPage />} />
          <Route path="/admission/eligibility" element={<EligibilityPage />} />
          <Route path="/admission/fees" element={<FeeStructurePage />} />
          <Route path="/admission/enquiry" element={<AdmissionEnquiryPage />} />

          {/* Student Corner */}
          <Route
            path="/student-corner"
            element={<Navigate to="/student-corner/examination" replace />}
          />
          <Route path="/student-corner/examination" element={<ExaminationPage />} />
          <Route path="/student-corner/results" element={<ResultsPage />} />
          <Route path="/student-corner/scholarship" element={<ScholarshipPage />} />
          <Route path="/student-corner/digishakti" element={<DigiShaktiPage />} />
          <Route path="/student-corner/career-guidance" element={<CareerGuidancePage />} />

          {/* Facilities */}
          <Route path="/facilities" element={<Navigate to="/facilities/library" replace />} />
          <Route path="/facilities/library" element={<LibraryPage />} />
          <Route path="/facilities/laboratories" element={<LaboratoriesPage />} />
          <Route path="/facilities/classrooms" element={<ClassroomsPage />} />
          <Route path="/facilities/sports" element={<SportsPage />} />

          {/* Quality, Gallery & Contact */}
          <Route path="/iqac" element={<IqacPage />} />
          <Route path="/naac" element={<NaacPage />} />
          <Route path="/gallery" element={<Gallery />} />
          <Route path="/contact" element={<Contact />} />

          {/* 404 */}
          <Route path="*" element={<NotFound />} />
        </Routes>
        </div>
      </main>

      <QuotesCarousel />
      <Footer />
      <SearchModal isOpen={searchOpen} onClose={() => setSearchOpen(false)} />
    </div>
  );
}

export default function App() {
  return (
    <LanguageProvider>
      <BrowserRouter>
        <AppShell />
      </BrowserRouter>
    </LanguageProvider>
  );
}
