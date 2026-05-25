import React, { useState } from 'react';
import { 
  Lock, 
  Eye, 
  EyeOff, 
  Building2, 
  UserSquare, 
  ArrowRight, 
  Smartphone,
  ShieldCheck,
  LifeBuoy,
  FileLock,
  Sparkles
} from 'lucide-react';

interface LoginScreenProps {
  onLoginSuccess: () => void;
}

export default function LoginScreen({ onLoginSuccess }: LoginScreenProps) {
  const [hospitalId, setHospitalId] = useState<string>('HOSP-8829-X');
  const [username, setUsername] = useState<string>('dr.sarah_chen');
  const [password, setPassword] = useState<string>('••••••••••••');
  const [showPassword, setShowPassword] = useState<boolean>(false);
  const [errorText, setErrorText] = useState<string | null>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!username || !hospitalId) {
      setErrorText('All core clinical authorization fields are mandatory.');
      return;
    }
    onLoginSuccess();
  };

  const handleQuickBypass = () => {
    setHospitalId('HOSP-8829-X');
    setUsername('dr.sarah_chen');
    setPassword('demopharmacore');
    onLoginSuccess();
  };

  return (
    <div className="min-h-screen relative overflow-hidden bg-[#f0f4f8] font-sans flex items-center justify-center">
      {/* Decorative Blur Spheres */}
      <div className="absolute -top-24 -left-24 w-96 h-96 bg-[#1a73e8] opacity-5 rounded-full blur-3xl"></div>
      <div className="absolute -bottom-24 -right-24 w-96 h-96 bg-[#006a5f] opacity-5 rounded-full blur-3xl"></div>

      <main className="w-full max-w-[1100px] bg-white rounded-2xl shadow-xl overflow-hidden grid grid-cols-1 lg:grid-cols-12 border border-[#dde3ea]">
        
        {/* Left Side: Login Form panel (Col span 7) */}
        <div className="lg:col-span-7 p-8 md:p-12 flex flex-col justify-between">
          
          {/* Logo Brand Header */}
          <div className="text-center lg:text-left mb-6">
            <div className="inline-flex items-center justify-center w-12 h-12 bg-[#005bbf] rounded-xl mb-3.5 shadow px-2">
              {/* Simple Medical Symbol representation with cross */}
              <span className="text-white text-xl font-extrabold">+</span>
            </div>
            <h1 className="text-xl font-extrabold text-[#0d47a1] tracking-tight">PharmaCore AI</h1>
            <p className="text-xs text-[#414754] font-medium mt-0.5">Clinical Decision Support & Inventory Intelligence</p>
          </div>

          {/* Core Login form wrapper */}
          <div className="space-y-5">
            
            {/* Secure badging badge */}
            <div className="flex justify-center lg:justify-start">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#008678] text-white font-mono text-[9px] font-extrabold tracking-wider uppercase">
                <ShieldCheck className="w-3.5 h-3.5" /> Secure HIPAA Session
              </span>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4">
              
              {errorText && (
                <p className="text-xs font-bold text-[#e53935] bg-[#ffdad6] p-2.5 rounded-lg border border-red-300">
                  {errorText}
                </p>
              )}

              {/* Hospital ID */}
              <div className="space-y-1.5">
                <label className="text-[11px] font-extrabold text-[#101c29] uppercase tracking-wider">Hospital ID</label>
                <div className="relative">
                  <Building2 className="absolute left-3.5 top-1/2 -translate-y-1/2 text-[#414754] w-4.5 h-4.5" />
                  <input
                    type="text"
                    required
                    value={hospitalId}
                    onChange={(e) => setHospitalId(e.target.value)}
                    placeholder="HOSP-8829-X"
                    className="w-full pl-11 pr-4 py-3 bg-[#f8f9ff] border border-[#dde3ea] rounded-xl focus:ring-2 focus:ring-[#1a73e8]/25 outline-none text-xs font-semibold text-[#101c29]"
                  />
                </div>
              </div>

              {/* Username */}
              <div className="space-y-1.5">
                <label className="text-[11px] font-extrabold text-[#101c29] uppercase tracking-wider">Username</label>
                <div className="relative">
                  <UserSquare className="absolute left-3.5 top-1/2 -translate-y-1/2 text-[#414754] w-4.5 h-4.5" />
                  <input
                    type="text"
                    required
                    value={username}
                    onChange={(e) => setUsername(e.target.value)}
                    placeholder="dr.sarah_chen"
                    className="w-full pl-11 pr-4 py-3 bg-[#f8f9ff] border border-[#dde3ea] rounded-xl focus:ring-2 focus:ring-[#1a73e8]/25 outline-none text-xs font-semibold text-[#101c29]"
                  />
                </div>
              </div>

              {/* Password */}
              <div className="space-y-1.5">
                <div className="flex justify-between items-center text-[10px] font-bold">
                  <label className="text-[#101c29] uppercase tracking-wider">Password</label>
                  <a href="#" className="text-[#1a73e8] hover:underline" onClick={(e) => { e.preventDefault(); alert("Contact central HIPAA admin desk to reset credential credentials."); }}>Forgot Password?</a>
                </div>
                <div className="relative">
                  <Lock className="absolute left-3.5 top-1/2 -translate-y-1/2 text-[#414754] w-4.5 h-4.5" />
                  <input
                    type={showPassword ? 'text' : 'password'}
                    required
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="••••••••••••"
                    className="w-full pl-11 pr-11 py-3 bg-[#f8f9ff] border border-[#dde3ea] rounded-xl focus:ring-2 focus:ring-[#1a73e8]/25 outline-none text-xs font-semibold font-mono text-[#101c29]"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-[#414754] hover:text-[#005bbf]"
                  >
                    {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                  </button>
                </div>
              </div>

              {/* Action buttons */}
              <div className="pt-2">
                <button
                  type="submit"
                  className="w-full bg-[#1a73e8] hover:bg-[#1a73e8]/90 text-white py-3 px-4 rounded-xl font-bold text-xs flex items-center justify-center gap-2 shadow hover:shadow-lg transition-all cursor-pointer"
                >
                  SIGN IN <ArrowRight className="w-4.5 h-4.5" />
                </button>
              </div>

              {/* MFA support toggle option */}
              <div className="pt-3 border-t border-[#dde3ea] text-center">
                <button
                  type="button"
                  onClick={() => alert("MFA hardware authenticator bridge requested safely. Approve on prompt.")}
                  className="w-full flex items-center justify-center gap-1.5 py-2 px-4 rounded-xl border border-[#1a73e8] text-[#1a73e8] font-bold text-[10px] uppercase tracking-wider hover:bg-[#1a73e8]/5 transition-colors cursor-pointer"
                >
                  <Smartphone className="w-3.5 h-3.5" /> Setup Multi-Factor Authentication
                </button>
              </div>

            </form>

            {/* Quick Demo Bypass option */}
            <div className="bg-[#eef4ff] border border-[#dde9fb] p-3 rounded-xl flex items-center justify-between gap-2.5">
              <div className="flex gap-2 items-center">
                <Sparkles className="w-4.5 h-4.5 text-[#1a73e8]" />
                <div className="text-[11px] font-semibold text-[#101c29]">
                  <p className="font-bold text-[#0d47a1]">Clinical Quick Bypass</p>
                  <p className="text-gray-400 mt-0.5">Skip passwords to view Dr. Sarah's commands</p>
                </div>
              </div>
              <button
                type="button"
                onClick={handleQuickBypass}
                className="bg-[#1a73e8] hover:bg-[#1a73e8]/90 text-white py-1.5 px-3 rounded-lg text-[10px] font-bold tracking-wide uppercase transition-all shadow-sm"
              >
                Go Live
              </button>
            </div>

          </div>

          {/* HIPAA Security credits footers */}
          <div className="mt-6 flex flex-col items-center gap-3">
            <div className="flex items-center gap-1.5 opacity-70">
              {/* Enterprise Oracle Protected credit line */}
              <span className="inline-block w-2.5 h-2.5 rounded-full bg-red-600"></span>
              <p className="font-mono text-[9px] text-[#414754] uppercase tracking-wider font-semibold">Protected by Oracle Clinical Cloud Shield</p>
            </div>
            
            <div className="flex gap-4 text-[9px] font-mono tracking-wider text-gray-400">
              <a href="#" onClick={(e) => e.preventDefault()} className="hover:text-[#1a73e8]">PRIVACY POLICY</a>
              <span>•</span>
              <a href="#" onClick={(e) => e.preventDefault()} className="hover:text-[#1a73e8]">CLINICAL STANDARDS</a>
              <span>•</span>
              <a href="#" onClick={(e) => e.preventDefault()} className="hover:text-[#1a73e8]">SYSTEM STATUS</a>
            </div>
          </div>

        </div>

        {/* Right Side: Mock hospital illustration visible on wide viewports (Col span 5) */}
        <div className="hidden lg:block lg:col-span-5 bg-[#e4efff]/45 relative">
          <div className="h-full w-full relative flex items-center justify-center p-8 overflow-hidden bg-cover bg-center">
            
            {/* The professional medicine laboratory header photo with crisp detail */}
            <img 
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuApOLDvbbke7aMchzOZ643HJn60puqaAAkyt_hkzLfoJTSEmrIS3HtG0sb7oeEDCIMhR1LrB9oPNMTTwoGiF9bBkiuC8xXfqSFUk-L64VJc_Q51hN5qBFaS8tXpt-da2RPZlSy08VSNTuAGt4zgx0Erw8jPCEN-0b8IbaZbHzroRuZ0meqoe7JsiI-Ycmaiy7SJptWjm5dqn1MkrvAnGcWA5A9YhgAto0_VslJ_ftC0UPVwz9wEYITDa9SAVqaKk6hCMf23YmV65_A"
              alt="Sterile Pharmacy and Laboratory Ward Photograph"
              className="w-full h-full object-cover rounded-xl shadow-lg brightness-95 filter"
              referrerPolicy="no-referrer"
            />
            
            {/* Overlay Gradient bar */}
            <div className="absolute inset-0 bg-gradient-to-t from-[#101c29]/60 to-transparent m-8 rounded-xl pointer-events-none flex flex-col justify-end p-6 text-white text-xs font-semibold leading-relaxed">
              <p className="font-mono text-[9px] uppercase tracking-widest text-[#8df5e4]">Decision Support Suite</p>
              <h4 className="text-sm font-extrabold mt-1 text-white leading-snug">Empowering hospital pharmacists with real-time AI and precision diagnostics.</h4>
            </div>

          </div>
        </div>

      </main>
    </div>
  );
}
