import React, { useState } from 'react';
import { 
  ArrowLeft, 
  HelpCircle, 
  Check, 
  X, 
  ChevronRight, 
  ShieldAlert, 
  CheckCircle2, 
  PhoneCall, 
  FileEdit, 
  FileText,
  DollarSign,
  TrendingDown,
  Warehouse,
  Sparkles
} from 'lucide-react';
import { PrescriptionItem } from '../types';
import { defaultPrescriptionItems } from '../data';

interface PrescriptionReviewViewProps {
  rxId?: string;
  onGoBack: () => void;
}

export default function PrescriptionReviewView({ rxId = 'RX-8842', onGoBack }: PrescriptionReviewViewProps) {
  const [prescriptions, setPrescriptions] = useState<PrescriptionItem[]>(defaultPrescriptionItems);
  const [substitutionApproved, setSubstitutionApproved] = useState<boolean>(false);
  const [rejectionActive, setRejectionActive] = useState<boolean>(false);
  const [clarifyActive, setClarifyActive] = useState<boolean>(false);

  // Substitution simulation logic:
  // When 'Approve Substitution' is clicked, replace Aspirin 81mg with Clopidogrel 75mg.
  const handleApproveSubstitution = () => {
    setSubstitutionApproved(true);
    setPrescriptions(prev => 
      prev.map(item => {
        if (item.medication.toLowerCase() === 'aspirin') {
          return {
            ...item,
            medication: 'Clopidogrel',
            class: 'Antiplatelet (Substituted Copilot)',
            dosage: '75mg',
            flagged: false
          };
        }
        return item;
      })
    );
  };

  const handleReset = () => {
    setPrescriptions(defaultPrescriptionItems);
    setSubstitutionApproved(false);
    setRejectionActive(false);
  };

  const handleRejectPrescription = () => {
    setRejectionActive(true);
  };

  return (
    <div className="space-y-6 font-sans">
      {/* Header review banner bar */}
      <div className="flex items-center gap-3 pb-3 border-b border-[#dde3ea]">
        <button 
          onClick={onGoBack}
          className="p-1 px-2.5 rounded-lg border border-[#dde3ea] hover:bg-gray-100 flex items-center gap-1.5 text-xs font-bold text-[#1a73e8] cursor-pointer shadow-sm"
        >
          <ArrowLeft className="w-4 h-4 text-[#1a73e8]" /> Back to Dashboard
        </button>
        <div>
          <span className="text-[10px] uppercase font-extrabold text-[#414754] tracking-wider">Queue / Prescription Detail</span>
          <h2 className="text-base font-extrabold text-[#0d47a1] tracking-tight">Patient Clinical Review #{rxId}</h2>
        </div>
      </div>

      {/* Main Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        
        {/* Left Side: Demographics & Lab Levels (Col-span 4) */}
        <div className="lg:col-span-4 space-y-6">
          
          {/* Patient Profile Box */}
          <div className="bg-white p-5 rounded-2xl border border-[#dde3ea] shadow-sm relative">
            <div className="flex justify-between items-start pb-2 border-b border-[#dde3ea] mb-3">
              <h3 className="font-extrabold text-xs text-[#06a5f] uppercase tracking-wider text-[#006a5f]">Patient Profile</h3>
              <span className="text-[10px] font-bold text-[#414754] bg-[#f0f4f8] px-2 py-0.5 rounded">ID: P-2024-047</span>
            </div>

            {/* Fields */}
            <div className="space-y-3 text-xs">
              <div>
                <p className="text-[10px] text-[#414754] uppercase font-bold tracking-wider">Demographics</p>
                <p className="font-semibold text-[#101c29] mt-0.5">Age: 65 years | Gender: Male</p>
              </div>

              <div>
                <p className="text-[10px] text-[#414754] uppercase font-bold tracking-wider">Active Diagnoses</p>
                <div className="flex flex-wrap gap-1.5 mt-1">
                  <span className="bg-[#dde2f4] text-[#161c28] px-2 py-0.5 rounded font-bold text-[10px]">DM Type 2</span>
                  <span className="bg-[#dde2f4] text-[#161c28] px-2 py-0.5 rounded font-bold text-[10px]">Atrial Fibrillation</span>
                </div>
              </div>

              <div>
                <p className="text-[10px] text-red-500 uppercase font-bold tracking-wider">Known Allergies</p>
                <div className="flex flex-wrap gap-1.5 mt-1">
                  <span className="bg-red-50 border border-red-200 text-[#e53935] px-2 py-0.5 rounded font-bold text-[10px]">PENICILLIN</span>
                  <span className="bg-red-50 border border-red-200 text-[#e53935] px-2 py-0.5 rounded font-bold text-[10px]">SULFA</span>
                </div>
              </div>
            </div>
          </div>

          {/* Vitals Box */}
          <div className="bg-white p-4.5 rounded-2xl border border-[#dde3ea] shadow-sm">
            <div className="flex justify-between items-center pb-2 border-b border-[#dde3ea] mb-3">
              <span className="font-extrabold text-[#006a5f] text-xs uppercase tracking-wider">Lab Vitals Check</span>
              <span className="text-[9px] bg-green-50 text-[#008678] font-bold border border-[#dde3ea] px-1.5 py-0.5 rounded">Recent (48h)</span>
            </div>

            <div className="space-y-2.5 text-xs font-semibold text-[#101c29]">
              <div className="flex justify-between items-center py-1 border-b border-[#dde3ea]/40">
                <span className="text-gray-500">HbA1c Level</span>
                <span className="font-bold text-[#f57c00]">7.8% ↑ <span className="text-[9px] text-[#414754] font-normal">(High Risk)</span></span>
              </div>

              <div className="flex justify-between items-center py-1 border-b border-[#dde3ea]/40">
                <span className="text-gray-500">Creatinine clearance</span>
                <span className="font-bold text-[#008678]">1.1 mg/dL <span className="text-[9px] text-[#414754] font-normal">(Normal)</span></span>
              </div>

              <div className="flex justify-between items-center py-1">
                <span className="text-gray-500">Blood Pressure (BP)</span>
                <span className="font-bold text-[#101c29]">135/85 mmHg</span>
              </div>
            </div>
          </div>

        </div>

        {/* Center: Prescribed Drug Schedule & Notes (Col-span 5) */}
        <div className="lg:col-span-5 space-y-6">
          
          {/* Prescribed Drug table */}
          <div className="bg-white rounded-2xl border border-[#dde3ea] shadow-sm overflow-hidden">
            <div className="p-4 bg-[#f0f4f8] border-b border-[#dde3ea]">
              <h3 className="font-extrabold text-xs text-[#0d47a1] uppercase tracking-wider">Active Prescribed Medication</h3>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs font-semibold border-collapse">
                <thead>
                  <tr className="bg-gray-100/50 border-b border-[#dde3ea] text-[10px] font-extrabold text-gray-500 uppercase tracking-widest">
                    <th className="py-2 px-3">Medication</th>
                    <th className="py-2 px-3">Dosage</th>
                    <th className="py-2 px-3 text-right">Schedule</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-100">
                  {prescriptions.map((item) => (
                    <tr 
                      key={item.id}
                      className={`transition-colors ${
                        item.flagged 
                          ? 'bg-red-50/70 text-[#ba1a1a] hover:bg-red-100/60' 
                          : 'hover:bg-[#dde9fb]/30 text-[#101c29]'
                      }`}
                    >
                      <td className="py-3 px-3">
                        <div className="flex flex-col">
                          <span className="font-bold">{item.medication}</span>
                          <span className="text-[10px] text-gray-400 font-medium mt-0.5">{item.class}</span>
                        </div>
                      </td>
                      <td className="py-3 px-3 font-mono font-bold">{item.dosage}</td>
                      <td className="py-3 px-3 text-right font-mono font-bold">
                        <span className={`px-2 py-0.5 rounded font-bold ${
                          item.flagged ? 'bg-[#ffdad6]' : 'bg-[#eef4ff] text-[#1a73e8]'
                        }`}>
                          {item.schedule}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* Physician Notes Box */}
          <div className="bg-white p-4.5 rounded-2xl border border-[#dde3ea] shadow-sm relative">
            <div className="absolute top-0 left-0 w-[4px] h-full bg-[#1a73e8] rounded-l-2xl"></div>
            <div className="flex gap-2 items-start pl-2">
              <FileText className="w-5 h-5 text-[#1a73e8] shrink-0 mt-0.5" />
              <div>
                <p className="text-[10px] font-extrabold text-gray-400 uppercase tracking-widest">Physician Notes</p>
                <p className="text-xs italic font-semibold text-[#101c29] mt-1.5 leading-relaxed">
                  "Continue stable cardiac regimen. Monitor INR closely given new AFib management."
                </p>
                <p className="text-[10px] font-bold text-[#414754] mt-2 text-right">— Dr. Budi Santoso (Cardiology)</p>
              </div>
            </div>
          </div>

        </div>

        {/* Right Side: Clinical Copilot (Col-span 3) */}
        <div className="lg:col-span-3">
          
          {/* Dark themed Clinical Copilot */}
          <div className="bg-[#101c29] text-white rounded-2xl shadow-xl overflow-hidden flex flex-col justify-between p-5 min-h-[500px]">
            
            {/* Top Branding Header */}
            <div>
              <div className="flex items-center justify-between border-b border-white/10 pb-3 mb-4">
                <div className="flex items-center gap-1.5 text-white">
                  <Sparkles className="w-5 h-5 text-[#adc7ff]" />
                  <span className="font-bold text-xs">Clinical Copilot</span>
                </div>
                <span className="text-[9px] font-extrabold text-[#adc7ff] bg-[#adc7ff]/10 px-2 py-0.5 rounded">V4.2-PRO</span>
              </div>

              {/* Status Rejection or Safe Substitution indicators */}
              {rejectionActive ? (
                <div className="bg-[#ffdad6] text-[#ba1a1a] p-4 rounded-xl border border-red-500/30 text-xs font-semibold mb-4 space-y-2">
                  <p className="font-extrabold uppercase text-[10px]">⚠️ PRESCRIPTION REJECTED</p>
                  <p className="leading-relaxed">This prescription has been flagged as REJECTED due to patient risk safety protocols. Incident log sent to Dr. Budi.</p>
                  <button 
                    onClick={handleReset}
                    className="text-xs underline bg-transparent border-none text-[#ba1a1a] font-bold cursor-pointer hover:opacity-80 block"
                  >
                    Reset Review
                  </button>
                </div>
              ) : substitutionApproved ? (
                <div className="bg-[#adc7ff]/10 border border-[#adc7ff]/20 text-[#adc7ff] p-4 rounded-xl text-xs font-semibold mb-4 space-y-2">
                  <div className="flex items-center gap-1.5 text-[#8df5e4]">
                    <CheckCircle2 className="w-4.5 h-4.5" />
                    <p className="font-extrabold uppercase text-[10px]">Hazard Resolved</p>
                  </div>
                  <p className="leading-relaxed">Clopidogrel 75mg substituted successfully on active order queue. Drug-Drug warning mitigated.</p>
                  <button 
                    onClick={handleReset}
                    className="text-[10px] underline bg-transparent text-[#adc7ff] font-bold cursor-pointer hover:opacity-80"
                  >
                    Undo Substitution
                  </button>
                </div>
              ) : (
                /* Primary Alert warnings */
                <div className="space-y-4">
                  
                  {/* Moderate Risk Alert section */}
                  <div className="bg-red-50/10 border-l-4 border-[#e53935] p-3.5 rounded-r-xl space-y-1.5 rounded-l-none">
                    <div className="flex justify-between items-center text-[10px] font-extrabold uppercase">
                      <span className="text-[#e53935] tracking-wide">Interaction Risk</span>
                      <span className="bg-[#e53935] text-white px-1.5 py-0.5 rounded-full text-[8px]">Tinggi</span>
                    </div>
                    <p className="text-xs font-bold text-[#e9f1ff] mt-0.5">MODERATE RISK ALERT</p>
                    <p className="text-[10px] text-gray-300 leading-relaxed font-medium">
                      <span className="font-bold underline text-white">Drug-Drug: Warfarin + Aspirin.</span> Concurrent use increases gastrointestinal hemorrhage risk significantly in patients over 65 years.
                    </p>
                  </div>

                  {/* AI Recommendation */}
                  <div className="space-y-1">
                    <p className="text-[10px] font-bold uppercase tracking-wider text-gray-400">AI Recommendation</p>
                    <p className="text-xs leading-relaxed font-semibold text-gray-200">
                      Suggests clarification with Dr. Budi (Cardiology) or substitution of <span className="font-bold text-[#adc7ff]">Aspirin to Clopidogrel (Plavix) 75mg</span> daily.
                    </p>
                  </div>

                  {/* Core Warehouse check */}
                  <div className="bg-white/5 border border-white/5 px-3.5 py-2.5 rounded-xl text-xs flex items-center justify-between mb-4">
                    <div className="flex items-center gap-1.5 text-gray-200">
                      <Warehouse className="w-4 h-4 text-[#adc7ff]" />
                      <div className="text-[10px]">
                        <p className="font-bold text-white">Clopidogrel 75mg</p>
                        <p className="text-gray-400 mt-0.5 font-medium">Stock available: <span className="text-white font-bold">420 units</span></p>
                      </div>
                    </div>
                    <span className="text-[9px] font-extrabold text-[#006a5f] bg-[#8df5e4] px-1.5 py-0.5 rounded uppercase">Ready</span>
                  </div>

                </div>
              )}
            </div>

            {/* Action Buttons Frame */}
            <div className="space-y-2 mt-6">
              
              <button
                disabled={rejectionActive || substitutionApproved}
                onClick={handleApproveSubstitution}
                className={`w-full py-3 px-4 rounded-xl text-[11px] font-extrabold tracking-wider uppercase transition-all flex items-center justify-center gap-1.5 border cursor-pointer ${
                  rejectionActive || substitutionApproved
                    ? 'bg-gray-400/20 text-gray-400 border-transparent cursor-not-allowed'
                    : 'bg-[#1a73e8] hover:bg-[#1a73e8]/90 text-white border-transparent hover:shadow-lg'
                }`}
              >
                <Check className="w-4 h-4" /> Approve Substitution
              </button>

              <div className="grid grid-cols-2 gap-2 text-[10px] font-bold tracking-wider uppercase">
                <button 
                  onClick={() => setClarifyActive(true)}
                  className="bg-white/10 hover:bg-white/20 border border-white/5 text-white py-2 px-2.5 rounded-xl flex items-center justify-center gap-1 cursor-pointer transition-all"
                >
                  <PhoneCall className="w-3.5 h-3.5" /> Clarify
                </button>
                <button 
                  onClick={() => alert("Manual overrides launched. Add handwritten corrections.")}
                  className="bg-white/10 hover:bg-white/20 border border-white/5 text-white py-2 px-2.5 rounded-xl flex items-center justify-center gap-1 cursor-pointer transition-all"
                >
                  <FileEdit className="w-3.5 h-3.5" /> Manual
                </button>
              </div>

              <button
                onClick={handleRejectPrescription}
                disabled={rejectionActive}
                className="w-full bg-[#ba1a1a]/10 hover:bg-[#ba1a1a]/35 text-[#ffdad6] hover:text-white border border-[#ba1a1a]/30 hover:border-transparent py-2 px-4 rounded-xl text-[10px] font-bold uppercase transition-all tracking-wider flex items-center justify-center gap-1 cursor-pointer"
              >
                <X className="w-4 h-4" /> Reject Prescription
              </button>

              {/* Dispensing margin stats */}
              <div className="border-t border-white/10 pt-3 mt-3 flex justify-between items-center text-[10px] font-mono font-semibold text-gray-400">
                <div className="flex flex-col">
                  <span>EST. MARGIN</span>
                  <span className="text-white font-bold text-xs mt-0.5">+$14.20</span>
                </div>
                <div className="flex flex-col text-right">
                  <span>TAT SPEED</span>
                  <span className="text-[#8df5e4] font-bold text-xs mt-0.5">2.4m</span>
                </div>
              </div>

            </div>

          </div>
        </div>

      </div>

      {/* Interactive clarification call slide overlay */}
      {clarifyActive && (
        <div className="fixed inset-0 bg-[#101c29]/75 backdrop-blur-xs flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-2xl max-w-sm w-full p-6 space-y-4 shadow-2xl relative border-t-4 border-[#1a73e8]">
            <h3 className="font-extrabold text-sm text-[#0d47a1]">Doctor Liaison Clarification</h3>
            <p className="text-xs leading-relaxed text-[#414754] font-semibold">
              Dialing cardiologist <span className="font-bold text-[#101c29]">Dr. Budi Santoso</span> directly to review interaction between Warfarin 2mg + Aspirin 81mg on patient RM 88-23-41:
            </p>
            <div className="bg-[#f0f4f8] p-3 rounded-xl border border-[#dde3ea] flex justify-between items-center">
              <span className="font-mono text-xs font-bold text-[#101c29]">+62 821-2344-9900</span>
              <span className="text-[9px] uppercase tracking-wide bg-green-50 text-green-600 font-extrabold px-2 py-0.5 rounded border border-green-200">Clinical Direct</span>
            </div>
            <div className="flex gap-2">
              <button 
                onClick={() => {
                  alert("Voice bridge complete. Connection logged.");
                  setClarifyActive(false);
                }}
                className="flex-1 bg-[#1a73e8] hover:bg-[#1a73e8]/90 text-white font-bold text-xs py-2 px-4 rounded-lg cursor-pointer"
              >
                Establish Voice Call
              </button>
              <button 
                onClick={() => setClarifyActive(false)}
                className="bg-gray-100 hover:bg-gray-200 text-[#414754] font-bold text-xs py-2 px-4 rounded-lg cursor-pointer"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}

    </div>
  );
}
