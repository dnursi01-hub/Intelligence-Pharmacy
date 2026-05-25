import React from 'react';
import { 
  LayoutDashboard, 
  Bot, 
  ListTodo, 
  Warehouse, 
  Scan, 
  Mic, 
  Settings, 
  HelpCircle 
} from 'lucide-react';

interface SidebarProps {
  activeTab: string;
  setActiveTab: (tab: string) => void;
  onLogout: () => void;
}

export default function Sidebar({ activeTab, setActiveTab, onLogout }: SidebarProps) {
  const navItems = [
    { id: 'command_center', label: 'Command Center', icon: LayoutDashboard },
    { id: 'ai_copilot', label: 'AI Copilot', icon: Bot },
    { id: 'queue', label: 'Queue', icon: ListTodo },
    { id: 'inventory', label: 'Inventory', icon: Warehouse },
    { id: 'ocr_processing', label: 'OCR Processing', icon: Scan },
    { id: 'voice_agent', label: 'Voice Agent', icon: Mic },
  ];

  return (
    <aside className="fixed left-0 top-0 h-screen w-[240px] flex flex-col bg-[#e4efff] border-r border-[#dde3ea] z-40 overflow-y-auto font-sans">
      {/* Branding Header */}
      <div className="p-6">
        <h1 className="text-lg font-extrabold text-[#0d47a1] tracking-tight">PharmaCore AI</h1>
        <p className="text-[10px] uppercase tracking-wider font-extrabold text-[#414754] mt-0.5">Clinical Command</p>
      </div>

      {/* Navigation Links */}
      <nav className="flex-1 px-3 space-y-1">
        {navItems.map((item) => {
          const IconComponent = item.icon;
          const isActive = activeTab === item.id;
          return (
            <button
              key={item.id}
              onClick={() => setActiveTab(item.id)}
              className={`w-full flex items-center gap-3 py-3 px-4 rounded-lg transition-all text-left ${
                isActive 
                  ? 'bg-white text-[#005bbf] font-bold shadow-sm border-l-4 border-[#005bbf]' 
                  : 'text-[#414754] hover:bg-white/50 hover:text-[#005bbf]'
              }`}
            >
              <IconComponent className={`w-5 h-5 ${isActive ? 'text-[#005bbf]' : 'text-[#414754]'}`} />
              <span className="text-xs font-semibold">{item.label}</span>
            </button>
          );
        })}
      </nav>

      {/* System Settings & Support footer links */}
      <div className="mt-auto border-t border-[#dde3ea] p-3 space-y-1">
        <button
          onClick={() => setActiveTab('settings')}
          className={`w-full flex items-center gap-3 py-2 px-4 rounded-lg transition-all text-left ${
            activeTab === 'settings' 
              ? 'bg-white text-[#005bbf] font-bold shadow-sm border-l-4 border-[#005bbf]' 
              : 'text-[#414754] hover:bg-white/50 hover:text-[#005bbf]'
          }`}
        >
          <Settings className="w-4.5 h-4.5 text-[#414754]" />
          <span className="text-xs font-semibold">System Settings</span>
        </button>

        <button
          onClick={() => setActiveTab('support')}
          className={`w-full flex items-center gap-3 py-2 px-4 rounded-lg transition-all text-left ${
            activeTab === 'support' 
              ? 'bg-white text-[#005bbf] font-bold shadow-sm border-l-4 border-[#005bbf]' 
              : 'text-[#414754] hover:bg-white/50 hover:text-[#005bbf]'
          }`}
        >
          <HelpCircle className="w-4.5 h-4.5 text-[#414754]" />
          <span className="text-xs font-semibold">Support Center</span>
        </button>

        <div className="pt-2 text-center">
          <button 
            onClick={onLogout}
            className="text-[11px] text-[#e53935] hover:underline font-bold"
          >
            Sign Out
          </button>
        </div>
      </div>
    </aside>
  );
}
