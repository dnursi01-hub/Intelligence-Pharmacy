import React, { useState, useEffect } from 'react';
import { 
  Search, 
  PhoneOff, 
  User, 
  MoreVertical, 
  Volume2, 
  VolumeX, 
  CornerDownRight, 
  Sparkles, 
  Loader2,
  BellRing
} from 'lucide-react';
import { PatientSession, ChatMessage } from '../types';
import { initialPatientSessions, initialTranscripts } from '../data';

export default function VoiceAgentView() {
  const [sessions, setSessions] = useState<PatientSession[]>(initialPatientSessions);
  const [selectedSession, setSelectedSession] = useState<PatientSession>(initialPatientSessions[0]);
  const [transcripts, setTranscripts] = useState<Record<string, ChatMessage[]>>(initialTranscripts);
  const [searchText, setSearchText] = useState<string>('');
  
  // Simulation states
  const [isSimulatingStream, setIsSimulatingStream] = useState<boolean>(false);
  const [streamText, setStreamText] = useState<string>('');
  const [takeoverMessage, setTakeoverMessage] = useState<string | null>(null);

  const filteredSessions = sessions.filter(s => 
    s.name.toLowerCase().includes(searchText.toLowerCase()) || 
    s.rm.includes(searchText)
  );

  const activeTranscript = transcripts[selectedSession.id] || [];

  // Start a live streaming simulation where the patient talks, types, and the AI resolves it
  const handleSimulateStream = () => {
    if (isSimulatingStream) return;
    setIsSimulatingStream(true);
    setStreamText('');
    
    const sentence = "Apakah obat Amoxicillin aman dikombinasikan dengan obat maag Antasida?";
    let index = 0;
    
    // Type patient quote character-by-character
    const typingInterval = setInterval(() => {
      if (index < sentence.length) {
        setStreamText((prev) => prev + sentence.charAt(index));
        index++;
      } else {
        clearInterval(typingInterval);
        
        // Timeout to answer
        setTimeout(() => {
          // Add the final patient message
          const patientMsg: ChatMessage = {
            id: `msg-sim-patient-${Date.now()}`,
            sender: 'PATIENT',
            content: sentence,
            time: '09:41:40',
            intent: 'drug_combination_safety',
            confidence: 97
          };

          // Generate AI answer
          const assistantMsg: ChatMessage = {
            id: `msg-sim-ai-${Date.now()}`,
            sender: 'COPILOT',
            content: "Untuk keamanan Anda, sebaiknya berikan jeda waktu minimal 2 jam antara meminum Amoxicillin dan Antasida. Antasida dapat mengikat beberapa komposisi obat sehingga menurunkan efisiensi penyerapannya.",
            time: '09:41:45',
            status: 'Success'
          };

          setTranscripts((prev) => ({
            ...prev,
            [selectedSession.id]: [...(prev[selectedSession.id] || []), patientMsg, assistantMsg]
          }));
          
          setIsSimulatingStream(false);
          setStreamText('');
        }, 1500);
      }
    }, 40);
  };

  const handleTakeover = () => {
    setTakeoverMessage(`Pharmacist Sarah Chen is now patch-routed to patient ${selectedSession.name}. Manual intervention active.`);
    // Update selected patient's status to escalated
    setSessions(prev => prev.map(s => s.id === selectedSession.id ? { ...s, status: 'ESCALATED' } : s));
    setTimeout(() => {
      setTakeoverMessage(null);
    }, 4500);
  };

  const handleEndCall = () => {
    setSessions(prev => prev.map(s => s.id === selectedSession.id ? { ...s, status: 'COMPLETED' } : s));
    alert(`Call session for ${selectedSession.name} has been terminated safely and archived.`);
  };

  return (
    <div className="space-y-6 font-sans">
      {/* Alert Banner for Hand-over Takeovers */}
      {takeoverMessage && (
        <div className="bg-[#dde9fb] border-[#1a73e8] border-l-4 text-[#0d47a1] px-4 py-3 rounded-lg shadow-sm flex items-center gap-3 animate-bounce">
          <BellRing className="w-5 h-5 text-[#1a73e8] shrink-0" />
          <span className="text-xs font-bold">{takeoverMessage}</span>
        </div>
      )}

      {/* Metric Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-white p-5 rounded-xl border border-[#dde3ea] shadow-sm">
          <p className="text-[10px] font-extrabold text-[#414754] uppercase tracking-wider">Total Active Sessions</p>
          <div className="flex justify-between items-end mt-1">
            <p className="text-2xl font-bold text-[#1a73e8]">24</p>
            <span className="text-xs font-bold text-[#006a5f] bg-[#8df5e4]/30 px-2 py-0.5 rounded-full">+4 from last hour</span>
          </div>
        </div>

        <div className="bg-white p-5 rounded-xl border border-[#dde3ea] shadow-sm">
          <p className="text-[10px] font-extrabold text-[#414754] uppercase tracking-wider">Escalation Rate</p>
          <div className="flex justify-between items-end mt-1">
            <p className="text-2xl font-bold text-[#e53935]">4.2%</p>
            <span className="text-xs font-bold text-[#414754] bg-[#f0f4f8] px-2 py-0.5 rounded">Within safety limits</span>
          </div>
        </div>

        <div className="bg-white p-5 rounded-xl border border-[#dde3ea] shadow-sm">
          <p className="text-[10px] font-extrabold text-[#414754] uppercase tracking-wider">Avg. Resolution Time</p>
          <div className="flex justify-between items-end mt-1">
            <p className="text-2xl font-bold text-[#0d47a1]">2m 14s</p>
            <span className="text-xs font-semibold text-[#414754]">Target: &lt;3m</span>
          </div>
        </div>
      </div>

      {/* Main interaction layout */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        
        {/* Left Side: Patient Sessions list */}
        <div className="lg:col-span-4 bg-white rounded-xl border border-[#dde3ea] shadow-sm flex flex-col h-[560px]">
          <div className="p-4 border-b border-[#dde3ea] bg-[#eef4ff]">
            <h3 className="font-extrabold text-sm text-[#1a73e8] mb-3">Patient Sessions</h3>
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-[#414754] w-4.5 h-4.5" />
              <input
                type="text"
                value={searchText}
                onChange={(e) => setSearchText(e.target.value)}
                placeholder="Search name or RM..."
                className="w-full pl-10 pr-4 py-2 rounded-lg border border-[#dde3ea] bg-white text-xs focus:ring-[#1a73e8] focus:border-[#1a73e8] text-[#101c29]"
              />
            </div>
          </div>

          <div className="overflow-y-auto flex-1 divide-y divide-[#dde3ea]">
            {filteredSessions.map((session) => {
              const isSelected = selectedSession.id === session.id;
              return (
                <div 
                  key={session.id}
                  onClick={() => {
                    setSelectedSession(session);
                    setTakeoverMessage(null);
                  }}
                  className={`p-4 hover:bg-[#e4efff]/35 transition-all cursor-pointer border-l-4 ${
                    isSelected 
                      ? 'bg-[#1a73e8]/5 border-[#1a73e8]' 
                      : 'border-transparent'
                  }`}
                >
                  <div className="flex justify-between items-start mb-1.5">
                    <span className="font-bold text-xs text-[#101c29]">{session.name}</span>
                    {session.status === 'LIVE' ? (
                      <span className="flex items-center gap-1.5 text-[9px] font-extrabold text-[#e53935] uppercase tracking-wide">
                        <span className="w-2 h-2 rounded-full bg-[#e53935] animate-ping"></span>
                        LIVE
                      </span>
                    ) : session.status === 'COMPLETED' ? (
                      <span className="text-[9px] font-extrabold text-[#006a5f] uppercase tracking-wide">Completed</span>
                    ) : (
                      <span className="text-[9px] font-extrabold text-[#f57c00] uppercase tracking-wide">Escalated</span>
                    )}
                  </div>
                  <p className="text-[11px] text-[#414754] mb-2 font-mono">RM: {session.rm}</p>
                  <div className="bg-[#dde2f4] px-2 py-0.5 rounded text-[10px] font-bold text-[#5e6473] inline-block">
                    {session.topic}
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Right Side: Active Dialog Terminal */}
        <div className="lg:col-span-8 bg-white rounded-xl border border-[#dde3ea] shadow-sm h-[560px] flex flex-col justify-between">
          
          {/* Header patient profile active call */}
          <div className="p-4 border-b border-[#dde3ea] flex justify-between items-center bg-[#eef4ff]">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-[#1a73e8]/10 flex items-center justify-center text-[#1a73e8]">
                <User className="w-5 h-5" />
              </div>
              <div>
                <p className="font-bold text-xs text-[#101c29]">{selectedSession.name} (RM {selectedSession.rm})</p>
                <div className="flex items-center gap-1.5 text-[11px] text-[#414754] mt-0.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-green-500"></span>
                  <span>Active Interaction • {selectedSession.status === 'LIVE' ? '04:22 elapsed' : 'Session ended'}</span>
                </div>
              </div>
            </div>

            <div className="flex items-center gap-2">
              <button 
                onClick={handleEndCall}
                className="p-2 text-[#414754] hover:text-[#e53935] transition-colors rounded-lg hover:bg-gray-100 cursor-pointer"
                title="Disconnect call"
              >
                <PhoneOff className="w-4.5 h-4.5" />
              </button>
              <button 
                onClick={handleTakeover}
                className="bg-[#1a73e8] hover:bg-[#1a73e8]/90 text-white px-3 py-1.5 rounded-lg text-[10px] font-extrabold tracking-wide uppercase transition-all cursor-pointer shadow-sm"
              >
                TAKE OVER
              </button>
            </div>
          </div>

          {/* Transcript Dialogue Scroll Container */}
          <div className="flex-1 overflow-y-auto p-6 space-y-5 bg-[#f0f4f8]">
            {activeTranscript.map((msg) => {
              const isPatient = msg.sender === 'PATIENT';
              return (
                <div 
                  key={msg.id}
                  className={`flex flex-col gap-1 max-w-[80%] ${
                    isPatient ? 'items-start' : 'items-end ml-auto'
                  }`}
                >
                  {/* Bubble content */}
                  <div className={`p-4 rounded-2xl shadow-sm border ${
                    isPatient 
                      ? 'bg-white rounded-tl-none border-[#dde3ea]' 
                      : 'bg-[#1a73e8] text-white rounded-tr-none border-[#101c29]'
                  }`}>
                    <p className="text-xs leading-relaxed font-semibold">{msg.content}</p>
                  </div>

                  {/* Bubble Metadata */}
                  <div className="flex items-center gap-2 text-[10px] text-[#414754] px-1 font-mono">
                    <span>{msg.time}</span>
                    {isPatient && msg.intent && (
                      <span className="font-semibold text-gray-500">
                        • Intent: <span className="font-bold text-[#101c29]">{msg.intent}</span> ({msg.confidence}%)
                      </span>
                    )}
                    {!isPatient && msg.status && (
                      <span className="font-bold text-[#006a5f]">
                        • Status: {msg.status}
                      </span>
                    )}
                  </div>
                </div>
              );
            })}

            {/* Custom live typewriter streaming if active */}
            {isSimulatingStream && streamText && (
              <div className="flex flex-col gap-1 items-start max-w-[80%]">
                <div className="bg-white p-4 rounded-2xl rounded-tl-none border border-[#1a73e8] shadow-sm animate-pulse">
                  <p className="text-xs leading-relaxed font-semibold italic text-[#1a73e8]">"{streamText}"</p>
                </div>
                <div className="flex items-center gap-2 text-[10px] text-[#1a73e8] px-1 font-mono font-bold">
                  <Loader2 className="w-3 h-3 animate-spin text-[#1a73e8]" />
                  <span>STREAMING NOW...</span>
                </div>
              </div>
            )}
          </div>

          {/* Action Footer simulation bar */}
          <div className="p-4 border-t border-[#dde3ea] flex gap-3 bg-white justify-between items-center">
            
            {/* Live simulation triggers */}
            <div className="flex items-center gap-2">
              <button
                disabled={isSimulatingStream || selectedSession.status !== 'LIVE'}
                onClick={handleSimulateStream}
                className={`py-1.5 px-3 rounded-md text-[10px] font-extrabold tracking-wide uppercase transition-all flex items-center gap-1 cursor-pointer ${
                  selectedSession.status === 'LIVE'
                    ? 'bg-[#008678] text-white hover:bg-[#006a5f] shadow'
                    : 'bg-gray-100 text-gray-400 cursor-not-allowed'
                }`}
              >
                <Sparkles className="w-3.5 h-3.5" />
                Simulate Patient Voice Query
              </button>
            </div>

            <div className="flex-1 bg-[#f0f4f8] rounded-full px-4 py-2 border border-[#dde3ea] text-[#414754] italic text-xs font-semibold flex items-center justify-between">
              <span>Monitoring live transcription...</span>
              <span className="w-2 h-2 rounded-full bg-[#1a73e8] animate-ping"></span>
            </div>

            <button className="text-[#1a73e8] hover:bg-gray-100 p-2 rounded-full cursor-pointer">
              <MoreVertical className="w-4.5 h-4.5" />
            </button>
          </div>

        </div>
      </div>
    </div>
  );
}
