import React, { useState, useRef, useEffect } from 'react';
import { 
  Sprout, 
  Bell, 
  Plus, 
  Download, 
  Upload, 
  RotateCcw, 
  User, 
  ShieldCheck, 
  Menu, 
  X,
  Droplets,
  FlaskConical,
  AlertCircle
} from 'lucide-react';
import { useFarm } from '../../context/FarmContext';
import { useAuth } from '../../context/AuthContext';

interface NavbarProps {
  onOpenQuickAdd: () => void;
  toggleSidebar: () => void;
  isSidebarOpen: boolean;
}

export const Navbar: React.FC<NavbarProps> = ({
  onOpenQuickAdd,
  toggleSidebar,
  isSidebarOpen
}) => {
  const { 
    userProfile, 
    irrigations, 
    fertilizers, 
    resetToDemoData, 
    exportDataJSON, 
    importDataJSON,
    setActiveTab
  } = useFarm();
  
  const { user, setShowAuthModal } = useAuth();
  const [showAlerts, setShowAlerts] = useState(false);
  const [showSettingsMenu, setShowSettingsMenu] = useState(false);
  const alertsRef = useRef<HTMLDivElement>(null);
  const settingsRef = useRef<HTMLDivElement>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  // Calculate upcoming / active alerts
  const todayStr = new Date().toISOString().split('T')[0];
  const pendingIrrigations = irrigations.filter(i => i.status === 'scheduled' && i.scheduledDate <= todayStr);
  const upcomingFertilizers = fertilizers.filter(f => f.nextApplicationDate && f.nextApplicationDate <= todayStr);
  const totalAlertsCount = pendingIrrigations.length + upcomingFertilizers.length;

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (alertsRef.current && !alertsRef.current.contains(e.target as Node)) {
        setShowAlerts(false);
      }
      if (settingsRef.current && !settingsRef.current.contains(e.target as Node)) {
        setShowSettingsMenu(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (event) => {
        const content = event.target?.result as string;
        if (content) {
          const success = importDataJSON(content);
          if (success) {
            alert('Farm data imported successfully!');
          } else {
            alert('Invalid backup file format.');
          }
        }
      };
      reader.readAsText(file);
    }
  };

  return (
    <header className="sticky top-0 z-40 bg-white/90 dark:bg-stone-900/90 backdrop-blur-md border-b border-stone-200/90 dark:border-stone-800 transition-colors">
      <div className="px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          
          {/* Left: Hamburger & Brand */}
          <div className="flex items-center gap-3">
            <button
              onClick={toggleSidebar}
              className="p-2 text-stone-600 dark:text-stone-300 hover:bg-stone-100 dark:hover:bg-stone-800 rounded-xl transition-colors lg:hidden"
              aria-label="Toggle navigation"
            >
              {isSidebarOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>

            <div 
              onClick={() => setActiveTab('dashboard')} 
              className="flex items-center gap-2.5 cursor-pointer group"
            >
              <div className="p-2 bg-emerald-600 group-hover:bg-emerald-700 text-white rounded-xl shadow-xs transition-colors">
                <Sprout className="w-5 h-5" />
              </div>
              <div>
                <span className="text-base font-bold text-stone-900 dark:text-stone-50 tracking-tight flex items-center gap-1.5">
                  FarmPulse
                  <span className="text-[10px] uppercase font-bold tracking-wider px-1.5 py-0.5 rounded-sm bg-emerald-100 dark:bg-emerald-950 text-emerald-800 dark:text-emerald-300 border border-emerald-200 dark:border-emerald-800">
                    Pro
                  </span>
                </span>
                <p className="text-[11px] font-medium text-stone-500 dark:text-stone-400 hidden sm:block truncate max-w-[200px]">
                  {userProfile.farmName}
                </p>
              </div>
            </div>
          </div>

          {/* Right Controls */}
          <div className="flex items-center gap-2 sm:gap-3">
            
            {/* Quick Action Button */}
            <button
              onClick={onOpenQuickAdd}
              className="flex items-center gap-1.5 px-3 sm:px-4 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 active:bg-emerald-800 text-white text-xs sm:text-sm font-semibold shadow-xs transition-all hover:scale-[1.02]"
            >
              <Plus className="w-4 h-4" />
              <span className="hidden xs:inline">Log Action</span>
            </button>

            {/* Farm Alerts Notification Bell */}
            <div className="relative" ref={alertsRef}>
              <button
                onClick={() => setShowAlerts(!showAlerts)}
                className="p-2 text-stone-600 dark:text-stone-300 hover:bg-stone-100 dark:hover:bg-stone-800 rounded-xl relative transition-colors"
                aria-label="Farm Alerts"
              >
                <Bell className="w-5 h-5" />
                {totalAlertsCount > 0 && (
                  <span className="absolute top-1 right-1 w-4 h-4 bg-amber-500 text-white text-[10px] font-bold rounded-full flex items-center justify-center ring-2 ring-white dark:ring-stone-900">
                    {totalAlertsCount}
                  </span>
                )}
              </button>

              {/* Alerts Dropdown */}
              {showAlerts && (
                <div className="absolute right-0 mt-2 w-80 sm:w-96 bg-white dark:bg-stone-900 border border-stone-200 dark:border-stone-800 rounded-2xl shadow-xl py-3 z-50 animate-in fade-in zoom-in-95 duration-150">
                  <div className="px-4 pb-2.5 border-b border-stone-100 dark:border-stone-800 flex items-center justify-between">
                    <span className="text-xs font-semibold uppercase tracking-wider text-stone-500 dark:text-stone-400">
                      Field Alerts & Reminders
                    </span>
                    <span className="text-xs px-2 py-0.5 rounded-full bg-emerald-50 text-emerald-700 dark:bg-emerald-950 dark:text-emerald-300 font-medium">
                      {totalAlertsCount} Active
                    </span>
                  </div>

                  <div className="max-h-72 overflow-y-auto divide-y divide-stone-100 dark:divide-stone-800">
                    {totalAlertsCount === 0 ? (
                      <div className="py-6 text-center text-xs text-stone-500 dark:text-stone-400">
                        <ShieldCheck className="w-6 h-6 mx-auto mb-1.5 text-emerald-600" />
                        All scheduled field tasks are up to date!
                      </div>
                    ) : (
                      <>
                        {pendingIrrigations.map(item => (
                          <div 
                            key={item.id} 
                            onClick={() => { setActiveTab('irrigation'); setShowAlerts(false); }}
                            className="p-3 hover:bg-stone-50 dark:hover:bg-stone-800 cursor-pointer flex items-start gap-3 transition-colors"
                          >
                            <div className="p-2 rounded-lg bg-sky-50 text-sky-600 dark:bg-sky-950 dark:text-sky-400 shrink-0">
                              <Droplets className="w-4 h-4" />
                            </div>
                            <div className="flex-1 text-xs">
                              <p className="font-semibold text-stone-900 dark:text-stone-100">
                                Irrigation Run Due
                              </p>
                              <p className="text-stone-500 dark:text-stone-400 mt-0.5">
                                {item.frequency} soak ({item.durationMinutes} mins) scheduled for {item.scheduledDate}
                              </p>
                            </div>
                          </div>
                        ))}

                        {upcomingFertilizers.map(item => (
                          <div 
                            key={item.id} 
                            onClick={() => { setActiveTab('fertilizer'); setShowAlerts(false); }}
                            className="p-3 hover:bg-stone-50 dark:hover:bg-stone-800 cursor-pointer flex items-start gap-3 transition-colors"
                          >
                            <div className="p-2 rounded-lg bg-purple-50 text-purple-600 dark:bg-purple-950 dark:text-purple-400 shrink-0">
                              <FlaskConical className="w-4 h-4" />
                            </div>
                            <div className="flex-1 text-xs">
                              <p className="font-semibold text-stone-900 dark:text-stone-100">
                                Next Application Due: {item.name}
                              </p>
                              <p className="text-stone-500 dark:text-stone-400 mt-0.5">
                                Scheduled treatment on {item.nextApplicationDate}
                              </p>
                            </div>
                          </div>
                        ))}
                      </>
                    )}
                  </div>
                </div>
              )}
            </div>

            {/* Farm Settings / Profile Dropdown */}
            <div className="relative" ref={settingsRef}>
              <button
                onClick={() => setShowSettingsMenu(!showSettingsMenu)}
                className="flex items-center gap-2 p-1.5 hover:bg-stone-100 dark:hover:bg-stone-800 rounded-xl transition-colors"
                aria-label="User profile and settings"
              >
                {userProfile.avatar ? (
                  <img
                    src={userProfile.avatar}
                    alt={userProfile.name}
                    className="w-7 h-7 rounded-full object-cover ring-1 ring-emerald-500/40"
                  />
                ) : (
                  <div className="w-7 h-7 rounded-full bg-emerald-600 text-white flex items-center justify-center text-xs font-bold">
                    {userProfile.name.charAt(0)}
                  </div>
                )}
                <span className="text-xs font-medium text-stone-700 dark:text-stone-300 hidden md:block max-w-[120px] truncate">
                  {userProfile.name}
                </span>
              </button>

              {showSettingsMenu && (
                <div className="absolute right-0 mt-2 w-64 bg-white dark:bg-stone-900 border border-stone-200 dark:border-stone-800 rounded-2xl shadow-xl py-2 z-50 animate-in fade-in zoom-in-95 duration-150">
                  <div className="px-4 py-2 border-b border-stone-100 dark:border-stone-800">
                    <p className="text-xs font-semibold text-stone-900 dark:text-stone-100 truncate">{userProfile.name}</p>
                    <p className="text-[11px] text-stone-500 dark:text-stone-400 truncate">{userProfile.email}</p>
                    <div className="mt-1.5 inline-flex items-center gap-1 text-[10px] font-medium px-2 py-0.5 rounded-full bg-stone-100 dark:bg-stone-800 text-stone-600 dark:text-stone-300">
                      <span>Farm Currency: {userProfile.currencySymbol}</span>
                    </div>
                  </div>

                  <div className="py-1">
                    <button
                      onClick={() => {
                        setShowSettingsMenu(false);
                        setShowAuthModal(true);
                      }}
                      className="w-full px-4 py-2 text-left text-xs text-stone-700 dark:text-stone-300 hover:bg-stone-50 dark:hover:bg-stone-800 flex items-center gap-2.5"
                    >
                      <User className="w-4 h-4 text-stone-400" />
                      <span>Farm Profile & Preferences</span>
                    </button>

                    <button
                      onClick={() => {
                        exportDataJSON();
                        setShowSettingsMenu(false);
                      }}
                      className="w-full px-4 py-2 text-left text-xs text-stone-700 dark:text-stone-300 hover:bg-stone-50 dark:hover:bg-stone-800 flex items-center gap-2.5"
                    >
                      <Download className="w-4 h-4 text-stone-400" />
                      <span>Export Backup (.JSON)</span>
                    </button>

                    <label className="w-full px-4 py-2 text-left text-xs text-stone-700 dark:text-stone-300 hover:bg-stone-50 dark:hover:bg-stone-800 flex items-center gap-2.5 cursor-pointer">
                      <Upload className="w-4 h-4 text-stone-400" />
                      <span>Import Farm Backup</span>
                      <input
                        type="file"
                        ref={fileInputRef}
                        accept=".json"
                        onChange={handleFileUpload}
                        className="hidden"
                      />
                    </label>

                    <div className="border-t border-stone-100 dark:border-stone-800 my-1" />

                    <button
                      onClick={() => {
                        if (confirm("Reset all farm entries to default demo data?")) {
                          resetToDemoData();
                        }
                        setShowSettingsMenu(false);
                      }}
                      className="w-full px-4 py-2 text-left text-xs text-amber-600 dark:text-amber-400 hover:bg-amber-50 dark:hover:bg-amber-950/40 flex items-center gap-2.5"
                    >
                      <RotateCcw className="w-4 h-4" />
                      <span>Reset to Sample Farm Data</span>
                    </button>
                  </div>
                </div>
              )}
            </div>

          </div>

        </div>
      </div>
    </header>
  );
};
