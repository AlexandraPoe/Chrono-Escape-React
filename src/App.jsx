import React from 'react';
import { Routes, Route } from 'react-router-dom';
import Layout from './components/Layout/Layout';
import HomePage from './pages/HomePage';
import ExplorationsPage from './pages/ExplorationsPage';
import DebateSimulationPage from './pages/DebateSimulationPage';
import HistoricalLensPage from './pages/HistoricalLensPage';
import PatternIdentificationPage from './pages/PatternIdentificationPage';
import TimelinePage from './pages/TimelinePage';
import ComparativeAnalysisPage from './pages/ComparativeAnalysisPage';
import ProfilePage from './pages/ProfilePage';
function App() {
  return (
    <Routes>
      <Route path="/" element={<Layout />}>
        <Route index element={<HomePage />} />
        <Route path="explorations" element={<ExplorationsPage />} />
        <Route path="debate-simulations" element={<DebateSimulationPage />} />
        <Route path="historical-lens" element={<HistoricalLensPage />} />
        <Route path="pattern-identification" element={<PatternIdentificationPage />} />
        <Route path="timeline" element={<TimelinePage />} />
        <Route path="comparative-analysis" element={<ComparativeAnalysisPage />} />
        <Route path="profile" element={<ProfilePage />} />
      </Route>
    </Routes>
  );
}

export default App;
