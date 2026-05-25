import React, { useState } from 'react';
import { 
  Warehouse, 
  Search, 
  ArrowRightLeft, 
  Plus, 
  Download, 
  Bot, 
  Sparkles, 
  TrendingUp, 
  Check, 
  AlertTriangle,
  Info,
  ShoppingCart,
  Clock,
  Trash2,
  CheckCircle2,
  Zap,
  ShieldAlert
} from 'lucide-react';
import { StockItem, SubstitutionCandidate, ProcurementOrder } from '../types';
import { initialStockItems, substitutionCandidates, initialProcurementOrders } from '../data';

export default function InventoryView() {
  const [activeSubTab, setActiveSubTab] = useState<'STOCK' | 'PROCUREMENT'>('STOCK');
  const [stockItems, setStockItems] = useState<StockItem[]>(initialStockItems);
  const [selectedStock, setSelectedStock] = useState<StockItem>(initialStockItems[1]); // Default to Amoxicillin (0 units)
  const [candidates, setCandidates] = useState<SubstitutionCandidate[]>(substitutionCandidates);
  const [selectedCandidate, setSelectedCandidate] = useState<SubstitutionCandidate>(substitutionCandidates[0]);
  
  // State for procurement orders
  const [procurementOrders, setProcurementOrders] = useState<ProcurementOrder[]>(initialProcurementOrders);
  const [selectedProcurement, setSelectedProcurement] = useState<ProcurementOrder>(initialProcurementOrders[0]);
  
  const [broadcastDone, setBroadcastDone] = useState<string | null>(null);
  const [addStockActive, setAddStockActive] = useState<boolean>(false);
  const [addProcurementActive, setAddProcurementActive] = useState<boolean>(false);

  // Stock Form states
  const [formName, setFormName] = useState('');
  const [formQty, setFormQty] = useState<number>(100);
  const [formCategory, setFormCategory] = useState('Anti-Infective');
  const [formDosage, setFormDosage] = useState('500mg');

  // Procurement Form states
  const [procName, setProcName] = useState('');
  const [procQty, setProcQty] = useState<number>(1000);
  const [procSource, setProcSource] = useState<'AI Auto-Order' | 'Staff Manual'>('Staff Manual');
  const [procPriority, setProcPriority] = useState<'CITO' | 'Standard'>('Standard');
  const [procDetail, setProcDetail] = useState('');

  const handlePushBroadcast = () => {
    setBroadcastDone(`${selectedCandidate.medication} has been broadcasted to all active AI Copilots. Real-time substitution protocol deployed.`);
    setTimeout(() => {
      setBroadcastDone(null);
    }, 4000);
  };

  const handleAddStockSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formName) return;

    const newItem: StockItem = {
      id: `st-${Date.now()}`,
      medication: formName,
      dosage: formDosage || '500mg',
      form: 'Tablet',
      category: formCategory,
      coverage: 'FORNAS',
      stockLevel: formQty,
      status: formQty === 0 ? 'KRITIS' : formQty < 50 ? 'TINGGI' : 'NORMAL'
    };

    setStockItems([...stockItems, newItem]);
    setSelectedStock(newItem);
    setAddStockActive(false);
    setFormName('');
    setFormQty(100);
  };

  const handleAddProcurementSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!procName) return;

    const newOrder: ProcurementOrder = {
      id: `REQ-24-${Math.floor(100 + Math.random() * 900)}`,
      medication: procName,
      quantity: `${procQty.toLocaleString()} units`,
      source: procSource,
      sourceDetail: procDetail || (procSource === 'AI Auto-Order' ? 'AI triggered prediction' : 'Manual staff override request'),
      priority: procPriority,
      status: 'Awaiting Approval',
      timestamp: 'Today, ' + new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };

    setProcurementOrders([newOrder, ...procurementOrders]);
    setSelectedProcurement(newOrder);
    setAddProcurementActive(false);
    setProcName('');
    setProcQty(1000);
    setProcSource('Staff Manual');
    setProcPriority('Standard');
    setProcDetail('');
  };

  const handleApproveProcurement = (id: string) => {
    setProcurementOrders(prev => prev.map(order => {
      if (order.id === id) {
        return { ...order, status: 'Sent to Procurement' };
      }
      return order;
    }));
    setSelectedProcurement(prev => prev.id === id ? { ...prev, status: 'Sent to Procurement' } : prev);
    setBroadcastDone(`Order ID ${id} has been fully approved & dispatched to biological warehouses.`);
    setTimeout(() => setBroadcastDone(null), 3500);
  };

  const handleUpgradeToCITO = (id: string) => {
    setProcurementOrders(prev => prev.map(order => {
      if (order.id === id) {
        return { ...order, priority: 'CITO' };
      }
      return order;
    }));
    setSelectedProcurement(prev => prev.id === id ? { ...prev, priority: 'CITO' } : prev);
  };

  const handleDeleteProcurement = (id: string) => {
    const remaining = procurementOrders.filter(order => order.id !== id);
    setProcurementOrders(remaining);
    if (selectedProcurement.id === id && remaining.length > 0) {
      setSelectedProcurement(remaining[0]);
    }
    setBroadcastDone(`Procurement Request ${id} has been cancelled.`);
    setTimeout(() => setBroadcastDone(null), 3000);
  };

  return (
    <div className="space-y-6 font-sans">
      {/* Dynamic broad alert */}
      {broadcastDone && (
        <div className="bg-[#dde9fb] border-l-4 border-[#1a73e8] text-[#0d47a1] p-4 rounded-r-xl rounded-l-none shadow flex items-center gap-3 animate-pulse">
          <Warehouse className="w-5 h-5 text-[#1a73e8] shrink-0" />
          <span className="text-xs font-extrabold">{broadcastDone}</span>
        </div>
      )}

      {/* Top action bar */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3 pb-3 border-b border-[#dde3ea]">
        <div>
          <span className="text-[10px] uppercase font-extrabold text-[#414754] tracking-wider font-mono">Central Pharmacy</span>
          <h2 className="text-lg font-extrabold text-[#0d47a1] tracking-tight">Drug Inventory Management</h2>
        </div>
        
        <div className="flex gap-2">
          <button 
            onClick={() => alert(activeSubTab === 'STOCK' ? "Dispensing inventory list exported as CSV report." : "Procurement active orders exported as CSV report.")}
            className="bg-white hover:bg-gray-50 text-[#1a73e8] border border-[#dde3ea] py-2 px-3.5 rounded-lg text-xs font-bold flex items-center gap-1.5 cursor-pointer shadow-sm"
          >
            <Download className="w-4 h-4" /> Export List
          </button>

          {activeSubTab === 'STOCK' ? (
            <button 
              onClick={() => setAddStockActive(true)}
              className="bg-[#1a73e8] hover:bg-[#1a73e8]/90 text-white py-2 px-3.5 rounded-lg text-xs font-bold flex items-center gap-1.5 cursor-pointer shadow-sm animate-fade-in"
            >
              <Plus className="w-4 h-4" /> Add Stock Entry
            </button>
          ) : (
            <button 
              onClick={() => setAddProcurementActive(true)}
              className="bg-purple-600 hover:bg-purple-700 text-white py-2 px-3.5 rounded-lg text-xs font-bold flex items-center gap-1.5 cursor-pointer shadow-sm animate-fade-in"
            >
              <Plus className="w-4 h-4" /> Create Procurement Order
            </button>
          )}
        </div>
      </div>

      {/* Main Container Split Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        
        {/* Left main Stock List or Procurement: span-7 */}
        <div className="lg:col-span-7 bg-white rounded-2xl border border-[#dde3ea] shadow-sm overflow-hidden">
          
          {/* Subdivision toggle tabs */}
          <div className="flex items-center justify-between border-b border-[#dde3ea] px-4 bg-[#f0f4f8]">
            <div className="flex gap-4">
              <button
                onClick={() => setActiveSubTab('STOCK')}
                className={`py-3 text-[11px] font-extrabold tracking-wider uppercase border-b-2 transition-all cursor-pointer ${
                  activeSubTab === 'STOCK' 
                    ? 'border-[#1a73e8] text-[#1a73e8]' 
                    : 'border-transparent text-[#414754] hover:text-[#1a73e8]'
                }`}
              >
                Active Stock List
              </button>
              <button
                onClick={() => setActiveSubTab('PROCUREMENT')}
                className={`py-3 text-[11px] font-extrabold tracking-wider uppercase border-b-2 transition-all cursor-pointer ${
                  activeSubTab === 'PROCUREMENT' 
                    ? 'border-[#1a73e8] text-[#1a73e8]' 
                    : 'border-transparent text-[#414754] hover:text-[#1a73e8]'
                }`}
              >
                Procurement Orders
              </button>
            </div>
            
            {activeSubTab === 'STOCK' ? (
              <div className="text-[10px] bg-red-50 text-red-500 font-extrabold px-2.5 py-0.5 rounded border border-red-100">
                OUT-OF-STOCK ({stockItems.filter(s => s.stockLevel === 0).length})
              </div>
            ) : (
              <div className="text-[10px] bg-purple-50 text-purple-600 font-extrabold px-2.5 py-0.5 rounded border border-purple-100">
                PENDING APPROVAL ({procurementOrders.filter(p => p.status === 'Awaiting Approval').length})
              </div>
            )}
          </div>

          {/* ACTIVE STOCK LIST MODULE */}
          {activeSubTab === 'STOCK' && (
            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs font-semibold border-collapse">
                <thead>
                  <tr className="bg-[#f0f4f8] border-b border-[#dde3ea] text-[10px] font-extrabold text-[#414754] tracking-widest uppercase">
                    <th className="py-2.5 px-4 animate-fade-in">Drug Name / Dosage</th>
                    <th className="py-2.5 px-3">Category</th>
                    <th className="py-2.5 px-3">Insurance</th>
                    <th className="py-2.5 px-3">Stock Level</th>
                    <th className="py-2.5 px-4 text-right">Status</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-100">
                  {stockItems.map((item) => {
                    const isSelected = selectedStock.id === item.id;
                    return (
                      <tr 
                        key={item.id}
                        onClick={() => {
                          setSelectedStock(item);
                          // Update recommended baseline substitution candidate for realism
                          if (item.medication.toLowerCase() === 'warfarin') {
                            setSelectedCandidate({
                              id: 'sub-3',
                              medication: 'Heparin (UFH) IV',
                              matchPercentage: 91,
                              inStock: 800,
                              leadTime: 'Immediate',
                              indication: 'Rapid Anticoagulation',
                              halfLifeOriginal: '40h',
                              halfLifeSubstituted: '1.5h',
                              riskAlert: 'Mandatory clinical APTT testing scheduled and checked.'
                            });
                          } else if (item.medication.toLowerCase() === 'amoxicillin') {
                            setSelectedCandidate(substitutionCandidates[0]);
                          } else {
                            setSelectedCandidate(substitutionCandidates[1]);
                          }
                        }}
                        className={`cursor-pointer transition-colors ${
                          isSelected 
                            ? 'bg-[#1a73e8]/5 border-l-4 border-[#1a73e8]' 
                            : 'hover:bg-[#dde9fb]/20 border-l-4 border-transparent'
                        }`}
                      >
                        <td className="py-3 px-4">
                          <div className="flex items-center gap-1.5">
                            <span className="font-bold text-[#101c29]">{item.medication} {item.dosage}</span>
                            {item.starred && <span className="text-[#e53935] font-extrabold text-base leading-none">*</span>}
                          </div>
                          <span className="text-[10px] text-[#414754] font-semibold block mt-0.5">{item.form || 'Tab'}</span>
                        </td>
                        <td className="py-3 px-3 text-gray-500">{item.category}</td>
                        <td className="py-3 px-3">
                          <span className="bg-[#dde2f4] text-[#161c28] px-2 py-0.5 rounded text-[10px] font-bold">
                            {item.coverage}
                          </span>
                        </td>
                        <td className="py-3 px-3 font-mono font-bold text-[#101c29]">
                          <span className={item.stockLevel === 0 ? 'text-[#e53935] font-extrabold animate-pulse' : ''}>
                            {item.stockLevel.toLocaleString()} units
                          </span>
                        </td>
                        <td className="py-3 px-4 text-right">
                          <span className={`inline-block px-2.5 py-0.5 rounded-full text-[9px] font-extrabold text-white tracking-wide uppercase ${
                            item.status === 'KRITIS' ? 'bg-[#e53935]' :
                            item.status === 'TINGGI' ? 'bg-[#f57c00]' : 'bg-[#008678]'
                          }`}>
                            {item.status}
                          </span>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          )}

          {/* PROCUREMENT MODULE */}
          {activeSubTab === 'PROCUREMENT' && (
            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs font-semibold border-collapse">
                <thead>
                  <tr className="bg-[#f0f4f8] border-b border-[#dde3ea] text-[10px] font-extrabold text-[#414754] tracking-widest uppercase">
                    <th className="py-2.5 px-4">ID</th>
                    <th className="py-2.5 px-3">Medication</th>
                    <th className="py-2.5 px-3 text-right">Quantity</th>
                    <th className="py-2.5 px-3">Source</th>
                    <th className="py-2.5 px-3 text-center">Priority</th>
                    <th className="py-2.5 px-3">Status</th>
                    <th className="py-2.5 px-4">Timestamp</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-100">
                  {procurementOrders.map((order) => {
                    const isSelected = selectedProcurement.id === order.id;
                    return (
                      <tr 
                        key={order.id}
                        onClick={() => setSelectedProcurement(order)}
                        className={`cursor-pointer transition-colors ${
                          isSelected 
                            ? 'bg-[#1a73e8]/5 border-l-4 border-purple-600' 
                            : 'hover:bg-[#dde9fb]/20 border-l-4 border-transparent'
                        }`}
                      >
                        <td className="py-3.5 px-4 font-mono font-bold text-blue-600">{order.id}</td>
                        <td className="py-3.5 px-3">
                          <p className="font-bold text-[#101c29]">{order.medication}</p>
                        </td>
                        <td className="py-3.5 px-3 text-right font-mono font-bold text-gray-900">{order.quantity}</td>
                        <td className="py-3.5 px-3">
                          <span className={`inline-block px-2 py-0.5 rounded text-[9px] font-bold uppercase ${
                            order.source === 'AI Auto-Order' ? 'bg-indigo-100 text-indigo-700' : 'bg-gray-100 text-gray-700'
                          }`}>
                            {order.source}
                          </span>
                          <p className="text-[9px] text-[#414754]/80 mt-0.5 truncate max-w-[120px] font-medium">{order.sourceDetail}</p>
                        </td>
                        <td className="py-3.5 px-3 text-center">
                          {order.priority === 'CITO' ? (
                            <span className="inline-flex items-center gap-1 px-2 py-0.5 bg-red-500 text-white rounded text-[9px] font-bold uppercase">
                              <Zap className="w-2.5 h-2.5 fill-current" /> CITO
                            </span>
                          ) : (
                            <span className="inline-block px-2 py-0.5 bg-gray-200 text-gray-700 rounded text-[9px] font-bold uppercase">
                              Standard
                            </span>
                          )}
                        </td>
                        <td className="py-3.5 px-3">
                          <div className="flex items-center gap-1.5 font-bold text-[11px]">
                            <span className={`w-2 h-2 rounded-full ${
                              order.status === 'Sent to Procurement' ? 'bg-amber-500' :
                              order.status === 'Approved' ? 'bg-green-500' :
                              order.status === 'Awaiting Approval' ? 'bg-red-400' : 'bg-gray-400'
                            }`} />
                            <span className="text-[#101c29]">{order.status}</span>
                          </div>
                        </td>
                        <td className="py-3.5 px-4 text-gray-400 text-[10px]">{order.timestamp}</td>
                      </tr>
                    );
                  })}
                  {procurementOrders.length === 0 && (
                    <tr>
                      <td colSpan={7} className="py-8 text-center text-gray-400 font-semibold">
                        No active procurement orders found.
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          )}
        </div>

        {/* Right Active Detail Panel: span-5 */}
        <div className="lg:col-span-5">
          {activeSubTab === 'STOCK' ? (
            /* STOCK RECO PANEL */
            <div className="bg-white rounded-2xl border border-[#dde3ea] shadow-sm overflow-hidden animate-fade-in animate-duration-300">
              {/* Dark corporate navy copilot section */}
              <div className="bg-[#101c29] text-white p-5 space-y-3 relative">
                <div className="flex items-center gap-2 text-[#adc7ff]">
                  <Sparkles className="w-5 h-5 shrink-0 text-[#1a73e8]" />
                  <h3 className="font-bold text-xs uppercase tracking-wide">AI Substitution Center</h3>
                </div>
                
                <h4 className="text-sm font-extrabold text-white">{selectedStock.medication} {selectedStock.dosage}</h4>
                <p className="text-[11px] leading-relaxed text-gray-300 font-semibold mt-1">
                  Stock Status: <span className="font-extrabold text-[#e53935]">{selectedStock.stockLevel === 0 ? 'OUT OF STOCK' : `${selectedStock.stockLevel} units remaining`}.</span>
                  {selectedStock.stockLevel <= 45 ? ' Generative clinical routing suggests candidate substitution.' : ' Safe stock levels present. Standard copilot options active.'}
                </p>

                <div className="bg-[#adc7ff]/10 border border-white/5 p-3 rounded-lg flex items-center justify-between text-xs font-semibold">
                  <span className="text-gray-300">Formularium RS Integration</span>
                  <span className="text-[10px] font-bold text-[#8df5e4] uppercase font-mono">Live Sync 04:30 AM</span>
                </div>
              </div>

              {/* AI RECOMMENDED DETAILS */}
              <div className="p-5 space-y-4">
                <div className="flex items-center justify-between border-b pb-2">
                  <h4 className="font-extrabold text-xs uppercase tracking-wider text-[#0d47a1]">AI Recommended Candidates</h4>
                  <span className="text-[10px] font-bold text-[#006a5f] bg-[#8df5e4]/50 px-2.5 py-0.5 rounded-full uppercase">
                    {selectedCandidate.matchPercentage}% Match
                  </span>
                </div>

                {/* Candidate Info card */}
                <div className="space-y-3.5">
                  <div>
                    <h5 className="font-bold text-sm text-[#101c29]">{selectedCandidate.medication}</h5>
                    <p className="text-[10px] text-gray-400 mt-0.5 font-semibold">Equivalent pharmacology efficacy standard</p>
                  </div>

                  <div className="grid grid-cols-2 gap-3 text-xs font-semibold">
                    <div className="bg-[#f0f4f8] p-3 rounded-xl border">
                      <p className="text-[9px] text-[#414754] uppercase font-bold">In Stock Available</p>
                      <p className="text-[13px] font-bold text-[#101c29] mt-1">{selectedCandidate.inStock.toLocaleString()} units</p>
                    </div>
                    <div className="bg-[#f0f4f8] p-3 rounded-xl border">
                      <p className="text-[9px] text-[#414754] uppercase font-bold">Lead Time Dispense</p>
                      <p className="text-[13px] font-bold text-[#006a5f] mt-1">{selectedCandidate.leadTime}</p>
                    </div>
                  </div>

                  {/* Grid Comparison original vs substitute */}
                  <div className="bg-white rounded-xl border border-[#dde3ea] overflow-hidden text-[11px] font-bold">
                    <div className="bg-gray-100 text-[#414754] p-2 flex justify-between uppercase text-[9px] tracking-wider font-extrabold">
                      <span>Original ({selectedStock.medication.slice(0, 4).toUpperCase()})</span>
                      <span>Substitute ({selectedCandidate.medication.slice(0, 5).toUpperCase()})</span>
                    </div>
                    <div className="p-3 space-y-2.5 font-semibold">
                      <div className="grid grid-cols-2 text-xs border-b pb-1.5 text-gray-500">
                        <div>
                          <p className="text-[9px] uppercase font-bold text-gray-400">Indication</p>
                          <p className="text-[#101c29] font-bold mt-0.5">{selectedCandidate.indication}</p>
                        </div>
                        <div className="text-right">
                          <p className="text-[9px] uppercase font-bold text-gray-400">Class</p>
                          <p className="text-[#1a73e8] font-bold mt-0.5">Broad Spectrum</p>
                        </div>
                      </div>

                      <div className="flex justify-between items-center text-xs">
                        <div>
                          <span className="text-gray-400 font-medium font-sans">Half-Life Original:</span>
                          <span className="text-[#101c29] font-bold ml-1 font-mono">{selectedCandidate.halfLifeOriginal}</span>
                        </div>
                        <div>
                          <span className="text-gray-400 font-medium font-sans">Half-Life Substitute:</span>
                          <span className="text-[#008678] font-extrabold ml-1 font-mono">{selectedCandidate.halfLifeSubstituted}</span>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Risk alert box */}
                  <div className="bg-orange-50 border-l-4 border-[#f57c00] p-3 rounded-r-xl rounded-l-none flex gap-2 items-start">
                    <AlertTriangle className="w-5 h-5 text-[#f57c00] shrink-0 mt-0.5" />
                    <div className="text-[11px] font-semibold text-[#101c29]">
                      <p className="font-extrabold text-[#f57c00] uppercase text-[9px]">PATIENT RISK WARNING</p>
                      <p className="leading-relaxed mt-0.5 text-gray-600">{selectedCandidate.riskAlert}</p>
                    </div>
                  </div>

                  {/* Submit button */}
                  <button
                    disabled={selectedStock.stockLevel > 45}
                    onClick={handlePushBroadcast}
                    className={`w-full py-3 px-4 rounded-xl text-xs font-bold uppercase tracking-wider flex items-center justify-center gap-1.5 border transition-all cursor-pointer ${
                      selectedStock.stockLevel > 45
                        ? 'bg-gray-100 text-[#414754] border-gray-200 cursor-not-allowed font-medium'
                        : 'bg-[#1a73e8] hover:bg-[#1a73e8]/90 text-white border-transparent shadow shadow-[#1a73e8]/20'
                    }`}
                  >
                    <ArrowRightLeft className="w-4 h-4" /> Push to all copilots
                  </button>
                </div>
              </div>
            </div>
          ) : (
            /* PROCUREMENT DETAIL PANEL */
            <div className="bg-white rounded-2xl border border-[#dde3ea] shadow-sm overflow-hidden animate-fade-in animate-duration-300">
              {/* Deep purple procurement analytics section */}
              <div className="bg-gradient-to-r from-purple-900 to-indigo-950 text-white p-5 space-y-3 relative">
                <div className="flex items-center gap-2 text-purple-300">
                  <ShoppingCart className="w-5 h-5 shrink-0" />
                  <h3 className="font-bold text-xs uppercase tracking-wide">Procurement Intelligence</h3>
                </div>
                
                <h4 className="text-sm font-extrabold text-white">Order Reference: {selectedProcurement.id}</h4>
                <p className="text-[11px] leading-relaxed text-purple-200 font-semibold mt-1">
                  Target Drug: <span className="font-extrabold text-white text-xs">{selectedProcurement.medication} ({selectedProcurement.quantity})</span>
                </p>

                <div className="bg-purple-800/40 border border-purple-500/30 p-2.5 rounded-lg flex items-center justify-between text-xs font-semibold">
                  <span className="text-purple-200">Lead Supplier Sync Status</span>
                  <span className="text-[10px] font-bold text-green-300 uppercase font-mono">Ready to Dispatch</span>
                </div>
              </div>

              {/* PROCUREMENT ACTIONS & DETAILS */}
              <div className="p-5 space-y-4 font-semibold text-xs">
                <div className="border-b pb-2">
                  <h4 className="font-extrabold text-xs uppercase tracking-wider text-purple-950">Fulfillment Verification</h4>
                </div>

                <div className="bg-[#f0f4f8] p-4 rounded-xl border space-y-3">
                  <div className="flex justify-between items-center text-xs">
                    <span className="text-[#414754] font-medium">Quantity Requested:</span>
                    <span className="font-bold text-[#101c29] font-mono">{selectedProcurement.quantity}</span>
                  </div>

                  <div className="flex justify-between items-center text-xs">
                    <span className="text-[#414754] font-medium">Request Source:</span>
                    <span className="font-extrabold text-indigo-600 bg-indigo-50 px-2 py-0.5 rounded text-[10px]">
                      {selectedProcurement.source}
                    </span>
                  </div>

                  <div className="flex justify-between items-start text-xs pt-1 border-t border-gray-200/60">
                    <span className="text-[#414754] font-medium shrink-0">System Trigger Details:</span>
                    <span className="text-right text-[#101c29] text-[11px] font-normal leading-relaxed">
                      {selectedProcurement.sourceDetail}
                    </span>
                  </div>

                  <div className="flex justify-between items-center text-xs pt-1 border-t border-gray-200/60">
                    <span className="text-[#414754] font-medium">Priority Class:</span>
                    <span className={`px-2 py-0.5 rounded text-[10px] font-bold ${
                      selectedProcurement.priority === 'CITO' ? 'bg-red-500 text-white' : 'bg-gray-300 text-gray-700'
                    }`}>
                      {selectedProcurement.priority}
                    </span>
                  </div>

                  <div className="flex justify-between items-center text-xs">
                    <span className="text-[#414754] font-medium">Current Phase Status:</span>
                    <span className="font-bold text-purple-700">{selectedProcurement.status}</span>
                  </div>
                </div>

                {/* Patient / Doctor Safety compliance */}
                <div className="bg-purple-50 border-l-4 border-purple-600 p-3 rounded-r-xl rounded-l-none flex gap-2 items-start">
                  <ShieldAlert className="w-5 h-5 text-purple-600 shrink-0 mt-0.5" />
                  <div className="text-[11px] font-semibold text-[#101c29]">
                    <p className="font-extrabold text-purple-700 uppercase text-[9px]">COMPLIANCE ASSURANCE</p>
                    <p className="leading-relaxed mt-0.5 text-gray-600">
                      All procurement orders undergo automatic drug substitution cross-checks against the active national Formularium standard.
                    </p>
                  </div>
                </div>

                {/* Sub-actions layout */}
                <div className="space-y-2 pt-2">
                  {selectedProcurement.status === 'Awaiting Approval' || selectedProcurement.status === 'Drafting' ? (
                    <button
                      onClick={() => handleApproveProcurement(selectedProcurement.id)}
                      className="w-full py-2.5 px-4 bg-purple-600 hover:bg-purple-700 text-white font-bold rounded-xl text-xs uppercase cursor-pointer flex items-center justify-center gap-1.5 shadow"
                    >
                      <CheckCircle2 className="w-4 h-4" /> Approve & Dispatch Order
                    </button>
                  ) : (
                    <div className="w-full py-2 px-4 bg-green-50 text-green-700 border border-green-200 rounded-xl text-xs text-center font-bold uppercase flex items-center justify-center gap-1">
                      <Check className="w-3.5 h-3.5" /> Order Approved & Dispatched
                    </div>
                  )}

                  <div className="grid grid-cols-2 gap-2">
                    {selectedProcurement.priority !== 'CITO' ? (
                      <button
                        onClick={() => handleUpgradeToCITO(selectedProcurement.id)}
                        className="py-2 bg-amber-500 hover:bg-amber-600 text-white rounded-lg font-bold text-[11px] uppercase cursor-pointer"
                      >
                        Upgrade to CITO
                      </button>
                    ) : (
                      <div className="py-2 bg-red-100 text-red-600 rounded-lg font-bold text-[11px] text-center uppercase flex items-center justify-center gap-0.5">
                        <Zap className="w-3 h-3 fill-current text-red-500" /> Active CITO Rate
                      </div>
                    )}

                    <button
                      onClick={() => handleDeleteProcurement(selectedProcurement.id)}
                      className="py-2 bg-gray-100 hover:bg-red-50 hover:text-red-600 text-gray-500 rounded-lg font-bold text-[11px] uppercase cursor-pointer flex items-center justify-center gap-1"
                    >
                      <Trash2 className="w-3.5 h-3.5" /> Cancel Request
                    </button>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Activity Log / Inventory Pulse */}
          <div className="bg-white rounded-xl border border-[#dde3ea] p-4 mt-6">
            <h6 className="font-mono tracking-wider font-extrabold text-[10px] uppercase text-[#414754] mb-4 flex items-center gap-2">
              <Clock className="w-4 h-4 text-[#1a73e8]" /> Inventory Pulse Logs
            </h6>
            <div className="space-y-4 relative before:absolute before:left-[11px] before:top-2 before:bottom-2 before:w-[1px] before:bg-border-subtle">
              <div className="flex gap-4 relative">
                <div className="w-[12px] h-[12px] bg-emerald-500 rounded-full border-2 border-white z-10 my-[5px]"></div>
                <div>
                  <p className="text-[12px] font-bold text-[#101c29]">Restock Order: Lisinopril</p>
                  <p className="text-[10px] text-[#414754] font-medium">Ordered 1,000 units from Vendor S4. ETA: Ready Saturday.</p>
                </div>
              </div>
              <div className="flex gap-4 relative">
                <div className="w-[12px] h-[12px] bg-red-500 rounded-full border-2 border-white z-10 my-[5px]"></div>
                <div>
                  <p className="text-[12px] font-bold text-[#101c29]">Stock Depleted: Amoxicillin</p>
                  <p className="text-[10px] text-[#414754] font-medium">Critical level reached. AI triggered sub-search diagnostic.</p>
                </div>
              </div>
            </div>
          </div>
        </div>

      </div>

      {/* Add Stock Entry Modal Overlay */}
      {addStockActive && (
        <div className="fixed inset-0 bg-[#101c29]/75 backdrop-blur-xs flex items-center justify-center z-50 p-4">
          <form 
            onSubmit={handleAddStockSubmit}
            className="bg-white rounded-2xl max-w-sm w-full p-6 space-y-4 shadow-2xl relative border-t-4 border-[#1a73e8]"
          >
            <h3 className="font-extrabold text-sm text-[#0d47a1]">Add Stock Record</h3>
            
            <div className="space-y-3 font-semibold text-xs">
              <div className="space-y-1">
                <label className="text-[#414754]">Medication Name</label>
                <input 
                  type="text" 
                  required
                  placeholder="e.g. Ciprofloxacin" 
                  value={formName}
                  onChange={(e) => setFormName(e.target.value)}
                  className="w-full bg-gray-50 border border-[#dde3ea] p-2.5 rounded-lg text-xs font-semibold" 
                />
              </div>

              <div className="grid grid-cols-2 gap-2">
                <div className="space-y-1">
                  <label className="text-[#414754]">Dosage</label>
                  <input 
                    type="text" 
                    placeholder="e.g. 500mg" 
                    value={formDosage}
                    onChange={(e) => setFormDosage(e.target.value)}
                    className="w-full bg-gray-50 border border-[#dde3ea] p-2.5 rounded-lg text-xs font-semibold" 
                  />
                </div>
                <div className="space-y-1">
                  <label className="text-[#414754]">Category</label>
                  <select 
                    value={formCategory}
                    onChange={(e) => setFormCategory(e.target.value)}
                    className="w-full bg-gray-50 border border-[#dde3ea] p-2.5 rounded-lg text-xs font-semibold"
                  >
                    <option value="Anti-Infective">Anti-Infective</option>
                    <option value="Cardiovascular">Cardiovascular</option>
                    <option value="Antidiabetic">Antidiabetic</option>
                    <option value="Hematologic">Hematologic</option>
                    <option value="Other">Other</option>
                  </select>
                </div>
              </div>

              <div className="space-y-1">
                <label className="text-[#414754]">Stock Quantity (Units)</label>
                <input 
                  type="number" 
                  required
                  placeholder="e.g. 500" 
                  value={formQty}
                  onChange={(e) => setFormQty(Number(e.target.value))}
                  className="w-full bg-gray-50 border border-[#dde3ea] p-2.5 rounded-lg text-xs font-semibold" 
                />
              </div>
            </div>

            <div className="flex gap-2 pt-2">
              <button 
                type="submit"
                className="flex-1 bg-[#1a73e8] hover:bg-[#1a73e8]/90 text-white font-bold text-xs py-2 rounded-lg cursor-pointer"
              >
                Submit Entry
              </button>
              <button 
                type="button" 
                onClick={() => setAddStockActive(false)}
                className="bg-gray-100 hover:bg-gray-250 text-gray-500 font-bold text-xs py-2 px-3 rounded-lg cursor-pointer"
              >
                Cancel
              </button>
            </div>
          </form>
        </div>
      )}

      {/* Create Procurement Order Modal Overlay */}
      {addProcurementActive && (
        <div className="fixed inset-0 bg-[#101c29]/75 backdrop-blur-xs flex items-center justify-center z-50 p-4">
          <form 
            onSubmit={handleAddProcurementSubmit}
            className="bg-white rounded-2xl max-w-sm w-full p-6 space-y-4 shadow-2xl relative border-t-4 border-purple-600"
          >
            <h3 className="font-extrabold text-sm text-purple-950">Create Procurement Order</h3>
            
            <div className="space-y-3 font-semibold text-xs">
              <div className="space-y-1">
                <label className="text-[#414754]">Medication / Drug Name</label>
                <input 
                  type="text" 
                  required
                  placeholder="e.g. Amoxicillin 500mg" 
                  value={procName}
                  onChange={(e) => setProcName(e.target.value)}
                  className="w-full bg-gray-50 border border-[#dde3ea] p-2.5 rounded-lg text-xs font-semibold" 
                />
              </div>

              <div className="grid grid-cols-2 gap-2">
                <div className="space-y-1">
                  <label className="text-[#414754]">Quantity (Units)</label>
                  <input 
                    type="number" 
                    required
                    placeholder="e.g. 1000" 
                    value={procQty}
                    onChange={(e) => setProcQty(Number(e.target.value))}
                    className="w-full bg-gray-50 border border-[#dde3ea] p-2.5 rounded-lg text-xs font-semibold font-mono" 
                  />
                </div>

                <div className="space-y-1">
                  <label className="text-[#414754]">Priority</label>
                  <select 
                    value={procPriority}
                    onChange={(e) => setProcPriority(e.target.value as 'CITO' | 'Standard')}
                    className="w-full bg-gray-50 border border-[#dde3ea] p-2.5 rounded-lg text-xs font-semibold"
                  >
                    <option value="Standard">Standard</option>
                    <option value="CITO">CITO</option>
                  </select>
                </div>
              </div>

              <div className="space-y-1">
                <label className="text-[#414754]">Request Source</label>
                <select 
                  value={procSource}
                  onChange={(e) => setProcSource(e.target.value as 'AI Auto-Order' | 'Staff Manual')}
                  className="w-full bg-gray-50 border border-[#dde3ea] p-2.5 rounded-lg text-xs font-semibold"
                >
                  <option value="Staff Manual">Staff Manual Override</option>
                  <option value="AI Auto-Order">AI Auto-Order Prediction</option>
                </select>
              </div>

              <div className="space-y-1">
                <label className="text-[#414754]">Underlying Cause / Details</label>
                <textarea 
                  placeholder="Low stock alert trigger..." 
                  value={procDetail}
                  onChange={(e) => setProcDetail(e.target.value)}
                  rows={2}
                  className="w-full bg-gray-50 border border-[#dde3ea] p-2.5 rounded-lg text-xs font-semibold" 
                />
              </div>
            </div>

            <div className="flex gap-2 pt-2">
              <button 
                type="submit"
                className="flex-1 bg-purple-600 hover:bg-purple-700 text-white font-bold text-xs py-2 rounded-lg cursor-pointer"
              >
                Submit Order
              </button>
              <button 
                type="button" 
                onClick={() => setAddProcurementActive(false)}
                className="bg-gray-100 hover:bg-gray-250 text-gray-500 font-bold text-xs py-2 px-3 rounded-lg cursor-pointer"
              >
                Cancel
              </button>
            </div>
          </form>
        </div>
      )}

    </div>
  );
}
