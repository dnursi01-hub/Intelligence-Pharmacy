import React, { useState } from 'react';
import { 
  Plus, 
  Search, 
  Activity, 
  CheckCircle, 
  AlertTriangle, 
  Clock, 
  Sparkles, 
  ShieldAlert, 
  ArrowRight,
  TrendingUp,
  FileSpreadsheet
} from 'lucide-react';
import { QueueEntry } from '../types';

interface DashboardViewProps {
  queueList: QueueEntry[];
  onSelectRx: (rxId: string) => void;
  onGoToOcr: () => void;
}

export default function DashboardView({ queueList, onSelectRx, onGoToOcr }: DashboardViewProps) {
  const [localQueue, setLocalQueue] = useState<QueueEntry[]>(queueList);
  const [filterPriority, setFilterPriority] = useState<string>('ALL');

  // Interactive state: Simulate receiving a new prescription from the Voice Agent or fax
  const handleAddNewPrescription = () => {
    const names = ['Michael Scott', 'Jim Halpert', 'Pam Beesly', 'Dwight Schrute'];
    const medications = ['Atorvastatin 40mg', 'Metformin 1000mg', 'Amoxicillin 500mg', 'Warfarin 5mg'];
    const priorities: ('KRITIS' | 'TINGGI' | 'NORMAL')[] = ['KRITIS', 'TINGGI', 'NORMAL'];
    const statuses: ('PROCESSING' | 'READY' | 'OCR SCAN')[] = ['PROCESSING', 'READY', 'OCR SCAN'];

    const randomName = names[Math.floor(Math.random() * names.length)];
    const randomMed = medications[Math.floor(Math.random() * medications.length)];
    const randomPriority = priorities[Math.floor(Math.random() * priorities.length)];
    const randomStatus = statuses[Math.floor(Math.random() * statuses.length)];
    
    const newRx: QueueEntry = {
      rxId: `RX-88${Math.floor(100 + Math.random() * 900)}`,
      patientName: randomName,
      medication: randomMed,
      status: randomStatus,
      priority: randomPriority,
      agentPhase: randomStatus === 'PROCESSING' ? 'Validation' : randomStatus === 'OCR SCAN' ? 'Scanning' : 'Finalized',
      progressBar: randomStatus === 'PROCESSING' || randomStatus === 'OCR SCAN',
      progressValue: Math.floor(Math.random() * 50) + 10,
      eta: randomStatus === 'READY' ? 'Ready' : `0${Math.floor(Math.random() * 9)}:00`
    };

    setLocalQueue([newRx, ...localQueue]);
  };

  const filteredQueue = localQueue.filter(item => {
    if (filterPriority === 'ALL') return true;
    return item.priority === filterPriority;
  });

  return (
    <div className="space-y-6 font-sans">
      {/* Metric Cards Top Row */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {/* KPI 1 */}
        <div className="bg-white p-5 rounded-xl border border-[#dde3ea] shadow-sm relative overflow-hidden group hover:scale-[1.01] transition-all">
          <div className="absolute top-0 left-0 w-full h-[3px] bg-[#1a73e8]"></div>
          <div className="flex justify-between items-start">
            <div>
              <p className="text-[10px] font-extrabold text-[#414754] uppercase tracking-wider">Average Wait Time</p>
              <h3 className="text-2xl font-bold text-[#101c29] mt-1.5">14m</h3>
            </div>
            <div className="bg-[#eef4ff] p-2 rounded-lg text-[#1a73e8]">
              <Clock className="w-5 h-5" />
            </div>
          </div>
          <div className="flex items-center gap-1.5 mt-3">
            <span className="text-[11px] font-bold text-[#006a5f] bg-[#8df5e4]/30 px-2 py-0.5 rounded-full">-2m vs LAST HR</span>
            <span className="text-[10px] font-bold text-[#006a5f] uppercase tracking-wide">OPTIMAL</span>
          </div>
        </div>

        {/* KPI 2 */}
        <div className="bg-white p-5 rounded-xl border border-[#dde3ea] shadow-sm relative overflow-hidden group hover:scale-[1.01] transition-all">
          <div className="absolute top-0 left-0 w-full h-[3px] bg-[#006a5f]"></div>
          <div className="flex justify-between items-start">
            <div>
              <p className="text-[10px] font-extrabold text-[#414754] uppercase tracking-wider">Throughput</p>
              <h3 className="text-2xl font-bold text-[#101c29] mt-1.5">24 Rx/hr</h3>
            </div>
            <div className="bg-[#8df5e4]/20 p-2 rounded-lg text-[#006a5f]">
              <Activity className="w-5 h-5" />
            </div>
          </div>
          <div className="flex items-center gap-1.5 mt-3">
            <span className="text-[11px] font-semibold text-[#006a5f] bg-[#8df5e4]/30 px-2 py-0.5 rounded-full">+4% vs target</span>
            <span className="text-[10px] font-bold text-[#006a5f] uppercase tracking-wide">OPTIMAL</span>
          </div>
        </div>

        {/* KPI 3 */}
        <div className="bg-white p-5 rounded-xl border border-[#dde3ea] shadow-sm relative overflow-hidden group hover:scale-[1.01] transition-all">
          <div className="absolute top-0 left-0 w-full h-[3px] bg-[#0d47a1]"></div>
          <div className="flex justify-between items-start">
            <div>
              <p className="text-[10px] font-extrabold text-[#414754] uppercase tracking-wider">Safety Accuracy</p>
              <h3 className="text-2xl font-bold text-[#101c29] mt-1.5">99.8%</h3>
            </div>
            <div className="bg-[#dde9fb] p-2 rounded-lg text-[#1a73e8]">
              <ShieldAlert className="w-5 h-5" />
            </div>
          </div>
          <div className="flex items-center gap-1.5 mt-3">
            <span className="text-[11px] font-semibold text-[#1a73e8] bg-[#dde9fb] px-2 py-0.5 rounded-full">0.02% error rate</span>
            <span className="text-[10px] font-bold text-[#0d47a1] uppercase tracking-wide">PEAK</span>
          </div>
        </div>

        {/* KPI 4 */}
        <div className="bg-white p-5 rounded-xl border border-[#dde3ea] shadow-sm relative overflow-hidden group hover:scale-[1.01] transition-all">
          <div className="absolute top-0 left-0 w-full h-[3px] bg-[#e53935]"></div>
          <div className="flex justify-between items-start">
            <div>
              <p className="text-[10px] font-extrabold text-[#414754] uppercase tracking-wider">Pending Review</p>
              <h3 className="text-2xl font-bold text-[#101c29] mt-1.5">12 units</h3>
            </div>
            <div className="bg-[#ffdad6] p-2 rounded-lg text-[#e53935]">
              <AlertTriangle className="w-5 h-5" />
            </div>
          </div>
          <div className="flex items-center gap-1.5 mt-3">
            <span className="text-[11px] font-bold text-[#e53935] bg-[#ffdad6]/50 px-2 py-0.5 rounded-full">Requires verification</span>
            <span className="text-[10px] font-bold text-[#e53935] uppercase tracking-wide animate-pulse">ACTION REQ</span>
          </div>
        </div>
      </div>

      {/* Middle Row: AI Engines and Priority Distribution Chart */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        
        {/* Left Side: AI Core Engines Panel */}
        <div className="lg:col-span-4 bg-[#101c29] text-white p-6 rounded-2xl shadow-md flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between mb-4 pb-2 border-b border-white/10">
              <div className="flex items-center gap-2">
                <Sparkles className="w-5 h-5 text-[#adc7ff]" />
                <h3 className="font-bold text-sm tracking-wide">AI Core Engines</h3>
              </div>
              <span className="text-[10px] font-bold md:tracking-widest uppercase text-[#adc7ff] bg-[#adc7ff]/10 px-2 py-0.5 rounded">V4.2-Live</span>
            </div>

            {/* List of engines */}
            <div className="space-y-4">
              <div className="flex justify-between items-center bg-white/5 p-3 rounded-xl border border-white/5">
                <div>
                  <p className="text-[12px] font-bold text-white">Clinical Orchestrator</p>
                  <p className="text-[10px] text-[#adc7ff]/70 mt-0.5">Decision Router Routing</p>
                </div>
                <span className="text-[9px] tracking-wide font-extrabold text-[#006a5f] bg-[#8df5e4] px-2 py-1 rounded">ACTIVE</span>
              </div>

              <div className="flex justify-between items-center bg-white/5 p-3 rounded-xl border border-white/5">
                <div>
                  <p className="text-[12px] font-bold text-white">OCR Intelligence Engine</p>
                  <p className="text-[10px] text-[#adc7ff]/70 mt-0.5">Prescription handwriting parse</p>
                </div>
                <span className="text-[9px] tracking-wide font-extrabold text-[#006a5f] bg-[#8df5e4] px-2 py-1 rounded">ACTIVE</span>
              </div>

              <div className="flex justify-between items-center bg-white/5 p-3 rounded-xl border border-white/5">
                <div>
                  <p className="text-[12px] font-bold text-white">Clinical Validation Hub</p>
                  <p className="text-[10px] text-[#adc7ff]/70 mt-0.5">Drug interactions checked</p>
                </div>
                <span className="text-[9px] tracking-wide font-extrabold text-[#006a5f] bg-[#8df5e4] px-2 py-1 rounded">ACTIVE</span>
              </div>

              <div className="flex justify-between items-center bg-white/5 p-3 rounded-xl border border-white/5">
                <div>
                  <p className="text-[12px] font-bold text-white">ML Predictive Engine</p>
                  <p className="text-[10px] text-[#adc7ff]/70 mt-0.5">Dispensing TAT scheduler pred</p>
                </div>
                <span className="text-[9px] tracking-wide font-extrabold text-[#006a5f] bg-[#8df5e4] px-2 py-1 rounded">ACTIVE</span>
              </div>
            </div>
          </div>

          <div className="mt-6 pt-4 border-t border-white/10">
            <button
              onClick={onGoToOcr}
              className="w-full bg-[#1a73e8] hover:bg-[#1a73e8]/90 text-white font-bold text-xs py-3 rounded-xl flex items-center justify-center gap-2 shadow-md hover:shadow-lg transition-all"
            >
              <Plus className="w-4 h-4" />
              Upload Physical Prescription
            </button>
          </div>
        </div>

        {/* Right Side: Priority Stacked Bar Chart */}
        <div className="lg:col-span-8 bg-white p-6 rounded-2xl border border-[#dde3ea] shadow-sm flex flex-col justify-between">
          <div>
            <div className="flex justify-between items-start pb-2 border-b border-[#dde3ea] mb-3">
              <div>
                <h3 className="font-extrabold text-sm text-[#0d47a1]">Queue Distribution</h3>
                <p className="text-[11px] text-[#414754] mt-0.5 font-semibold">Real-time prescription priority breakdown</p>
              </div>
              <div className="flex items-center gap-3 text-[10px] font-bold uppercase tracking-wider">
                <span className="flex items-center gap-1.5 text-[#e53935]"><span className="w-2.5 h-2.5 rounded-full bg-[#e53935]"></span>Kritis</span>
                <span className="flex items-center gap-1.5 text-[#f57c00]"><span className="w-2.5 h-2.5 rounded-full bg-[#f57c00]"></span>Tinggi</span>
                <span className="flex items-center gap-1.5 text-[#006a5f]"><span className="w-2.5 h-2.5 rounded-full bg-[#006a5f]"></span>Normal</span>
              </div>
            </div>

            {/* Custom Stacked Bar Chart */}
            <div className="h-[210px] flex items-end justify-between px-4 pt-4 pb-2">
              {/* Hourly Columns */}
              {[
                { time: '08:00', kritis: 20, tinggi: 30, normal: 50 },
                { time: '10:00', kritis: 40, tinggi: 30, normal: 30 },
                { time: '12:00', kritis: 15, tinggi: 45, normal: 40 },
                { time: '14:00', kritis: 30, tinggi: 20, normal: 50 },
                { time: '16:00', kritis: 10, tinggi: 50, normal: 40 }
              ].map((col, idx) => (
                <div key={idx} className="flex flex-col items-center w-14 group">
                  {/* Bar */}
                  <div className="w-8 h-[160px] flex flex-col justify-end rounded-md overflow-hidden relative shadow-sm cursor-pointer hover:scale-[1.05] transition-all">
                    {/* Normal */}
                    <div 
                      style={{ height: `${col.normal}%` }} 
                      className="bg-[#008678] w-full border-b border-white hover:opacity-95 transition-all"
                      title={`Normal: ${col.normal}%`}
                    ></div>
                    {/* Tinggi */}
                    <div 
                      style={{ height: `${col.tinggi}%` }} 
                      className="bg-[#f57c00] w-full border-b border-white hover:opacity-95 transition-all"
                      title={`Tinggi: ${col.tinggi}%`}
                    ></div>
                    {/* Kritis */}
                    <div 
                      style={{ height: `${col.kritis}%` }} 
                      className="bg-[#e53935] w-full hover:opacity-95 transition-all"
                      title={`Kritis: ${col.kritis}%`}
                    ></div>
                  </div>
                  {/* Hour label */}
                  <span className="font-mono text-[10px] text-[#414754] font-bold mt-2">{col.time}</span>
                </div>
              ))}
            </div>
          </div>
          
          <div className="h-4 text-center">
            <p className="text-[10px] text-[#414754] font-semibold italic">💡 Tip: Click any row below to process and validate critical drug prescription alerts.</p>
          </div>
        </div>
      </div>

      {/* Bottom Row: At-a-Glance Queue */}
      <div className="bg-white rounded-2xl border border-[#dde3ea] shadow-sm overflow-hidden">
        {/* Header */}
        <div className="p-4 bg-[#f0f4f8] border-b border-[#dde3ea] flex flex-col sm:flex-row gap-3 justify-between items-center">
          <div>
            <h3 className="font-bold text-sm text-[#0d47a1]">At-a-Glance Queue</h3>
            <p className="text-[11px] text-[#414754] mt-0.5 font-semibold">Active prescriptions currently managed from all endpoints</p>
          </div>
          
          <div className="flex items-center gap-2">
            {/* Filter tags */}
            {['ALL', 'KRITIS', 'TINGGI', 'NORMAL'].map((p) => (
              <button
                key={p}
                onClick={() => setFilterPriority(p)}
                className={`text-[10px] font-extrabold px-3 py-1 rounded-full transition-all cursor-pointer uppercase ${
                  filterPriority === p 
                    ? 'bg-[#1a73e8] text-white shadow-sm' 
                    : 'bg-white hover:bg-[#dde9fb] text-[#414754] border border-[#dde3ea]'
                }`}
              >
                {p}
              </button>
            ))}

            <button
              onClick={handleAddNewPrescription}
              className="bg-[#005bbf] hover:bg-[#005bbf]/90 text-white font-bold text-[10px] px-3 py-1 rounded-full flex items-center gap-1 ml-2 tracking-wide uppercase transition-all shadow-sm"
            >
              <Plus className="w-3 h-3" /> Insert Incoming
            </button>
          </div>
        </div>

        {/* Prescription Queue Table */}
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-[#f0f4f8] border-b border-[#dde3ea] text-[10px] font-extrabold text-[#414754] tracking-wider uppercase">
                <th className="py-2.5 px-4">RX ID</th>
                <th className="py-2.5 px-4">Patient Name</th>
                <th className="py-2.5 px-4">Prescribed Drug</th>
                <th className="py-2.5 px-4">Status</th>
                <th className="py-2.5 px-4">Priority</th>
                <th className="py-2.5 px-4">Agent Phase</th>
                <th className="py-2.5 px-4">ETA</th>
                <th className="py-2.5 px-4 text-right">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#dde3ea]">
              {filteredQueue.map((item) => (
                <tr 
                  key={item.rxId}
                  className="hover:bg-[#dde9fb]/40 transition-colors text-xs font-semibold text-[#101c29]"
                >
                  {/* Prescription ID in Courier monospace */}
                  <td className="py-3 px-4 font-mono text-xs font-bold text-[#1a73e8]">{item.rxId}</td>
                  <td className="py-3 px-4 text-[13px]">{item.patientName}</td>
                  <td className="py-3 px-4 text-[#414754]">{item.medication}</td>
                  <td className="py-3 px-4">
                    <span className={`inline-block px-2.5 py-0.5 rounded text-[9px] font-bold tracking-wide uppercase ${
                      item.status === 'PROCESSING' ? 'bg-[#dde2f4] text-[#414755]' :
                      item.status === 'AWAITING REVIEW' ? 'bg-[#ffdad6] text-[#ba1a1a]' :
                      item.status === 'READY' ? 'bg-[#8df5e4]/50 text-[#005048]' : 'bg-[#e4efff] text-[#005bc0]'
                    }`}>
                      {item.status}
                    </span>
                  </td>
                  
                  {/* Priority Badge */}
                  <td className="py-3 px-4">
                    <span className={`inline-block px-2.5 py-0.5 rounded-full text-[9px] font-extrabold text-white tracking-wide uppercase ${
                      item.priority === 'KRITIS' ? 'bg-[#e53935]' :
                      item.priority === 'TINGGI' ? 'bg-[#f57c00]' : 'bg-[#008678]'
                    }`}>
                      {item.priority}
                    </span>
                  </td>

                  {/* Agent Phase with Mini Progress Bar if applicable */}
                  <td className="py-3 px-4">
                    <div className="flex items-center gap-2">
                      <span className="text-[11px] text-[#414754] font-medium">{item.agentPhase}</span>
                      {item.progressBar && (
                        <div className="w-16 h-1.5 bg-gray-200 rounded-full overflow-hidden">
                          <div 
                            style={{ width: `${item.progressValue || 50}%` }} 
                            className="bg-[#1a73e8] h-full"
                          ></div>
                        </div>
                      )}
                    </div>
                  </td>

                  <td className="py-3 px-4 font-mono text-[11px] text-[#414754] font-bold">{item.eta}</td>

                  {/* Actions column to launch in applet COPILOT */}
                  <td className="py-3 px-4 text-right">
                    <button
                      onClick={() => onSelectRx(item.rxId)}
                      className="inline-flex items-center gap-1 bg-[#1a73e8]/10 hover:bg-[#1a73e8]/20 text-[#1a73e8] hover:text-[#0d47a1] py-1 px-3 rounded-lg text-[10px] font-bold uppercase transition-all tracking-wide cursor-pointer"
                    >
                      Verify <ArrowRight className="w-3 h-3" />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
