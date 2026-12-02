"use client";
import React, { useState, useEffect } from "react";
import QRCode from "react-qr-code";
import { 
  ShieldCheck, Factory, Truck, Store, User, Search, 
  CheckCircle2, AlertTriangle, QrCode as QrIcon, Activity, PlusCircle, 
  Box, Clock, Hash, Fingerprint, ScanLine, 
  BookOpen, Pill, Stethoscope, DollarSign, CalendarHeart, AlertCircle, HeartPulse, Leaf, BarChart3, Database, ShieldAlert, Cpu
} from "lucide-react";

// --- Types ---
type DrugStatus = "Manufactured" | "In Transit" | "At Pharmacy";

interface TrackingEvent {
  status: DrugStatus;
  date: string;
  location: string;
  txHash: string;
}

interface Drug {
  batchId: string;
  name: string;
  status: DrugStatus;
  currentOwner: string;
  history: TrackingEvent[];
}

// --- Helpers ---
const generateTxHash = () => "0x" + Array.from({length: 40}, () => Math.floor(Math.random()*16).toString(16)).join('');
const getCurrentDate = () => new Date().toLocaleString();

// --- Expanded Medicine Catalog ---
const medicineCatalog = [
  { name: "Amoxicillin 500mg", symptoms: ["Bacterial infections", "Strep throat"], age: "12+ Years", usage: "1 tablet every 8 hours", cost: "₹150 / strip", inStock: true, color: "blue" },
  { name: "Paracetamol 500mg", symptoms: ["Fever", "Headache", "Body Ache"], age: "6+ Years", usage: "1 tablet every 6 hours as needed", cost: "₹40 / strip", inStock: true, color: "emerald" },
  { name: "Cetirizine 10mg", symptoms: ["Allergies", "Runny nose"], age: "6+ Years", usage: "1 tablet daily at night", cost: "₹55 / strip", inStock: false, color: "purple" },
  { name: "Ibuprofen 400mg", symptoms: ["Inflammation", "Muscle ache"], age: "12+ Years", usage: "1 tablet every 6-8 hours with food", cost: "₹85 / strip", inStock: true, color: "orange" },
  { name: "Metformin 500mg", symptoms: ["Type 2 Diabetes", "High Blood Sugar"], age: "Adults Only", usage: "1 tablet twice daily with meals", cost: "₹110 / strip", inStock: true, color: "indigo" },
  { name: "Amlodipine 5mg", symptoms: ["High Blood Pressure", "Chest Pain"], age: "Adults Only", usage: "1 tablet daily in the morning", cost: "₹95 / strip", inStock: true, color: "red" }
];

// --- Health Habits & Precautions Database ---
const healthTips = [
  { 
    disease: "Fever & Viral Flu", 
    habits: ["Drink at least 2.5L of warm fluids daily", "Get a minimum of 8 hours of uninterrupted sleep", "Consume light, warm meals like soups and porridges"], 
    precautions: ["Avoid cold drafts and AC environments", "Do not share towels or eating utensils", "Avoid strenuous exercise until fully recovered"], 
    color: "orange" 
  },
  { 
    disease: "Hypertension (High Blood Pressure)", 
    habits: ["Practice 30 mins of brisk walking daily", "Incorporate deep breathing or meditation", "Increase potassium-rich foods (e.g., Bananas, Spinach)"], 
    precautions: ["Strictly limit sodium (salt) intake in meals", "Avoid excessive caffeine and energy drinks", "Limit highly processed or deep-fried foods"], 
    color: "red" 
  },
  { 
    disease: "Diabetes & High Blood Sugar", 
    habits: ["Eat high-fiber foods and complex carbohydrates", "Maintain a strict and regular meal schedule", "Stay highly hydrated throughout the day"], 
    precautions: ["Avoid sugary drinks, sodas, and artificial sweeteners", "Check feet daily for cuts to prevent infections", "Never skip prescribed insulin or medicine doses"], 
    color: "indigo" 
  }
];

