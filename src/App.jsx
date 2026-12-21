import { HashRouter, Navigate, Route, Routes } from 'react-router-dom';
import { CampusProvider } from './context/CampusContext';
import LoginSignup from './pages/LoginSignup';
import StudentDashboard from './pages/StudentDashboard';
import AssignmentTracker from './pages/AssignmentTracker';
import NotesSharing from './pages/NotesSharing';
import StudyPartnerFinder from './pages/StudyPartnerFinder';
import DigitalNoticeBoard from './pages/DigitalNoticeBoard';
import AiStudyAssistant from './pages/AiStudyAssistant';

export default function App() {
  return (
    <CampusProvider>
      <HashRouter>
        <Routes>
          <Route path="/" element={<Navigate to="/login" replace />} />
          <Route path="/login" element={<LoginSignup />} />
          <Route path="/dashboard" element={<StudentDashboard />} />
          <Route path="/assignments" element={<AssignmentTracker />} />
          <Route path="/notes" element={<NotesSharing />} />
          <Route path="/study-partners" element={<StudyPartnerFinder />} />
          <Route path="/notices" element={<DigitalNoticeBoard />} />
          <Route path="/ai-assistant" element={<AiStudyAssistant />} />
          <Route path="*" element={<Navigate to="/dashboard" replace />} />
        </Routes>
      </HashRouter>
    </CampusProvider>
  );
}
