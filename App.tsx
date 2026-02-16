
import React, { useState } from 'react';
import Sidebar from './components/Sidebar';
import Header from './components/Header';
import Dashboard from './components/Dashboard';
import SchemaTable from './components/SchemaTable';
import LeadScoring from './components/LeadScoring';
import FormulaSection from './components/FormulaSection';

const App: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'dashboard' | 'ledger' | 'scoring' | 'formulas'>('dashboard');

  return (
    <div className="flex h-screen bg-slate-50 overflow-hidden">
      <Sidebar activeTab={activeTab} setActiveTab={setActiveTab} />
      
      <div className="flex-1 flex flex-col min-w-0">
        <Header activeTab={activeTab} />
        
        <main className="flex-1 overflow-y-auto p-4 md:p-8">
          <div className="max-w-7xl mx-auto space-y-8">
            {activeTab === 'dashboard' && <Dashboard />}
            {activeTab === 'ledger' && <SchemaTable />}
            {activeTab === 'scoring' && <LeadScoring />}
            {activeTab === 'formulas' && <FormulaSection />}
          </div>
        </main>
      </div>
    </div>
  );
};

export default App;
