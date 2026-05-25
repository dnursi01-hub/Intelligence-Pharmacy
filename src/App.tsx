import React, { useState } from 'react';
import Sidebar from './components/Sidebar';
import Header from './components/Header';
import LoginScreen from './components/LoginScreen';
import DashboardView from './components/DashboardView';
import VoiceAgentView from './components/VoiceAgentView';
import PrescriptionReviewView from './components/PrescriptionReviewView';
import InventoryView from './components/InventoryView';
import OCRProcessingView from './components/OCRProcessingView';
import RBACView from './components/RBACView';
import SupportView from './components/SupportView';
import { initialQueueEntries } from './data';
import { QueueEntry } from './types';
import { Sliders, ShieldCheck, HeartPulse, FileText } from 'lucide-react';

export default function App() {
  const [isLoggedIn, setIsLoggedIn] = useState<boolean>(false);
  const [activeTab, setActiveTab] = useState<string>('command_center');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [selectedRxId, setSelectedRxId] = useState<string>('RX-8842');
  const [queueList, setQueueList] = useState<QueueEntry[]>(initialQueueEntries);

  // Settings mock states
  const [useSpeechSynth, setUseSpeechSynth] = useState(true);
  const [preferredModel, setPreferredModel] = useState('Gemini 2.5 Pro');
  const [encryptionStandard, setEncryptionStandard] = useState('AES-256 GCM');

  const getTitleForTab = (tab: string) => {
    switch (tab) {
      case 'command_center':
        return 'Clinical Command Center';
      case 'ai_copilot':
        return 'AI Clinical Copilot Review';
      case 'queue':
        return 'Prescription Queue';
      case 'inventory':
        return 'Drug Inventory Management';
      case 'ocr_processing':
        return 'OCR Transcription Hub';
      case 'voice_agent':
        return 'Voice Agent Monitoring';
      case 'settings':
        return 'AI Security & System Settings';
      case 'support':
        return 'Help Center & Liaison Support';
      default:
        return 'PharmaCore Management';
    }
  };

  // Search filter across the app
  const handleQuickSearch = (term: string) => {
    if (!term.trim()) {
      setQueueList(initialQueueEntries);
      return;
    }
    const lower = term.toLowerCase();
    const filtered = initialQueueEntries.filter(item => 
      item.patientName.toLowerCase().includes(lower) || 
      item.rxId.toLowerCase().includes(lower) ||
      item.medication.toLowerCase().includes(lower)
    );
    setQueueList(filtered);
  };

  // OCR parsed item insertion logic
  const handleNewOCRItemRouted = (newItem: any) => {
    const freshRx: QueueEntry = {
      rxId: newItem.rxId,
      patientName: newItem.patientName,
      medication: newItem.medication,
      status: newItem.status,
      priority: newItem.priority,
      agentPhase: newItem.agentPhase,
      eta: newItem.eta,
      progressBar: false,
      progressValue: 100
    };
    setQueueList((prev) => [freshRx, ...prev]);
  };

  // Select particular prescription and switch context to review desk
  const handleSelectPrescription = (rxId: string) => {
    setSelectedRxId(rxId);
    setActiveTab('ai_copilot');
  };

  // Login Gate handler
  if (!isLoggedIn) {
    return <LoginScreen onLoginSuccess={() => setIsLoggedIn(true)} />;
  }

  return (
    <div className="min-h-screen bg-[#f0f4f8] text-[#101c29] flex font-sans">
      
      {/* Universal Fixed Sidebar layout */}
      <Sidebar 
        activeTab={activeTab === 'queue' ? 'command_center' : activeTab} // Queue and command center are linked logically
        setActiveTab={(tab) => {
          // Reset searchQuery on page transition
          setSearchQuery('');
          setQueueList(initialQueueEntries);
          setActiveTab(tab);
        }} 
        onLogout={() => setIsLoggedIn(false)}
      />

      {/* Main Content Area */}
      <div className="flex-1 pl-[240px] pt-16 min-h-screen flex flex-col">
        
        {/* App Top Navigation Banner */}
        <Header 
          title={getTitleForTab(activeTab)} 
          searchQuery={searchQuery}
          setSearchQuery={setSearchQuery}
          onQuickSearch={handleQuickSearch}
        />

        {/* Dynamic page container */}
        <main className="flex-1 p-6 max-w-7xl w-full mx-auto pb-12 transition-all">
          {activeTab === 'command_center' && (
            <DashboardView 
              queueList={queueList}
              onSelectRx={handleSelectPrescription}
              onGoToOcr={() => setActiveTab('ocr_processing')}
            />
          )}

          {activeTab === 'ai_copilot' && (
            <PrescriptionReviewView 
              rxId={selectedRxId}
              onGoBack={() => setActiveTab('command_center')}
            />
          )}

          {activeTab === 'queue' && (
            /* Queue tab redirects beautifully to Command Center structured table */
            <DashboardView 
              queueList={queueList}
              onSelectRx={handleSelectPrescription}
              onGoToOcr={() => setActiveTab('ocr_processing')}
            />
          )}

          {activeTab === 'inventory' && (
            <InventoryView />
          )}

          {activeTab === 'ocr_processing' && (
            <OCRProcessingView onSuccessRoute={handleNewOCRItemRouted} />
          )}

          {activeTab === 'voice_agent' && (
            <VoiceAgentView />
          )}

          {activeTab === 'support' && (
            <SupportView />
          )}

          {/* Clinical Security and settings View */}
          {activeTab === 'settings' && (
            <div className="space-y-6 max-w-3xl">
              <div className="pb-3 border-b border-[#dde3ea]">
                <span className="text-[10px] uppercase font-bold text-[#414754] tracking-wider font-mono">System Parameters</span>
                <h2 className="text-lg font-extrabold text-[#0d47a1]">AI Security & System Settings</h2>
              </div>

              <div className="bg-white p-6 rounded-2xl border border-[#dde3ea] shadow-sm space-y-6 text-xs font-semibold">
                
                {/* Section header */}
                <div className="flex items-center gap-2.5 pb-2.5 border-b border-[#dde3ea] text-blue-900">
                  <ShieldCheck className="w-5 h-5 text-[#1a73e8]" />
                  <span className="font-extrabold uppercase text-[11px] tracking-wider">HIPAA Clinical Security Sliders</span>
                </div>

                <div className="space-y-4">
                  <div className="flex justify-between items-center py-1">
                    <div>
                      <p className="text-xs font-bold text-[#101c29]">Auditing Log Standard</p>
                      <p className="text-[10px] text-gray-400 font-medium mt-0.5">Encrypts and routes all clinical scans to local Oracle storage.</p>
                    </div>
                    <select 
                      value={encryptionStandard}
                      onChange={(e) => setEncryptionStandard(e.target.value)}
                      className="bg-[#f0f4f8] border p-1 rounded font-mono font-bold"
                    >
                      <option>AES-256 GCM</option>
                      <option>ChaCha20-Poly1305</option>
                      <option>RSA-4096 Multi-key</option>
                    </select>
                  </div>

                  <div className="flex justify-between items-center py-1">
                    <div>
                      <p className="text-xs font-bold text-[#101c29]">Clinical Gemini AI Engine Model</p>
                      <p className="text-[10px] text-gray-400 font-medium mt-0.5">The baseline LLM mapping handwritten prescriptions.</p>
                    </div>
                    <select 
                      value={preferredModel}
                      onChange={(e) => setPreferredModel(e.target.value)}
                      className="bg-[#f0f3f8] border p-1 rounded font-bold"
                    >
                      <option>Gemini 2.5 Pro</option>
                      <option>Gemini 2.5 Flash</option>
                      <option>Gemini Core Hospital-Specialized</option>
                    </select>
                  </div>

                  <div className="flex justify-between items-center py-1">
                    <div>
                      <p className="text-xs font-bold text-[#101c29]">Live Voice Speech Synthesis</p>
                      <p className="text-[10px] text-gray-400 font-medium mt-0.5">Permits local call synthetic dialog in Voice Agent monitoring screens.</p>
                    </div>
                    
                    {/* Toggle Button */}
                    <button
                      onClick={() => setUseSpeechSynth(!useSpeechSynth)}
                      className={`w-11 h-6 rounded-full p-1 transition-all cursor-pointer ${
                        useSpeechSynth ? 'bg-[#1a73e8]' : 'bg-gray-300'
                      }`}
                    >
                      <div className={`bg-white w-4 h-4 rounded-full shadow-sm transition-all transform ${
                        useSpeechSynth ? 'translate-x-5' : 'translate-x-0'
                      }`}></div>
                    </button>
                  </div>
                </div>

                {/* Database Synchronization Status */}
                <div className="bg-[#eef4ff] border border-blue-100 p-4 rounded-xl flex items-start gap-3">
                  <HeartPulse className="w-5 h-5 text-[#1a73e8] shrink-0 mt-0.5" />
                  <div>
                    <h4 className="font-extrabold text-[#0d47a1]">Clinical DB Synced</h4>
                    <p className="text-[11px] leading-relaxed text-[#414754] font-medium mt-1">
                      System-wide Formularium RS and drug inventory is fully synced. Oracle storage status: <span className="font-bold text-[#006a5f]">98.9% availability index (18 hours uptime)</span>.
                    </p>
                  </div>
                </div>

                <div className="pt-2 text-center">
                  <button
                    onClick={() => {
                      alert("Global secure changes applied successfully across hospital domains.");
                      setActiveTab('command_center');
                    }}
                    className="bg-[#1a73e8] hover:bg-[#1a73e8]/90 text-white font-bold text-xs py-2 px-6 rounded-lg cursor-pointer"
                  >
                    Save Changes
                  </button>
                </div>
              </div>
            </div>
          )}
        </main>
      </div>

    </div>
  );
}
