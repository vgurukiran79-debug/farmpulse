import React, { useState } from 'react';
import { AuthProvider, useAuth } from './context/AuthContext';
import { FarmProvider, useFarm } from './context/FarmContext';
import { Navbar } from './components/layout/Navbar';
import { Sidebar } from './components/layout/Sidebar';
import { MobileNav } from './components/layout/MobileNav';
import { QuickAddModal } from './components/layout/QuickAddModal';
import { AuthModal } from './components/layout/AuthModal';
import { OverviewDashboard } from './components/dashboard/OverviewDashboard';
import { CropModule } from './components/crops/CropModule';
import { LandModule } from './components/land/LandModule';
import { ExpenseModule } from './components/expenses/ExpenseModule';
import { FertilizerModule } from './components/fertilizer/FertilizerModule';
import { IrrigationModule } from './components/irrigation/IrrigationModule';
import { HarvestModule } from './components/harvest/HarvestModule';
import { WorkerModule } from './components/workers/WorkerModule';
import { ProfitLossModule } from './components/profitloss/ProfitLossModule';
import { Crop } from './types';

const MainLayout: React.FC = () => {
  const { activeTab, setActiveTab } = useFarm();
  const { isAuthModalOpen, setShowAuthModal } = useAuth();
  
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [isQuickAddOpen, setIsQuickAddOpen] = useState(false);
  const [quickAddInitialAction, setQuickAddInitialAction] = useState<string>('expense');

  const handleOpenQuickAdd = (actionType?: string) => {
    if (actionType) setQuickAddInitialAction(actionType);
    setIsQuickAddOpen(true);
  };

  const handleOpenHarvestForCrop = (crop: Crop) => {
    setActiveTab('harvest');
  };

  return (
    <div className="min-h-screen bg-stone-50/70 dark:bg-stone-950 text-stone-900 dark:text-stone-100 flex flex-col font-sans transition-colors">
      
      {/* Top Navigation Bar */}
      <Navbar
        onToggleSidebar={() => setIsSidebarOpen(!isSidebarOpen)}
        onOpenQuickAdd={() => handleOpenQuickAdd('expense')}
      />

      {/* Body container */}
      <div className="flex-1 flex overflow-hidden">
        
        {/* Navigation Sidebar */}
        <Sidebar
          isOpen={isSidebarOpen}
          onClose={() => setIsSidebarOpen(false)}
        />

        {/* Dynamic Content View Area */}
        <main className="flex-1 overflow-y-auto px-4 sm:px-6 lg:px-8 py-6 pb-24 lg:pb-12 max-w-7xl mx-auto w-full">
          {activeTab === 'dashboard' && (
            <OverviewDashboard onOpenQuickAdd={handleOpenQuickAdd} />
          )}

          {activeTab === 'crops' && (
            <CropModule onOpenHarvestModalWithCrop={handleOpenHarvestForCrop} />
          )}

          {activeTab === 'land' && (
            <LandModule />
          )}

          {activeTab === 'expenses' && (
            <ExpenseModule />
          )}

          {activeTab === 'fertilizer' && (
            <FertilizerModule />
          )}

          {activeTab === 'irrigation' && (
            <IrrigationModule />
          )}

          {activeTab === 'harvest' && (
            <HarvestModule />
          )}

          {activeTab === 'workers' && (
            <WorkerModule />
          )}

          {activeTab === 'profitloss' && (
            <ProfitLossModule />
          )}
        </main>
      </div>

      {/* Field Mobile Bottom Navigation Bar */}
      <MobileNav
        onOpenQuickAdd={() => handleOpenQuickAdd('expense')}
        onOpenMenu={() => setIsSidebarOpen(true)}
      />

      {/* Global Quick Add Action Modal */}
      <QuickAddModal
        isOpen={isQuickAddOpen}
        onClose={() => setIsQuickAddOpen(false)}
        initialAction={quickAddInitialAction}
      />

      {/* Global Auth & Farm Settings Modal */}
      <AuthModal
        isOpen={isAuthModalOpen}
        onClose={() => setShowAuthModal(false)}
      />

    </div>
  );
};

export default function App() {
  return (
    <AuthProvider>
      <FarmProvider>
        <MainLayout />
      </FarmProvider>
    </AuthProvider>
  );
}
