import React, { useState } from 'react';
import { 
  Scan, 
  Upload, 
  FileCheck, 
  Sparkles, 
  ArrowRight, 
  Loader2, 
  Terminal,
  CheckCircle,
  FileSpreadsheet
} from 'lucide-react';

interface OCRProcessingViewProps {
  onSuccessRoute: (newItem: any) => void;
}

export default function OCRProcessingView({ onSuccessRoute }: OCRProcessingViewProps) {
  const [selectedScanId, setSelectedScanId] = useState<string | null>(null);
  const [isScanning, setIsScanning] = useState<boolean>(false);
  const [outputJSON, setOutputJSON] = useState<string>('');
  const [scannedData, setScannedData] = useState<any | null>(null);
  const [successNotif, setSuccessNotif] = useState<string | null>(null);

  const demoScans = [
    {
      id: 'scan-1',
      title: 'Rx Scribble 1 - Elena R.',
      patientName: 'Elena Rodriguez',
      medication: 'Metformin 500mg',
      priority: 'KRITIS',
      notes: 'Take 1 tab three times daily after meals.',
      confidence: '99.4%',
      scribbleText: 'Elena Rodriguez, Metformin 500mg, t.i.d. p.c. (Severe Type 2 diabetes)'
    },
    {
      id: 'scan-2',
      title: 'Rx Scribble 2 - Mark T.',
      patientName: 'Mark Thompson',
      medication: 'Lisinopril 10mg',
      priority: 'TINGGI',
      notes: '1 tab once daily in morning.',
      confidence: '97.1%',
      scribbleText: 'Mark T. Lisinopril 10mg tab daily A.M. (Refractory HTN)'
    },
    {
      id: 'scan-3',
      title: 'Rx Scribble 3 - Sarah J.',
      patientName: 'Sarah Jenkins',
      medication: 'Amoxicillin 250mg',
      priority: 'NORMAL',
      notes: '1 cap every 8 hours for 7 days.',
      confidence: '98.8%',
      scribbleText: 'Sarah Jenkins, Amox 250mg cap, 1 cap q8h for 7d (Acute sinusitis)'
    }
  ];

  const handleStartOCRProcess = (scan: typeof demoScans[0]) => {
    setSelectedScanId(scan.id);
    setIsScanning(true);
    setScannedData(null);
    setOutputJSON('');

    // Simulate scanning laser and JSON stream typing
    setTimeout(() => {
      setIsScanning(false);
      const dataObj = {
        patient: scan.patientName,
        drug: scan.medication,
        dosage_regimen: scan.notes,
        priority_routing: scan.priority,
        verification_confidence: scan.confidence,
        status: "PARSED_SUCCESSFULLY",
        auditedBy: "PharmaCore OCR OCR-V4"
      };

      setScannedData(dataObj);
      setOutputJSON(JSON.stringify(dataObj, null, 2));
    }, 2800);
  };

  const handleRouteToQueue = () => {
    if (!scannedData) return;
    
    const queueItem = {
      rxId: `RX-88${Math.floor(100 + Math.random() * 900)}`,
      patientName: scannedData.patient,
      medication: scannedData.drug,
      status: 'AWAITING REVIEW',
      priority: scannedData.priority_routing,
      agentPhase: 'Pharmacist Check',
      eta: '10:00'
    };

    onSuccessRoute(queueItem);
    setSuccessNotif(`Successfully routed prescription record to main review queue in Command Center: ${scannedData.patient} - ${scannedData.drug}`);
    
    // Clear
    setScannedData(null);
    setOutputJSON('');
    setSelectedScanId(null);

    setTimeout(() => {
      setSuccessNotif(null);
    }, 4500);
  };

  return (
    <div className="space-y-6 font-sans">
      
      {/* Success router notification badge */}
      {successNotif && (
        <div className="bg-[#dde9fb] border-l-4 border-[#0d47a1] text-[#0d47a1] p-4 rounded-r-xl rounded-l-none shadow flex items-center gap-3 animate-bounce text-xs font-extrabold">
          <CheckCircle className="w-5 h-5 text-[#1a73e8]" />
          <span>{successNotif}</span>
        </div>
      )}

      {/* Top Banner overview */}
      <div className="pb-3 border-b border-[#dde3ea]">
        <span className="text-[10px] uppercase font-extrabold text-[#414754] tracking-wider font-mono">OCR Engine Station</span>
        <h2 className="text-lg font-extrabold text-[#0d47a1] tracking-tight">Prescription Handwriting Recognition</h2>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        
        {/* Left Section: Scans Selector Table & Preview: span 7 */}
        <div className="lg:col-span-7 space-y-6">
          <div className="bg-white p-5 rounded-2xl border border-[#dde3ea] shadow-sm">
            <h3 className="font-extrabold text-[#0d47a1] text-xs uppercase tracking-wider mb-3">Select Scribbled handwritten document to Scan</h3>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
              {demoScans.map((scan) => {
                const isActive = selectedScanId === scan.id;
                return (
                  <button
                    key={scan.id}
                    onClick={() => handleStartOCRProcess(scan)}
                    disabled={isScanning}
                    className={`p-4 rounded-xl text-left border cursor-pointer hover:shadow-md transition-all space-y-2 flex flex-col justify-between h-40 ${
                      isActive 
                        ? 'border-[#1a73e8] bg-[#1a73e8]/5 shadow-sm' 
                        : 'border-[#dde3ea] hover:bg-gray-50 bg-white'
                    }`}
                  >
                    <div>
                      <p className="font-bold text-[12px] text-[#101c29]">{scan.title}</p>
                      <p className="text-[10px] text-gray-500 font-medium italic mt-2">"{scan.scribbleText.slice(0, 48)}..."</p>
                    </div>
                    <span className="text-[9px] font-extrabold text-[#1a73e8] bg-[#dde9fb] px-2 py-0.5 rounded uppercase self-start">
                      Select Fax
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Hologram Scanner Area */}
          <div className="bg-[#101c29] text-white p-6 rounded-2xl border border-white/5 relative overflow-hidden h-[260px] flex flex-col justify-center items-center shadow-lg">
            
            {/* Scanned handwritten simulation */}
            {selectedScanId ? (
              <div className="space-y-4 text-center z-10 w-full max-w-md">
                <p className="text-[10px] text-[#adc7ff] uppercase font-mono tracking-widest">Digitalizing Fax Source Stream</p>
                <div className="bg-white/10 p-5 rounded-xl border border-white/10 relative overflow-hidden font-mono text-center">
                  <p className="text-xs font-bold font-sans italic">
                    "{demoScans.find(s => s.id === selectedScanId)?.scribbleText}"
                  </p>

                  {/* Absolute scanning green laser line overlay */}
                  {isScanning && (
                    <div className="absolute top-0 left-0 w-full h-[3px] bg-green-400 opacity-80 blur-[2px] animate-[bounce_1.4s_infinite_ease-in-out]"></div>
                  )}
                </div>

                {isScanning ? (
                  <div className="flex items-center gap-2 justify-center text-xs font-bold text-[#adc7ff]">
                    <Loader2 className="w-4 h-4 animate-spin" />
                    <span>Gemini Core parsing handwritten physician notes...</span>
                  </div>
                ) : (
                  <div className="text-xs font-bold text-green-400 flex items-center justify-center gap-1.5">
                    <CheckCircle className="w-4 h-4 text-green-400" />
                    <span>Scribble successfully decoded with {demoScans.find(s => s.id === selectedScanId)?.confidence} confidence</span>
                  </div>
                )}
              </div>
            ) : (
              <div className="text-center space-y-4 text-[#adc7ff]/70 max-w-sm z-10">
                <Upload className="w-12 h-12 text-[#adc7ff] mx-auto animate-bounce" />
                <div>
                  <p className="text-sm font-bold text-white">Interactive OCR Terminal Ready</p>
                  <p className="text-xs text-gray-400 font-medium leading-relaxed mt-1">
                    Select one of our demo scribbles above to see the automated handwriting recognizing algorithm decrypt the clinical prescription.
                  </p>
                </div>
              </div>
            )}

            {/* Background design matrix */}
            <div className="absolute inset-0 bg-radial-gradient opacity-5"></div>
          </div>
        </div>

        {/* Right Section: Parser Console & Router Output: span 5 */}
        <div className="lg:col-span-5">
          <div className="bg-[#101c29] text-white rounded-2xl shadow-xl overflow-hidden min-h-[440px] flex flex-col justify-between p-5">
            <div>
              <div className="flex items-center justify-between pb-3 border-b border-white/10 mb-4 text-[#adc7ff]">
                <div className="flex items-center gap-2 font-mono">
                  <Terminal className="w-4 h-4" />
                  <span className="text-[11px] font-bold tracking-widest font-mono uppercase">AI Structured Output JSON</span>
                </div>
                <span className="text-[9px] font-bold text-xs">V4.2-Live</span>
              </div>

              {/* Console logs */}
              {outputJSON ? (
                <pre className="font-mono text-[11px] leading-relaxed text-[#8df5e4] bg-white/5 p-4 rounded-xl border border-white/10 overflow-x-auto whitespace-pre-wrap max-h-[280px]">
                  {outputJSON}
                </pre>
              ) : isScanning ? (
                <div className="py-20 flex flex-col items-center justify-center text-gray-400 gap-2">
                  <Loader2 className="w-8 h-8 animate-spin text-[#adc7ff]" />
                  <span className="text-xs font-semibold">Broadcasting parsing token stream...</span>
                </div>
              ) : (
                <div className="py-20 text-center text-xs text-gray-500 font-semibold leading-relaxed">
                  Await input scan trigger... <br />Parsed parameters will compile here into an AI-compliant JSON database schema.
                </div>
              )}
            </div>

            {/* Approved Action bottom bar */}
            {scannedData && !isScanning && (
              <div className="space-y-3 mt-6 pt-4 border-t border-white/10">
                <div className="bg-white/5 p-3 rounded-lg text-xs leading-relaxed font-semibold">
                  <p className="text-[9px] text-[#adc7ff] uppercase">Detected Patient</p>
                  <p className="font-bold text-white mt-0.5">{scannedData.patient} — {scannedData.drug}</p>
                </div>

                <button
                  onClick={handleRouteToQueue}
                  className="w-full bg-[#1a73e8] hover:bg-[#1a73e8]/90 text-white font-bold text-xs py-3 rounded-xl flex items-center justify-center gap-2 transition-all cursor-pointer shadow-md"
                >
                  <FileCheck className="w-4 h-4" /> Route to Dispensing Queue
                </button>
              </div>
            )}
          </div>
        </div>

      </div>

    </div>
  );
}
