import { Route, Routes, Navigate } from 'react-router-dom';
import Layout from './components/Layout';
import Landing from './pages/Landing';
import Enlist from './pages/Enlist';
import HQ from './pages/HQ';
import Pyq from './pages/Pyq';
import Practice from './pages/Practice';
import Tests from './pages/Tests';
import Exam from './pages/Exam';
import Debrief from './pages/Debrief';
import Duel from './pages/Duel';
import Squad from './pages/Squad';
import Ranks from './pages/Ranks';
import Library from './pages/Library';
import Lab from './pages/Lab';

export default function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route index element={<Landing />} />
        <Route path="enlist" element={<Enlist />} />
        <Route path="hq" element={<HQ />} />
        <Route path="pyq" element={<Pyq />} />
        <Route path="pyq/practice" element={<Practice />} />
        <Route path="tests" element={<Tests />} />
        <Route path="test/:id" element={<Exam />} />
        <Route path="debrief/:id" element={<Debrief />} />
        <Route path="duel" element={<Duel />} />
        <Route path="squad" element={<Squad />} />
        <Route path="ranks" element={<Ranks />} />
        <Route path="library" element={<Library />} />
        <Route path="lab" element={<Lab />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Route>
    </Routes>
  );
}