export default function VeriMedDashboard() {
  const [activeRole, setActiveRole] = useState("Manufacturer");
  const [walletConnected, setWalletConnected] = useState(false);
  
  // Analytics State
  const [totalTxs, setTotalTxs] = useState(1284);
  const [blockedAttempts, setBlockedAttempts] = useState(42);
  const [liveBlocks, setLiveBlocks] = useState<{id: number, hash: string, time: string}[]>([
    { id: 849201, hash: "0x8f4...1a2b", time: "Just now" },
    { id: 849200, hash: "0x3e1...9c4d", time: "12s ago" },
    { id: 849199, hash: "0x7a2...4f8e", time: "24s ago" }
  ]);

  useEffect(() => {
    // Simulate live blockchain network activity
    if(activeRole === "Analytics") {
      const interval = setInterval(() => {
        setTotalTxs(prev => prev + Math.floor(Math.random() * 3));
        if(Math.random() > 0.8) setBlockedAttempts(prev => prev + 1);
        
        setLiveBlocks(prev => {
          const newBlock = { id: prev[0].id + 1, hash: generateTxHash().substring(0, 12) + "...", time: "Just now" };
          return [newBlock, ...prev.slice(0, 4)].map((b, i) => i === 0 ? b : {...b, time: `${i * 12}s ago`});
        });
      }, 3000);
      return () => clearInterval(interval);
    }
  }, [activeRole]);

  // Blockchain State Simulation
  const [drugs, setDrugs] = useState<Drug[]>([
    {
      batchId: "DEMO-123",
      name: "Amoxicillin 500mg",
      status: "At Pharmacy",
      currentOwner: "City Care Pharmacy",
      history: [
        { status: "Manufactured", date: "10/12/2026, 09:00 AM", location: "Pfizer Facility", txHash: "0x8f4...1a2b" },
        { status: "In Transit", date: "10/14/2026, 14:30 PM", location: "Global Logistics", txHash: "0x3e1...9c4d" },
        { status: "At Pharmacy", date: "10/16/2026, 11:15 AM", location: "City Care Pharmacy", txHash: "0x7a2...4f8e" }
      ]
    }
  ]);

  // --- Forms & Inputs ---
  const [newDrugName, setNewDrugName] = useState("");
  const [searchBatchId, setSearchBatchId] = useState("");
  const [searchResult, setSearchResult] = useState<Drug | null | "fake">("none" as any);
  
  const [catalogSearch, setCatalogSearch] = useState("");
  const [healthSearch, setHealthSearch] = useState("");

  // --- Actions ---
  const handleMintDrug = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newDrugName) return;
    
    const newBatchId = `BCH-${Math.floor(Math.random() * 10000)}`;
    const newDrug: Drug = {
      batchId: newBatchId,
      name: newDrugName,
      status: "Manufactured",
      currentOwner: "Manufacturer",
      history: [{
        status: "Manufactured",
        date: getCurrentDate(),
        location: "Primary Manufacturing Facility",
        txHash: generateTxHash()
      }]
    };
    
    setDrugs([newDrug, ...drugs]);
    setNewDrugName("");
    setTotalTxs(prev => prev + 1);
  };

  const handleTransferToDistributor = (batchId: string) => {
    setDrugs(drugs.map(d => {
      if (d.batchId === batchId) {
        return {
          ...d,
          status: "In Transit",
          currentOwner: "Distributor",
          history: [...d.history, { status: "In Transit", date: getCurrentDate(), location: "Transit Network", txHash: generateTxHash() }]
        };
      }
      return d;
    }));
    setTotalTxs(prev => prev + 1);
  };

  const handleReceiveAtPharmacy = (batchId: string) => {
    setDrugs(drugs.map(d => {
      if (d.batchId === batchId) {
        return {
          ...d,
          status: "At Pharmacy",
          currentOwner: "Pharmacy",
          history: [...d.history, { status: "At Pharmacy", date: getCurrentDate(), location: "Local Pharmacy", txHash: generateTxHash() }]
        };
      }
      return d;
    }));
    setTotalTxs(prev => prev + 1);
  };

  const handlePatientVerify = () => {
    const found = drugs.find(d => d.batchId === searchBatchId);
    if (found) {
      setSearchResult(found);
    } else if (searchBatchId) {
      setSearchResult("fake");
      setBlockedAttempts(prev => prev + 1);
    }
  };

  const handleSimulateScan = (batchId: string) => {
    setSearchBatchId(batchId);
    setActiveRole("Patient");
    
    const found = drugs.find(d => d.batchId === batchId);
    if (found) {
      setSearchResult(found);
    }
  };

  // --- Dynamic Search Fallbacks ---
  const filteredCatalog = medicineCatalog.filter(med => 
    med.name.toLowerCase().includes(catalogSearch.toLowerCase()) || 
    med.symptoms.some(s => s.toLowerCase().includes(catalogSearch.toLowerCase()))
  );

  const displayCatalog = filteredCatalog.length > 0 || catalogSearch === "" ? filteredCatalog : [{
    name: catalogSearch.toUpperCase(),
    symptoms: ["Consult physician for indications"],
    age: "As Prescribed",
    usage: "Strictly follow doctor's prescription",
    cost: "Check at Pharmacy counter",
    inStock: false,
    color: "slate",
    isDynamic: true
  }];

  const filteredHealthTips = healthTips.filter(tip => 
    tip.disease.toLowerCase().includes(healthSearch.toLowerCase())
  );

  const displayHealthTips = filteredHealthTips.length > 0 || healthSearch === "" ? filteredHealthTips : [{
    disease: healthSearch.toUpperCase() + " (General Guidance)",
    habits: ["Stay adequately hydrated with clean water", "Get sufficient rest to allow your body to recover", "Follow your prescribed medication schedule strictly"],
    precautions: ["Do not self-medicate without consulting a doctor", "Monitor your symptoms daily and report sudden changes", "Avoid strenuous physical activity until fully cleared"],
    color: "slate",
    isDynamic: true
  }];

  return (
    <div className="flex h-screen bg-[#f8fafc] text-slate-900 font-sans selection:bg-blue-200">
      {/* Sidebar Navigation */}
      <div className="w-72 bg-gradient-to-b from-slate-900 to-slate-950 text-white border-r border-slate-800 flex flex-col shadow-2xl z-10">
        <div className="p-6 border-b border-slate-800/50 bg-black/20">
          <div className="flex items-center gap-3 text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-emerald-400 font-black text-3xl tracking-tight drop-shadow-sm">
            <ShieldCheck size={36} className="text-blue-500" />
            VeriMed
          </div>
          <p className="text-xs text-slate-400 mt-2 font-semibold tracking-widest uppercase flex items-center gap-2">
            <div className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse"></div>
            Live Network
          </p>
        </div>
        
        <div className="flex-1 overflow-y-auto p-4 space-y-1.5 mt-2">
          
          <button onClick={() => setActiveRole("Analytics")} className={`w-full flex items-center gap-3 px-4 py-3.5 rounded-xl transition-all duration-200 mb-4 ${activeRole === "Analytics" ? "bg-gradient-to-r from-cyan-600 to-blue-700 shadow-lg shadow-cyan-900/40 text-white font-bold border border-cyan-500/30" : "bg-slate-800/50 border border-slate-700/50 text-cyan-400 hover:bg-slate-800 hover:text-cyan-300 font-bold"}`}>
            <BarChart3 size={20} /> Network Analytics
          </button>

          <p className="text-xs font-bold text-slate-500 uppercase tracking-widest mb-3 px-3">Supply Chain Roles</p>
          
          <button onClick={() => setActiveRole("Manufacturer")} className={`w-full flex items-center gap-3 px-4 py-3.5 rounded-xl transition-all duration-200 ${activeRole === "Manufacturer" ? "bg-gradient-to-r from-blue-600 to-blue-800 shadow-lg shadow-blue-900/40 text-white font-bold" : "text-slate-400 hover:bg-white/5 hover:text-white font-medium"}`}>
            <Factory size={20} /> Manufacturer
          </button>
          
          <button onClick={() => setActiveRole("Distributor")} className={`w-full flex items-center gap-3 px-4 py-3.5 rounded-xl transition-all duration-200 ${activeRole === "Distributor" ? "bg-gradient-to-r from-blue-600 to-blue-800 shadow-lg shadow-blue-900/40 text-white font-bold" : "text-slate-400 hover:bg-white/5 hover:text-white font-medium"}`}>
            <Truck size={20} /> Distributor
          </button>
          
          <button onClick={() => setActiveRole("Pharmacy")} className={`w-full flex items-center gap-3 px-4 py-3.5 rounded-xl transition-all duration-200 ${activeRole === "Pharmacy" ? "bg-gradient-to-r from-blue-600 to-blue-800 shadow-lg shadow-blue-900/40 text-white font-bold" : "text-slate-400 hover:bg-white/5 hover:text-white font-medium"}`}>
            <Store size={20} /> Pharmacy
          </button>
          
          <div className="pt-6 mt-6 border-t border-slate-800/50">
             <p className="text-xs font-bold text-slate-500 uppercase tracking-widest mb-3 px-3">Consumer Services</p>
            
            <button onClick={() => setActiveRole("Patient")} className={`w-full flex items-center gap-3 px-4 py-3.5 rounded-xl transition-all duration-200 mb-2 ${activeRole === "Patient" ? "bg-gradient-to-r from-emerald-500 to-emerald-700 shadow-lg shadow-emerald-900/40 text-white font-bold" : "text-slate-400 hover:bg-white/5 hover:text-white font-medium"}`}>
              <ScanLine size={20} /> Verify Medicine
            </button>
            
            <button onClick={() => setActiveRole("Catalog")} className={`w-full flex items-center gap-3 px-4 py-3.5 rounded-xl transition-all duration-200 mb-2 ${activeRole === "Catalog" ? "bg-gradient-to-r from-purple-500 to-purple-700 shadow-lg shadow-purple-900/40 text-white font-bold" : "text-slate-400 hover:bg-white/5 hover:text-white font-medium"}`}>
              <BookOpen size={20} /> Medicine Guide
            </button>

            <button onClick={() => setActiveRole("HealthTips")} className={`w-full flex items-center gap-3 px-4 py-3.5 rounded-xl transition-all duration-200 ${activeRole === "HealthTips" ? "bg-gradient-to-r from-rose-500 to-rose-700 shadow-lg shadow-rose-900/40 text-white font-bold" : "text-slate-400 hover:bg-white/5 hover:text-white font-medium"}`}>
              <HeartPulse size={20} /> Health & Precautions
            </button>
          </div>
        </div>
        
        <div className="p-5 border-t border-slate-800/50 bg-black/20">
          <button 
            onClick={() => setWalletConnected(!walletConnected)}
            className={`w-full flex items-center justify-center gap-2 rounded-xl px-4 py-3.5 text-sm font-bold transition-all duration-300 ${walletConnected ? "bg-slate-800/80 text-emerald-400 border border-emerald-900/30 shadow-inner" : "bg-white text-slate-900 hover:bg-slate-200 hover:scale-[1.02] shadow-xl"}`}
          >
            <Fingerprint size={18} className={walletConnected ? "text-emerald-400" : "text-blue-600"} />
            {walletConnected ? "0x7a...4f8e Connected" : "Connect MetaMask"}
          </button>
        </div>
      </div>

      {/* Main Content Area */}
      <div className="flex-1 flex flex-col h-full overflow-hidden bg-slate-50/50 relative">
        <div className="absolute top-0 left-0 w-full h-96 bg-gradient-to-b from-blue-50/50 to-transparent -z-10 pointer-events-none"></div>

        <header className="bg-white/80 backdrop-blur-md border-b border-slate-200/80 p-6 flex justify-between items-center z-10 sticky top-0">
          <div>
            <h1 className="text-3xl font-black text-slate-800 tracking-tight">
              {activeRole === "HealthTips" ? "Health & Wellness" : 
               activeRole === "Analytics" ? "Network Command Center" : 
               activeRole + " Portal"}
            </h1>
            <p className="text-sm text-slate-500 mt-1 font-medium">Manage and track secure pharmaceutical data on-chain.</p>
          </div>
          <div className="flex items-center gap-2 text-sm bg-slate-100 px-4 py-2.5 rounded-full text-slate-600 border border-slate-200 font-semibold shadow-sm">
            <Activity size={16} className="text-emerald-500 animate-pulse"/>
            System Status: Optimal
          </div>
        </header>

        <main className="flex-1 p-8 overflow-y-auto z-0">
          
          {/* ANALYTICS VIEW (NEW FEATURE) */}
          {activeRole === "Analytics" && (
            <div className="max-w-7xl mx-auto space-y-6">
              
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {/* Metric 1 */}
                <div className="bg-white rounded-3xl p-8 border-2 border-slate-100 shadow-sm relative overflow-hidden">
                  <div className="absolute -right-4 -top-4 w-24 h-24 bg-blue-50 rounded-full flex items-center justify-center"><Database size={40} className="text-blue-200"/></div>
                  <h3 className="text-slate-500 font-bold uppercase tracking-wider text-sm mb-2 relative z-10">Total Network Txs</h3>
                  <div className="flex items-end gap-3 relative z-10">
                    <span className="text-5xl font-black text-slate-800">{totalTxs.toLocaleString()}</span>
                    <span className="text-emerald-500 font-bold mb-1">+12% this hour</span>
                  </div>
                </div>

                {/* Metric 2 */}
                <div className="bg-white rounded-3xl p-8 border-2 border-slate-100 shadow-sm relative overflow-hidden">
                  <div className="absolute -right-4 -top-4 w-24 h-24 bg-rose-50 rounded-full flex items-center justify-center"><ShieldAlert size={40} className="text-rose-200"/></div>
                  <h3 className="text-slate-500 font-bold uppercase tracking-wider text-sm mb-2 relative z-10">Counterfeit Scans Blocked</h3>
                  <div className="flex items-end gap-3 relative z-10">
                    <span className="text-5xl font-black text-rose-600">{blockedAttempts}</span>
                    <span className="text-rose-400 font-bold mb-1">Threats neutralized</span>
                  </div>
                </div>

                {/* Metric 3 */}
                <div className="bg-white rounded-3xl p-8 border-2 border-slate-100 shadow-sm relative overflow-hidden">
                  <div className="absolute -right-4 -top-4 w-24 h-24 bg-purple-50 rounded-full flex items-center justify-center"><Cpu size={40} className="text-purple-200"/></div>
                  <h3 className="text-slate-500 font-bold uppercase tracking-wider text-sm mb-2 relative z-10">Active Validator Nodes</h3>
                  <div className="flex items-end gap-3 relative z-10">
                    <span className="text-5xl font-black text-slate-800">4,092</span>
                    <span className="text-emerald-500 font-bold mb-1 flex items-center gap-1"><div className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></div> Live</span>
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                {/* Live Block Feed */}
                <div className="bg-slate-900 rounded-3xl p-8 shadow-xl text-white">
                  <h3 className="text-xl font-bold mb-6 flex items-center gap-2 border-b border-slate-800 pb-4">
                    <Activity className="text-cyan-400" /> Live Blockchain Ledger
                  </h3>
                  <div className="space-y-3">
                    {liveBlocks.map((block, i) => (
                      <div key={block.id} className={`flex items-center justify-between p-4 rounded-xl border ${i === 0 ? 'bg-cyan-950/50 border-cyan-500/30' : 'bg-slate-800/50 border-slate-700'} transition-all`}>
                        <div className="flex items-center gap-4">
                          <div className={`w-10 h-10 rounded-lg flex items-center justify-center font-bold ${i === 0 ? 'bg-cyan-500 text-slate-900' : 'bg-slate-700 text-slate-300'}`}>
                            #{block.id.toString().slice(-3)}
                          </div>
                          <div>
                            <p className="font-mono text-sm text-cyan-300">{block.hash}</p>
                            <p className="text-xs text-slate-400 mt-1">Validated by Network</p>
                          </div>
                        </div>
                        <span className="text-sm font-bold text-slate-400">{block.time}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Geography Map Placeholder */}
                <div className="bg-white rounded-3xl p-8 border-2 border-slate-100 shadow-sm flex flex-col">
                  <h3 className="text-xl font-bold mb-2 text-slate-800 border-b border-slate-100 pb-4">Supply Chain Heatmap</h3>
                  <div className="flex-1 min-h-[300px] bg-slate-50 rounded-2xl border border-dashed border-slate-300 mt-4 flex items-center justify-center relative overflow-hidden">
                    <div className="absolute inset-0 opacity-10" style={{backgroundImage: 'radial-gradient(#3b82f6 1px, transparent 1px)', backgroundSize: '20px 20px'}}></div>
                    <div className="text-center z-10">
                      <Truck size={48} className="mx-auto text-blue-200 mb-3" />
                      <p className="text-slate-500 font-medium">Tracking {drugs.filter(d => d.status === "In Transit").length} active shipments globally</p>
                      <button onClick={() => setActiveRole("Manufacturer")} className="mt-4 bg-white border border-slate-200 shadow-sm px-4 py-2 rounded-lg text-sm font-bold text-blue-600 hover:bg-blue-50 transition-colors">Go to Manufacturing</button>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* MANUFACTURER VIEW */}
          {activeRole === "Manufacturer" && (
            <div className="grid grid-cols-1 xl:grid-cols-3 gap-8">
              <div className="bg-white p-8 rounded-3xl shadow-sm border border-slate-200 xl:col-span-1 h-fit hover:shadow-md transition-shadow">
                <div className="flex items-center gap-4 mb-8 border-b border-slate-100 pb-5">
                  <div className="p-3.5 bg-gradient-to-br from-blue-100 to-blue-50 text-blue-600 rounded-xl shadow-inner border border-blue-100"><PlusCircle size={26}/></div>
                  <h3 className="font-extrabold text-2xl text-slate-800">Mint New Batch</h3>
                </div>
                <form onSubmit={handleMintDrug} className="space-y-6">
                  <div>
                    <label className="block text-sm font-bold text-slate-700 mb-2">Medicine Name & Dosage</label>
                    <input 
                      type="text" required
                      placeholder="e.g. Paracetamol 500mg"
                      className="w-full border-2 border-slate-200 rounded-xl px-4 py-3.5 focus:outline-none focus:ring-4 focus:ring-blue-500/20 focus:border-blue-500 transition-all font-medium text-slate-800 placeholder-slate-400"
                      value={newDrugName} onChange={(e) => setNewDrugName(e.target.value)}
                    />
                  </div>
                  <button type="submit" className="w-full bg-gradient-to-r from-slate-800 to-slate-900 text-white rounded-xl py-4 font-bold hover:from-blue-600 hover:to-blue-700 transition-all flex items-center justify-center gap-2 shadow-lg hover:shadow-blue-900/30 transform hover:-translate-y-0.5">
                    <Hash size={18}/> Generate Smart Contract
                  </button>
                </form>
              </div>
              
              <div className="bg-white p-8 rounded-3xl shadow-sm border border-slate-200 xl:col-span-2 hover:shadow-md transition-shadow">
                <div className="flex justify-between items-center mb-6 border-b border-slate-100 pb-5">
                  <h3 className="font-extrabold text-2xl text-slate-800">Factory Inventory</h3>
                  <span className="bg-blue-100 text-blue-800 font-bold px-3 py-1 rounded-lg text-sm">{drugs.filter(d => d.status === "Manufactured").length} Items Pending</span>
                </div>
                
                <div className="space-y-4">
                  {drugs.filter(d => d.status === "Manufactured").length === 0 && (
                    <div className="flex flex-col items-center justify-center py-12 text-slate-400">
                      <Box size={48} className="mb-4 opacity-50"/>
                      <p className="font-medium text-lg">No drugs currently waiting for pickup.</p>
                    </div>
                  )}
                  {drugs.filter(d => d.status === "Manufactured").map(drug => (
                    <div key={drug.batchId} className="flex items-center justify-between p-5 bg-white border-2 border-slate-100 rounded-2xl hover:border-blue-300 transition-colors shadow-sm group">
                      <div className="flex items-center gap-6">
                        <div className="p-2.5 bg-white border-2 border-slate-100 rounded-xl shadow-sm group-hover:scale-105 transition-transform">
                          <QRCode value={drug.batchId} size={76} />
                        </div>
                        
                        <div>
                          <p className="font-black text-slate-800 text-xl tracking-tight">{drug.name}</p>
                          <div className="flex items-center gap-2 mt-1.5">
                            <span className="text-xs text-slate-500 font-bold uppercase tracking-wider">Batch ID</span>
                            <span className="text-sm text-slate-700 font-mono bg-slate-100 px-2.5 py-1 rounded-md font-semibold border border-slate-200">{drug.batchId}</span>
                          </div>
                        </div>
                      </div>
                      
                      <div className="flex flex-col gap-2 items-end">
                        <span className="px-4 py-2 bg-gradient-to-r from-blue-100 to-indigo-100 text-blue-800 border border-blue-200 rounded-full text-sm font-bold shadow-sm">Waiting for Logistics</span>
                        <p className="text-xs text-slate-400 font-medium flex items-center gap-1"><CheckCircle2 size={12}/> Contract Deployed</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* DISTRIBUTOR VIEW */}
          {activeRole === "Distributor" && (
            <div className="bg-white p-8 rounded-3xl shadow-sm border border-slate-200">
              <h3 className="font-extrabold text-2xl text-slate-800 mb-6 border-b border-slate-100 pb-5">Shipments Available for Pickup</h3>
              <div className="space-y-4">
                {drugs.filter(d => d.status === "Manufactured").length === 0 && (
                  <div className="flex flex-col items-center justify-center py-12 text-slate-400">
                    <Truck size={48} className="mb-4 opacity-50"/>
                    <p className="font-medium text-lg">No shipments waiting in the network.</p>
                  </div>
                )}
                {drugs.filter(d => d.status === "Manufactured").map(drug => (
                  <div key={drug.batchId} className="flex flex-col md:flex-row items-center justify-between p-6 bg-white border-2 border-slate-100 rounded-2xl gap-4 hover:shadow-md transition-shadow">
                    <div className="flex flex-col">
                        <p className="font-black text-slate-800 text-xl">{drug.name}</p>
                        <p className="text-sm text-slate-500 font-mono mt-1">Batch: {drug.batchId}</p>
                    </div>
                    <button onClick={() => handleTransferToDistributor(drug.batchId)} className="w-full md:w-auto bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 text-white px-8 py-3.5 rounded-xl font-bold transition-all shadow-lg hover:shadow-blue-900/40 flex items-center justify-center gap-2 transform hover:-translate-y-0.5">
                      <Truck size={20}/> Sign Transit Tx
                    </button>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* PHARMACY VIEW */}
          {activeRole === "Pharmacy" && (
            <div className="bg-white p-8 rounded-3xl shadow-sm border border-slate-200">
              <div className="flex justify-between items-center mb-8 border-b border-slate-100 pb-5">
                <h3 className="font-extrabold text-2xl text-slate-800">Pharmacy Inventory Hub</h3>
              </div>
              
              <div className="space-y-10">
                {/* Incoming Deliveries */}
                <div className="bg-slate-50 p-6 rounded-2xl border border-slate-200">
                  <h4 className="font-bold text-slate-700 mb-5 flex items-center gap-2 text-lg"><Truck className="text-blue-500" size={22}/> Incoming Deliveries</h4>
                  <div className="space-y-3">
                    {drugs.filter(d => d.status === "In Transit").length === 0 && (
                      <p className="text-slate-400 font-medium italic p-4 text-center bg-white rounded-xl border border-dashed border-slate-300">No incoming deliveries at the moment.</p>
                    )}
                    {drugs.filter(d => d.status === "In Transit").map(drug => (
                      <div key={drug.batchId} className="flex flex-col md:flex-row items-center justify-between p-5 bg-white border border-slate-200 rounded-xl shadow-sm">
                        <div className="flex flex-col">
                            <p className="font-bold text-slate-800 text-lg">{drug.name}</p>
                            <p className="text-sm text-slate-500 font-mono mt-1">Tracking ID: {drug.batchId}</p>
                        </div>
                        <button onClick={() => handleReceiveAtPharmacy(drug.batchId)} className="mt-4 md:mt-0 bg-gradient-to-r from-emerald-500 to-emerald-600 hover:from-emerald-600 hover:to-emerald-700 text-white px-6 py-3 rounded-xl font-bold transition-all shadow-md hover:shadow-emerald-900/30 flex items-center gap-2">
                          <Store size={18}/> Verify & Stock Inventory
                        </button>
                      </div>
                    ))}
                  </div>
                </div>

                {/* In Stock */}
                <div>
                  <h4 className="font-bold text-slate-700 mb-5 flex items-center gap-2 text-lg"><Box className="text-emerald-500" size={22}/> Available on Shelves</h4>
                  
                  {drugs.filter(d => d.status === "At Pharmacy").length === 0 ? (
                    <p className="text-slate-400 font-medium italic p-8 text-center bg-white rounded-2xl border border-dashed border-slate-300">Shelves are currently empty.</p>
                  ) : (
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                      {drugs.filter(d => d.status === "At Pharmacy").map(drug => (
                        <div key={drug.batchId} className="flex flex-col items-center justify-center p-8 bg-white border-2 border-slate-100 rounded-3xl shadow-sm hover:shadow-lg transition-all relative overflow-hidden group">
                          <div className="absolute top-0 right-0 bg-emerald-500 text-white px-4 py-1.5 rounded-bl-xl font-bold text-xs tracking-wider shadow-sm">IN STOCK</div>
                          
                          <div className="p-3 bg-white border-4 border-slate-50 rounded-2xl shadow-sm mb-5 group-hover:scale-105 transition-transform duration-300">
                            <QRCode value={drug.batchId} size={110} />
                          </div>
                          
                          <p className="font-black text-slate-800 text-xl text-center leading-tight mb-2">{drug.name}</p>
                          <p className="text-sm text-slate-500 font-mono mb-6 bg-slate-100 px-3 py-1 rounded-md">{drug.batchId}</p>
                          
                          <button 
                            onClick={() => handleSimulateScan(drug.batchId)}
                            className="w-full bg-slate-50 hover:bg-emerald-50 text-slate-700 hover:text-emerald-700 py-3 rounded-xl font-bold transition-colors flex items-center justify-center gap-2 border-2 border-slate-200 hover:border-emerald-300"
                          >
                            <ScanLine size={18}/> Test Phone Scan
                          </button>
                        </div>
                      ))}
                    </div>
                  )}
                </div>

              </div>
            </div>
          )}

          {/* CONSUMER PORTAL: MEDICINE CATALOG */}
          {activeRole === "Catalog" && (
            <div className="max-w-6xl mx-auto space-y-6">
              
              <div className="bg-gradient-to-r from-purple-900 to-indigo-900 rounded-3xl p-10 text-white shadow-xl relative overflow-hidden">
                <BookOpen className="absolute -bottom-6 -right-6 w-48 h-48 text-white/10 rotate-12 pointer-events-none" />
                
                <h2 className="text-4xl font-black mb-3">Consumer Medicine Database</h2>
                <p className="text-purple-200 text-lg max-w-2xl">Search any medicine worldwide. Our AI-assisted directory provides instant uses, dosages, and live pharmacy availability.</p>
                
                <div className="mt-8 relative max-w-xl">
                  <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                    <Search className="h-5 w-5 text-slate-400" />
                  </div>
                  <input
                    type="text"
                    className="block w-full pl-12 pr-4 py-4 rounded-2xl bg-white/10 border border-white/20 text-white placeholder-white/50 focus:bg-white focus:text-slate-900 focus:placeholder-slate-400 transition-all font-medium backdrop-blur-md outline-none focus:ring-4 focus:ring-purple-500/30"
                    placeholder="Type ANY medicine name (e.g., Aspirin, Insuline)..."
                    value={catalogSearch}
                    onChange={(e) => setCatalogSearch(e.target.value)}
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                {displayCatalog.map((med: any, idx: number) => (
                  <div key={idx} className={`bg-white rounded-3xl p-6 border-2 shadow-sm flex flex-col justify-between h-full group relative overflow-hidden transition-all ${med.isDynamic ? 'border-amber-200 bg-amber-50/10' : 'border-slate-100 hover:shadow-lg'}`}>
                    
                    {/* Status Badge */}
                    <div className="absolute top-6 right-6 z-10">
                      {med.inStock ? (
                        <span className="bg-emerald-100 text-emerald-800 text-xs font-black px-3 py-1.5 rounded-full uppercase tracking-wide border border-emerald-200 shadow-sm flex items-center gap-1">
                          <CheckCircle2 size={12}/> In Stock at Pharmacy
                        </span>
                      ) : (
                        <span className="bg-slate-100 text-slate-700 text-xs font-black px-3 py-1.5 rounded-full uppercase tracking-wide border border-slate-200 shadow-sm flex items-center gap-1">
                          <AlertCircle size={12}/> Status Unknown
                        </span>
                      )}
                    </div>

                    <div>
                      <div className="flex items-start gap-4 mb-5">
                        <div className={`p-4 rounded-2xl bg-${med.color}-50 border border-${med.color}-100 text-${med.color}-600`}>
                          <Pill size={28} />
                        </div>
                        <div className="pr-32">
                          <h3 className="text-2xl font-black text-slate-800 tracking-tight">{med.name}</h3>
                          <p className="text-slate-500 font-medium text-sm mt-1">
                            {med.isDynamic ? "AI Generated General Profile" : "General Health & Wellness"}
                          </p>
                        </div>
                      </div>

                      <div className="space-y-4 mb-6">
                        <div className="flex items-start gap-3">
                          <Stethoscope className="text-slate-400 mt-0.5 shrink-0" size={18}/>
                          <div>
                            <p className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-1">Treats Symptoms</p>
                            <div className="flex flex-wrap gap-2">
                              {med.symptoms.map((symp: string) => <span key={symp} className="bg-slate-100 text-slate-600 px-2.5 py-1 rounded-md text-sm font-medium border border-slate-200">{symp}</span>)}
                            </div>
                          </div>
                        </div>

                        <div className="grid grid-cols-2 gap-4 pt-2">
                          <div className="flex items-start gap-3">
                            <User className="text-blue-400 mt-0.5 shrink-0" size={18}/>
                            <div>
                              <p className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-1">Age Limit</p>
                              <p className="text-sm font-bold text-slate-700">{med.age}</p>
                            </div>
                          </div>
                          
                          <div className="flex items-start gap-3">
                            <DollarSign className="text-emerald-400 mt-0.5 shrink-0" size={18}/>
                            <div>
                              <p className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-1">Approx Cost</p>
                              <p className="text-sm font-bold text-slate-700">{med.cost}</p>
                            </div>
                          </div>
                        </div>

                        <div className="flex items-start gap-3 bg-blue-50/50 p-4 rounded-xl border border-blue-100">
                          <CalendarHeart className="text-blue-500 mt-0.5 shrink-0" size={20}/>
                          <div>
                            <p className="text-xs font-bold text-blue-500 uppercase tracking-wider mb-1">Daily Usage Guide</p>
                            <p className="text-sm font-semibold text-blue-900">{med.usage}</p>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* CONSUMER PORTAL: HEALTH & PRECAUTIONS */}
          {activeRole === "HealthTips" && (
            <div className="max-w-6xl mx-auto space-y-6">
              
              <div className="bg-gradient-to-r from-rose-600 to-orange-600 rounded-3xl p-10 text-white shadow-xl relative overflow-hidden">
                <HeartPulse className="absolute -bottom-6 -right-6 w-48 h-48 text-white/10 pointer-events-none" />
                
                <h2 className="text-4xl font-black mb-3">AI Health Habits & Precautions</h2>
                <p className="text-rose-100 text-lg max-w-2xl">Search any disease or symptom worldwide. Our system will generate recommended daily habits and strict medical precautions.</p>
                
                <div className="mt-8 relative max-w-xl z-10">
                  <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                    <Search className="h-5 w-5 text-rose-300" />
                  </div>
                  <input
                    type="text"
                    className="block w-full pl-12 pr-4 py-4 rounded-2xl bg-white/10 border border-white/20 text-white placeholder-white/50 focus:bg-white focus:text-slate-900 focus:placeholder-slate-400 transition-all font-medium backdrop-blur-md outline-none focus:ring-4 focus:ring-rose-500/30"
                    placeholder="Search any disease (e.g., Malaria, Typhoid, Migraine)..."
                    value={healthSearch}
                    onChange={(e) => setHealthSearch(e.target.value)}
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mt-4">
                {displayHealthTips.map((tip: any, idx: number) => (
                  <div key={idx} className={`bg-white rounded-3xl p-8 border-2 shadow-sm transition-shadow ${tip.isDynamic ? 'border-amber-200' : 'border-slate-100 hover:shadow-lg'}`}>
                    
                    <div className="flex items-center gap-4 mb-6 border-b border-slate-100 pb-4">
                      <div className={`p-3 rounded-2xl bg-${tip.color}-100 text-${tip.color}-600`}>
                        <Activity size={28} />
                      </div>
                      <h3 className="text-2xl font-black text-slate-800">{tip.disease}</h3>
                    </div>

                    <div className="space-y-6">
                      {/* Good Habits */}
                      <div>
                        <h4 className="flex items-center gap-2 text-emerald-600 font-bold mb-3 uppercase tracking-wider text-sm">
                          <Leaf size={18} /> Recommended Habits
                        </h4>
                        <ul className="space-y-2">
                          {tip.habits.map((habit: string, i: number) => (
                            <li key={i} className="flex items-start gap-3 bg-emerald-50/50 p-3 rounded-lg border border-emerald-100 text-emerald-900 font-medium text-sm">
                              <CheckCircle2 size={16} className="text-emerald-500 mt-0.5 shrink-0" /> {habit}
                            </li>
                          ))}
                        </ul>
                      </div>

                      {/* Precautions */}
                      <div>
                        <h4 className="flex items-center gap-2 text-rose-600 font-bold mb-3 uppercase tracking-wider text-sm">
                          <AlertTriangle size={18} /> Strict Precautions
                        </h4>
                        <ul className="space-y-2">
                          {tip.precautions.map((precaution: string, i: number) => (
                            <li key={i} className="flex items-start gap-3 bg-rose-50/50 p-3 rounded-lg border border-rose-100 text-rose-900 font-medium text-sm">
                              <AlertCircle size={16} className="text-rose-500 mt-0.5 shrink-0" /> {precaution}
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>

                  </div>
                ))}
              </div>
            </div>
          )}

          {/* PATIENT / CONSUMER VERIFY VIEW */}
          {activeRole === "Patient" && (
            <div className="max-w-3xl mx-auto mt-4">
              <div className="bg-white p-10 rounded-3xl shadow-xl border border-slate-200 text-center relative overflow-hidden">
                <div className="absolute top-0 left-0 w-full h-2 bg-gradient-to-r from-blue-500 to-emerald-400"></div>
                
                <div className="w-24 h-24 bg-gradient-to-br from-slate-50 to-slate-100 border border-slate-200 rounded-3xl flex items-center justify-center mx-auto mb-8 shadow-inner">
                  <QrIcon size={48} className="text-slate-700" />
                </div>
                <h2 className="text-4xl font-black text-slate-900 mb-4 tracking-tight">Verify Authenticity</h2>
                <p className="text-slate-500 mb-10 text-lg max-w-lg mx-auto font-medium">Scan the QR code on your medicine packaging or manually enter the Tracking ID below.</p>
                
                <div className="flex flex-col sm:flex-row gap-3 max-w-xl mx-auto mb-10">
                  <input 
                    type="text" 
                    placeholder="e.g. DEMO-123 or BCH-1234" 
                    className="flex-1 border-2 border-slate-200 rounded-2xl px-6 py-4 focus:outline-none focus:ring-4 focus:ring-blue-500/20 focus:border-blue-500 transition-all font-mono text-lg placeholder-slate-400 font-semibold text-slate-800 shadow-inner bg-slate-50/50"
                    value={searchBatchId}
                    onChange={(e) => setSearchBatchId(e.target.value)}
                  />
                  <button onClick={handlePatientVerify} className="bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 text-white px-10 py-4 rounded-2xl font-bold transition-all flex items-center justify-center gap-3 shadow-lg shadow-blue-600/30 transform hover:-translate-y-0.5">
                    <Search size={22} /> Verify Now
                  </button>
                </div>

                {searchResult !== "none" && searchResult !== "fake" && (
                  <div className="bg-emerald-50/80 border-2 border-emerald-200 rounded-3xl p-8 md:p-10 text-left animate-in fade-in slide-in-from-bottom-6 shadow-sm">
                    <div className="flex items-center gap-4 text-emerald-700 font-black text-3xl mb-10 border-b border-emerald-200/60 pb-6">
                      <div className="p-2 bg-emerald-100 rounded-full text-emerald-600 shadow-inner">
                        <CheckCircle2 size={36} />
                      </div>
                      Genuine Product
                    </div>
                    
                    <div className="space-y-0 relative before:absolute before:inset-0 before:ml-6 before:-translate-x-px md:before:mx-auto md:before:translate-x-0 before:h-full before:w-1 before:bg-gradient-to-b before:from-emerald-200 before:via-blue-200 before:to-transparent">
                      {searchResult.history.map((event, index) => (
                        <div key={index} className="relative flex items-center justify-between md:justify-normal md:odd:flex-row-reverse group is-active py-5">
                          <div className="flex items-center justify-center w-12 h-12 rounded-full border-4 border-white bg-gradient-to-br from-emerald-400 to-emerald-600 text-white shadow-md shrink-0 md:order-1 md:group-odd:-translate-x-1/2 md:group-even:translate-x-1/2 z-10 transform group-hover:scale-110 transition-transform">
                            {event.status === "Manufactured" && <Factory size={20}/>}
                            {event.status === "In Transit" && <Truck size={20}/>}
                            {event.status === "At Pharmacy" && <Store size={20}/>}
                          </div>
                          
                          <div className="w-[calc(100%-5rem)] md:w-[calc(50%-3rem)] bg-white p-6 rounded-2xl border-2 border-slate-100 shadow-sm hover:shadow-md transition-shadow group-hover:border-emerald-200">
                            <div className="flex items-center justify-between mb-2">
                              <span className="font-black text-slate-800 text-lg">{event.status}</span>
                            </div>
                            <div className="text-slate-500 flex items-center gap-2 text-sm mb-3 font-semibold">
                              <Clock size={16} className="text-slate-400"/> {event.date}
                            </div>
                            <div className="text-slate-600 text-sm mb-4 bg-slate-50 p-3 rounded-xl border border-slate-100">
                              <span className="block text-xs font-bold text-slate-400 uppercase tracking-wider mb-1">Scanned Location</span>
                              <strong className="text-slate-800">{event.location}</strong>
                            </div>
                            <div className="bg-slate-100/80 rounded-lg p-2.5 flex items-center gap-2 text-xs font-mono text-slate-500 overflow-hidden text-ellipsis whitespace-nowrap border border-slate-200">
                              <Activity size={14} className="text-blue-500 flex-shrink-0"/> <span className="font-semibold text-slate-600">Tx:</span> {event.txHash}
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {searchResult === "fake" && (
                  <div className="bg-red-50 border-2 border-red-200 rounded-3xl p-8 md:p-10 text-left animate-in fade-in slide-in-from-bottom-6 shadow-sm">
                    <div className="flex items-center gap-4 text-red-700 font-black text-3xl mb-6">
                      <div className="p-2 bg-red-100 rounded-full text-red-600 shadow-inner">
                        <AlertTriangle size={36} />
                      </div>
                      Counterfeit Alert
                    </div>
                    <div className="bg-white p-6 rounded-2xl border border-red-100 shadow-sm">
                      <p className="text-slate-700 text-lg font-medium leading-relaxed">The batch ID <span className="font-mono font-bold bg-slate-100 px-2 py-1 rounded text-slate-800">{searchBatchId}</span> does not exist on the secure VeriMed blockchain ledger.</p>
                      <div className="mt-6 bg-red-100/50 border border-red-200 p-4 rounded-xl flex gap-3">
                        <AlertCircle className="text-red-600 shrink-0 mt-0.5" size={24}/>
                        <p className="font-bold text-red-800">WARNING: Do not consume this product. It may be highly dangerous. Return it to the point of purchase immediately.</p>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            </div>
          )}
        </main>
      </div>
    </div>
  );
}
