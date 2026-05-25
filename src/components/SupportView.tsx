import React, { useState } from 'react';
import { 
  HelpCircle, 
  MessageSquare, 
  BookOpen, 
  PhoneCall, 
  Search, 
  Send,
  Loader2,
  CheckCircle,
  LifeBuoy
} from 'lucide-react';

export default function SupportView() {
  const [supportQuery, setSupportQuery] = useState<string>('');
  const [chatLog, setChatLog] = useState<Array<{ sender: 'USER' | 'ASSISTANT', text: string }>>([
    { sender: 'ASSISTANT', text: 'Selamat siang! I am your PharmaCore Clinical Support Agent. How can I assist you with the dashboard, OCR scanner, voice logs, or inventory configurations today?' }
  ]);
  const [isTyping, setIsTyping] = useState<boolean>(false);

  // Simple static clinical rules engine for responsive fast support demo
  const handleSupportSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!supportQuery.trim()) return;

    const userText = supportQuery;
    const updatedLog = [...chatLog, { sender: 'ASSIST', text: userText } as any];
    setChatLog(updatedLog);
    setSupportQuery('');
    setIsTyping(true);

    setTimeout(() => {
      let botResponse = "Terima kasih atas pertanyaannya. I've logged your query on PharmaCore HIPAA compliance ticketing system. Clinician Sarah Chen will follow up if required.";
      const lowerText = userText.toLowerCase();

      if (lowerText.includes('dosage') || lowerText.includes('dosis')) {
        botResponse = "Untuk mengubah konfigurasi dosis obat, Anda dapat menavigasi ke tab 'Inventory', klik obat yang sesuai, dan setel dosis standar yang direkomendasikan pada panel sebelah kanan.";
      } else if (lowerText.includes('ocr') || lowerText.includes('scan') || lowerText.includes('handwriting')) {
        botResponse = "OCR Parsing Engine kami didukung oleh model multimodal Google Gemini Pro. Anda dapat memilih modul 'OCR Processing', menaruh berkas pindaian fax, dan sistem akan mengonversi tulisan tangan dokter secara otomatis.";
      } else if (lowerText.includes('warfarin') || lowerText.includes('interaction') || lowerText.includes('alergi')) {
        botResponse = "Peringatan interaksi obat dipicu secara otomatis oleh sistem kami berdasarkan database farmakope klinis. Jika ada risiko 'Aspirin + Warfarin', sistem menyarankan substitusi instan ke Clopidogrel 75mg.";
      } else if (lowerText.includes('password') || lowerText.includes('mfa')) {
        botResponse = "Untuk menyetel otentikasi multi-faktor (MFA), silakan klik tombol 'Setup Multi-Factor Authentication' pada layar login, atau hubungi administrator departemen IT Rumah Sakit Anda.";
      }

      setChatLog(prev => [...prev, { sender: 'ASSISTANT', text: botResponse }]);
      setIsTyping(false);
    }, 1200);
  };

  const faqs = [
    { q: 'Bagaimana cara melakukan Take Over pada Voice Agent?', a: 'Saat memantau transkripsi langsung di modul "Voice Agent", klik tombol biru "TAKE OVER" di pojok kanan atas untuk menghubungkan panggilan langsung ke telepon Anda.' },
    { q: 'Apakah database inventori obat diperbarui secara riil?', a: 'Ya, modul "Inventory" disinkronkan langsung dengan Sistem Informasi Rumah Sakit (SIRS) dan diperbarui setiap jam 04:30 pagi.' },
    { q: 'Bagaimana AI Copilot menyarankan alternatif obat?', a: 'AI Copilot membandingkan efikasi klinis, masa paruh (half-life), cakupan formularium nasional (FORNAS), serta sisa stok di apotek guna memilih kandidat substitusi yang paling aman.' }
  ];

  return (
    <div className="space-y-6 font-sans">
      
      {/* Overview Header banner */}
      <div className="pb-3 border-b border-[#dde3ea]">
        <span className="text-[10px] uppercase font-extrabold text-[#414754] tracking-wider font-mono">Operations Helpdesk</span>
        <h2 className="text-lg font-extrabold text-[#0d47a1] tracking-tight">Clinical Support Center</h2>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        
        {/* Left column: FAQs: span-7 */}
        <div className="lg:col-span-7 space-y-6">
          
          <div className="bg-white p-5 rounded-2xl border border-[#dde3ea] shadow-sm space-y-4">
            <div className="flex items-center gap-2 text-[#0d47a1]">
              <BookOpen className="w-5 h-5" />
              <h3 className="font-extrabold text-xs uppercase tracking-wider">Frequently Asked Questions</h3>
            </div>

            <div className="space-y-4">
              {faqs.map((faq, idx) => (
                <div key={idx} className="space-y-1.5 border-b pb-3.5 last:border-b-0 last:pb-0 font-semibold text-xs text-[#101c29]">
                  <p className="text-[#1a73e8] font-bold">Q: {faq.q}</p>
                  <p className="text-gray-500 leading-normal font-semibold">A: {faq.a}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Contact help line box card */}
          <div className="bg-[#dde9fb] p-5 rounded-2xl border border-blue-100 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 text-xs font-semibold text-[#0d47a1]">
            <div className="flex gap-3">
              <div className="bg-white p-2.5 rounded-xl text-[#1a73e8]">
                <PhoneCall className="w-5 h-5 text-[#1a73e8]" />
              </div>
              <div>
                <p className="font-bold">Tele-Pharmacist Direct Bridge</p>
                <p className="text-[#414754] text-[11px] font-semibold mt-1">Dedicated phone hotline for hospital pharmacy technicians.</p>
              </div>
            </div>
            <span className="bg-[#1a73e8] text-white px-4 py-2 rounded-lg text-[10px] font-bold text-center tracking-wider uppercase whitespace-nowrap select-none">
              Dial Code: 2901
            </span>
          </div>

        </div>

        {/* Right column: Interactive support bot: span-5 */}
        <div className="lg:col-span-5">
          <div className="bg-white rounded-2xl border border-[#dde3ea] shadow-sm overflow-hidden h-[450px] flex flex-col justify-between">
            <div className="p-4 bg-[#f0f4f8] border-b border-[#dde3ea] flex items-center justify-between">
              <div className="flex items-center gap-2">
                <MessageSquare className="w-5 h-5 text-[#1a73e8]" />
                <span className="font-bold text-xs text-[#0d47a1]">Interact with Support Copilot</span>
              </div>
              <span className="w-2 h-2 rounded-full bg-green-500"></span>
            </div>

            {/* Chat list viewport */}
            <div className="flex-1 overflow-y-auto p-4 space-y-4 bg-gray-50/50">
              {chatLog.map((msg, idx) => (
                <div 
                  key={idx}
                  className={`flex flex-col max-w-[85%] ${
                    msg.sender === 'ASSISTANT' ? 'items-start' : 'items-end ml-auto'
                  }`}
                >
                  <div className={`p-3 rounded-xl text-xs font-semibold leading-relaxed border ${
                    msg.sender === 'ASSISTANT' 
                      ? 'bg-white text-[#101c29] border-[#dde3ea] rounded-tl-none' 
                      : 'bg-[#1a73e8] text-white border-transparent rounded-tr-none'
                  }`}>
                    {msg.text}
                  </div>
                </div>
              ))}

              {isTyping && (
                <div className="flex gap-2 items-center text-xs text-gray-400 font-semibold pl-1 font-mono">
                  <Loader2 className="w-4 h-4 animate-spin text-gray-400" />
                  <span>Support AI composing clinical notes...</span>
                </div>
              )}
            </div>

            {/* Prompt form trigger */}
            <form onSubmit={handleSupportSubmit} className="p-3 bg-white border-t border-[#dde3ea] flex gap-2">
              <input
                type="text"
                value={supportQuery}
                onChange={(e) => setSupportQuery(e.target.value)}
                placeholder="Ask about OCR, taking over, dosages..."
                className="flex-1 bg-[#f0f4f8] border border-[#dde3ea] hover:border-gray-300 rounded-lg px-3 py-2 text-xs font-semibold focus:outline-none focus:ring-1 focus:ring-[#1a73e8] text-[#101c29]"
              />
              <button 
                type="submit"
                className="bg-[#1a73e8] hover:bg-[#005bbf] text-white p-2.5 rounded-lg cursor-pointer transition-colors"
                title="Send ticket prompt"
              >
                <Send className="w-4.5 h-4.5" />
              </button>
            </form>
          </div>
        </div>

      </div>

    </div>
  );
}
