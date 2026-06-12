import { Routes, Route } from 'react-router-dom';
import { Background } from './components/Background';
import { StoreProvider, useStore } from './store/StoreContext';
import { ProfileProvider, useProfile } from './store/ProfileContext';
import { StudyStatsProvider } from './store/StudyStatsContext';
import { ProfileSelectPage } from './pages/ProfileSelectPage';
import { HomePage } from './pages/HomePage';
import { SectionPage } from './pages/SectionPage';
import { SubsectionPage } from './pages/SubsectionPage';
import { StudySetupPage } from './pages/StudySetupPage';
import { StudySessionPage } from './pages/StudySessionPage';
import { SmartStudySetupPage } from './pages/SmartStudySetupPage';
import { SmartStudySessionPage } from './pages/SmartStudySessionPage';
import './App.css';

function AppRoutes() {
  const store = useStore();
  const { profile } = useProfile();

  if (!store.ready) {
    return (
      <div className="app-loading">
        <div className="app-loading__spinner" />
        <p className="app-loading__text">Loading your flashcards…</p>
      </div>
    );
  }

  if (!profile) {
    return <ProfileSelectPage />;
  }

  return (
    <StudyStatsProvider>
      <Routes>
        <Route path="/" element={<HomePage store={store} />} />
        <Route path="/section/:sectionId" element={<SectionPage store={store} />} />
        <Route
          path="/section/:sectionId/subsection/:subsectionId"
          element={<SubsectionPage store={store} />}
        />
        <Route path="/study" element={<StudySetupPage store={store} />} />
        <Route path="/study/session" element={<StudySessionPage store={store} />} />
        <Route path="/study/smart" element={<SmartStudySetupPage store={store} />} />
        <Route path="/study/smart/session" element={<SmartStudySessionPage store={store} />} />
      </Routes>
    </StudyStatsProvider>
  );
}

export function App() {
  return (
    <>
      <Background />
      <StoreProvider>
        <ProfileProvider>
          <AppRoutes />
        </ProfileProvider>
      </StoreProvider>
    </>
  );
}
