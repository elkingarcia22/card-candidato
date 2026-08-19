import { useState } from 'react';
import { ArrowLeftIcon } from './components/ui/LineIcons';
import { Sidebar } from './components/sidebar/Sidebar';
import { VacancyHeader } from './components/vacancy/VacancyHeader';
import { CandidatesTabs } from './components/candidates/CandidatesTabs';
import { CandidatesBoard } from './components/candidates/CandidatesBoard';
import { STAGES, TABS, VACANCY } from './data/vacancy';
import './components/candidates/candidates.css';

export default function App() {
  const [activeTab, setActiveTab] = useState<string>('Candidatos');

  return (
    <div className="shell">
      <Sidebar />

      <main className="shell__main">
        <button type="button" className="back-link">
          <ArrowLeftIcon className="back-link__icon" />
          Volver a vacantes
        </button>

        <div className="vacancy-card">
          <VacancyHeader vacancy={VACANCY} />
          <CandidatesTabs tabs={TABS} activeTab={activeTab} onSelect={setActiveTab} />
          <CandidatesBoard stages={STAGES} />
        </div>
      </main>
    </div>
  );
}
