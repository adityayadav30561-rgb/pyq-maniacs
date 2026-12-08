import { Route, Routes, Navigate } from 'react-router-dom';
import Layout from './components/Layout';
import Home from './pages/Home';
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
import HomeLab from './pages/home/HomeLab';

export default function App() {
  return (
    <Routes>
      <Route index element={<Home />} />
      <Route path="lab/home" element={<HomeLab />} />
      <Route element={<Layout />}>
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
