import React, { useState, useEffect } from 'react';
import { Search, Server, Shield, Bell, Bolt } from 'lucide-react';

interface HeaderProps {
  title: string;
  searchQuery: string;
  setSearchQuery: (query: string) => void;
  onQuickSearch: (term: string) => void;
}

export default function Header({ title, searchQuery, setSearchQuery, onQuickSearch }: HeaderProps) {
  const [currentTime, setCurrentTime] = useState<string>('');

  useEffect(() => {
    const updateTime = () => {
      const now = new Date();
      setCurrentTime(now.toUTCString().replace('GMT', 'UTC'));
    };
    updateTime();
    const interval = setInterval(updateTime, 60000);
    return () => clearInterval(interval);
  }, []);

  const handleSearchChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const val = e.target.value;
    setSearchQuery(val);
    onQuickSearch(val);
  };

  return (
    <header className="fixed top-0 right-0 w-[calc(100%-240px)] h-16 bg-white border-b border-[#dde3ea] flex justify-between items-center px-6 z-30 shadow-sm font-sans">
      {/* Search and Title */}
      <div className="flex items-center gap-4">
        <h2 className="text-lg font-bold text-[#0d47a1] shrink-0 tracking-tight">{title}</h2>
        <div className="h-6 w-[1px] bg-[#dde3ea]"></div>
        
        {/* Search input bar */}
        <div className="flex items-center gap-2 bg-[#f0f4f8] px-3 py-1.5 rounded-lg border border-[#dde3ea]">
          <Search className="w-4 h-4 text-[#1a73e8]" />
          <input
            type="text"
            value={searchQuery}
            onChange={handleSearchChange}
            placeholder="Search prescribing, patient, or drug..."
            className="bg-transparent border-none focus:outline-none text-xs w-64 text-[#101c29]"
          />
        </div>
      </div>

      {/* Right widgets */}
      <div className="flex items-center gap-5">
        {/* Real-time UTC clock */}
        <span className="hidden md:inline font-mono text-[11px] text-[#414754] bg-[#dde9fb] px-2.5 py-1 rounded-md font-semibold">
          {currentTime || '2026-05-23 14:10 UTC'}
        </span>

        {/* Secure icons */}
        <div className="flex items-center gap-3.5 text-[#414754]">
          <Shield className="w-4.5 h-4.5 cursor-pointer hover:text-[#005bbf] transition-colors" title="HIPAA Encryption Enabled" />
          <Server className="w-4.5 h-4.5 cursor-pointer hover:text-[#005bbf] transition-colors" title="Oracle Security Status" />
          <div className="relative">
            <Bell className="w-4.5 h-4.5 cursor-pointer hover:text-[#005bbf] transition-colors" />
            <span className="absolute -top-1 -right-1 w-2.5 h-2.5 bg-[#e53935] border-2 border-white rounded-full"></span>
          </div>
        </div>

        {/* Active AI Agent Trigger Button */}
        <button className="bg-[#1a73e8] hover:bg-[#1a73e8]/90 text-white font-bold text-[11px] py-1.5 px-3 rounded-lg flex items-center gap-1.5 shadow-sm shadow-[#1a73e8]/20 transition-all cursor-pointer animate-pulse">
          <Bolt className="w-3.5 h-3.5 fill-current text-white" />
          AI Agent Active
        </button>

        {/* User Profile info */}
        <div className="flex items-center gap-2.5">
          <div className="text-right hidden sm:block">
            <p className="text-[11px] font-bold text-[#101c29]">Dr. Sarah Chen</p>
            <p className="text-[9px] uppercase tracking-wider font-extrabold text-[#414755]">Lead Pharmacist</p>
          </div>
          <img
            src="https://lh3.googleusercontent.com/aida-public/AB6AXuD0cDMuEejlmwYUuT3YjDq1gU0IGOQb3BaxdKZxm_L2bGbIpmTqvxnAP1iwTH1KmTUS8AM_aPsWC7MpEtZpXIubGJVjbAzzoHgnfMmTaRtfs8cY3vgD4hCUGQjulu8p2p1hN3M7P1hhIWsiQOgDwOsPuM2W9wfH2RAXHuXgIlk6Y8j44sxJzZIWfWEwYyDVjCE-tOILzYZ34s1rdXwT5ZC6t_tBKtKjkHSdrEqgI37m1ROfPUjZK_0Xm4icPWuj_CwXJEzg6ltx1xg"
            alt="Pharmacist Profile Avatar"
            className="w-9 h-9 rounded-full border border-[#dde3ea] object-cover"
            referrerPolicy="no-referrer"
          />
        </div>
      </div>
    </header>
  );
}
