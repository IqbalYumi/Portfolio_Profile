import React, { useState, useEffect } from 'react';

function App() {
  const [scrollY, setScrollY] = useState(0);
  const [activeTab, setActiveTab] = useState('attributes');

  useEffect(() => {
    const handleScroll = () => {
      setScrollY(window.scrollY);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className="min-h-screen bg-teal-dark text-cream font-body relative overflow-hidden select-none">
      
      {/* =========================================================
          PARALLAX BACKGROUND LAYER (Deep Teal Gradient)
          ========================================================= */}
      <div 
        className="absolute inset-0 pointer-events-none z-0 transition-transform duration-75 ease-out"
        style={{ transform: `translateY(${scrollY * 0.3}px)` }}
      >
        {/* Gradasi Ambient Teal Gelap Menuju Kedalaman Abyss */}
        <div className="absolute inset-0 bg-linear-to-b from-teal-dark via-space-dark to-[#051a1a] h-[300vh]"></div>
        
        {/* Bioluminescence Glow (Efek Cahaya Organik Bawah Laut) */}
        <div className="absolute top-[15%] left-[-5%] w-96 h-96 rounded-full bg-teal-medium/20 blur-[100px]"></div>
        <div className="absolute top-[50%] right-[-10%] w-125 h-125 rounded-full bg-orange-hair/10 blur-[150px]"></div>
        <div className="absolute top-[75%] left-[10%] w-80 h-80 rounded-full bg-brown-light/15 blur-[100px]"></div>

        {/* Efek Gelembung Air Mengambang */}
        <div className="absolute inset-0 overflow-hidden h-[300vh]">
          <div className="absolute bottom-[10%] left-[12%] w-6 h-6 rounded-full bg-cream/20 blur-[0.5px] animate-bubble-slow"></div>
          <div className="absolute bottom-[25%] left-[45%] w-12 h-12 rounded-full bg-teal-medium/30 blur-[2px] animate-bubble-fast" style={{ animationDelay: '2.5s' }}></div>
          <div className="absolute bottom-[5%] left-[78%] w-16 h-16 rounded-full bg-brown-light/20 blur-[3px] animate-bubble-slow" style={{ animationDelay: '1s' }}></div>
          <div className="absolute bottom-[40%] left-[25%] w-8 h-8 rounded-full bg-orange-hair/20 blur-[1px] animate-bubble-fast" style={{ animationDelay: '4s' }}></div>
          <div className="absolute bottom-[60%] left-[85%] w-10 h-10 rounded-full bg-cream/15 blur-[1.5px] animate-bubble-slow" style={{ animationDelay: '5.5s' }}></div>
        </div>
      </div>

      {/* =========================================================
          PARALLAX MIDGROUND LAYER (HUD Frame HSR)
          ========================================================= */}
      <div 
        className="absolute inset-0 pointer-events-none z-10"
        style={{ transform: `translateY(${scrollY * 0.12}px)` }}
      >
        {/* Garis Grid HUD Geometris ala Honkai Star Rail */}
        <div className="absolute top-48 left-12 w-px h-150 bg-linear-to-b from-cream/20 via-cream/5 to-transparent hidden md:block"></div>
        <div className="absolute top-48 right-12 w-px h-150 bg-linear-to-b from-cream/20 via-cream/5 to-transparent hidden md:block"></div>
        <div className="absolute top-[120vh] left-24 right-24 h-px bg-linear-to-r from-transparent via-brown-light/20 to-transparent hidden md:block"></div>
      </div>

      {/* =========================================================
          FOREGROUND LAYER (Konten Utama - Mode Gelap Sinematik)
          ========================================================= */}
      
      {/* =========================================================
          FIXED HEADER HUD / NAVBAR (Updated Menu)
          ========================================================= */}
    <nav className="fixed top-0 left-0 right-0 z-50 bg-white border-b border-teal-dark/10 px-6 py-4 flex justify-between items-center shadow-sm">
        {/* LOGO */}
        <div className="font-heading text-2xl font-bold tracking-widest italic text-teal-dark flex items-center gap-2">
          <span className="w-2 h-2 rotate-45 bg-orange-hair"></span>
          IQBAL<span className="text-orange-hair">ALFATHI BAGARIB</span>
        </div>
        
        {/* NAV MENUS */}
        <div className="flex gap-2 md:gap-4 font-heading font-medium tracking-wide text-xs md:text-sm overflow-x-auto no-scrollbar">
          {[
            { href: "#hero", label: "HOME" },
            { href: "#character-panel", label: "ABOUT" },
            { href: "#character-panel", label: "PROJECT" },
            { href: "#character-panel", label: "JOURNEY" },
            { href: "#warp-contact", label: "CONTACT" },
          ].map((item, index) => (
            <a 
              key={index}
              href={item.href} 
              className="relative text-teal-dark/80 hover:text-orange-hair transition-colors duration-300 py-1 px-3 shrink-0 group tracking-widest"
            >
              {item.label}
              {/* --- ANIMATED UNDERLINE EFFECT --- */}
              <span className="absolute bottom-0 left-1/2 w-0 h-[2px] bg-orange-hair transition-all duration-300 ease-out -translate-x-1/2 group-hover:w-3/4"></span>
            </a>
          ))}
        </div>
      </nav>

     {/* =========================================================
          1. HERO SECTION (Updated with Welcome Wanderer Style)
          ========================================================= */}
     
      <section id="hero" className="relative z-20 min-h-screen max-w-6xl mx-auto px-6 pt-32 flex flex-col justify-center items-center text-center">
        <div className="space-y-8 max-w-3xl flex flex-col items-center">
          
          {/* Badge Rarity / Path */}
          <div className="inline-flex items-center gap-2 px-4 py-1.5 bg-cream text-teal-dark text-xs font-mono tracking-widest rounded-full font-bold shadow-md animate-pulse">
            <span className="w-1.5 h-1.5 rounded-full bg-orange-hair"></span>
            PATH: THE ERUDITION // CLASS: DATA SCIENTIST
          </div>
          
          {/* Main Hero Typography */}
          <h1 className="font-heading text-5xl md:text-8xl font-black tracking-tight text-cream leading-tight">
            Welcome, <br />
            <span className="block md:inline font-body font-normal text-3xl md:text-5xl text-cream/60 tracking-wide mt-2 md:mt-0">
              Wanderer of the{" "}
            </span>
            {/* Animasi teks fantasi khusus untuk kata Abyss */}
            <span className="animate-fantasy-glow italic font-normal tracking-wide duration-500 inline-block">
              Abyss.
            </span>
          </h1>
          
          {/* Subtitle / Description (Centered & Custom Data Science Tailored) */}
          <p className="text-base md:text-xl text-cream/80 font-body max-w-2xl leading-relaxed mx-auto">
            Selamat datang, Penjelajah. Saya adalah seorang <span className="text-orange-hair font-bold">Data Science Enthusiast</span> yang gemar menyelami lautan data, mengekstrak pola tersembunyi, dan merajut algoritma prediktif dari dalam kegelapan matriks angka. Mari jelajahi insight terdalam bersama.
          </p>
          
          {/* Action Button (Centered) */}
          <div className="pt-4 flex justify-center">
            <a href="#character-panel" className="bg-orange-hair hover:bg-cream hover:text-teal-dark text-cream font-heading tracking-widest px-10 py-4 shadow-2xl transition-all duration-300 transform hover:-translate-y-1 rounded-tl-2xl rounded-br-2xl flex items-center gap-3 cursor-pointer font-bold border border-orange-hair hover:border-cream">
              <span>INITIALIZE DATA MATRIX</span>
              <span className="text-xs animate-ping">▶</span>
            </a>
          </div>

          {/* --- FIXED FLOATING INDICATOR (Dibuat Relative agar tidak Tabrakan) --- */}
          <div className="relative pt-16 pb-8 flex flex-col items-center gap-2 opacity-40 animate-bounce pointer-events-none">
            <span className="text-xs font-mono tracking-widest">ENTER DEEPER</span>
            <span className="text-sm">▼</span>
          </div>

        </div>
      </section>

     {/* =========================================================
          2. CHARACTER DATABASE SECTION (Data Science Profile)
          ========================================================= */}
      <section id="character-panel" className="relative z-20 min-h-screen max-w-6xl mx-auto px-6 py-24 flex flex-col lg:flex-row gap-12 items-stretch">
        
        {/* KIRI: Portrait Showcase (Parallax Effect) */}
        <div 
          className="flex-1 flex justify-center items-center relative min-h-100 lg:min-h-auto"
          style={{ transform: `translateY(${(scrollY - 600) * -0.04}px)` }}
        >
          <div className="absolute w-80 h-80 rounded-full border border-cream/10 border-dashed animate-[spin_40s_linear_infinite]"></div>
          <div className="absolute w-72 h-72 rounded-full border-2 border-brown-light/20"></div>
          
          {/* Framed Core - Data Visual Overlay */}
          <div className="relative w-64 h-80 md:w-72 md:h-105 rounded-[30px_70%_40%_60%/50%_40%_60%_50%] border-4 border-brown-light bg-space-dark overflow-hidden shadow-2xl flex items-center justify-center group">
            {/* --- LANGSUNG PANGGIL DENGAN STRING PATH --- */}
           {/* --- MEMANGGIL LANGSUNG DARI SRC/ASSETS --- */}
            {/* --- MEMANGGIL LANGSUNG TANPA IMPORT DI ATAS --- */}
             <img 
               src={new URL('./assets/LUCIDlucy23.jpg', import.meta.url).href} 
               alt="Iqbal Profile Portrait" 
               className="w-full h-full object-cover object-center transition-transform duration-700 group-hover:scale-105"
             />
             {/* Overlay Teks Informasi Saat Hover */}
             <div className="absolute inset-0 bg-space-dark/80 opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex flex-col items-center justify-center text-center p-6 font-heading italic space-y-2 z-10">
                <span className="text-4xl text-orange-hair block animate-pulse">✦</span>
                <p className="text-xl tracking-wide text-cream">[ DATA MATRIX CORE ]</p>
                <p className="text-xs font-body text-cream/60">Database ID: #2026-IQBAL</p>
             </div>

             {/* Efek Gradasi Ambient */}
             <div className="absolute inset-0 bg-gradient-to-t from-orange-hair/30 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none z-0"></div>
          </div>
        </div>

        {/* KANAN: HUD Control Panel Tab */}
        <div className="w-full lg:w-137.5 bg-space-dark/80 backdrop-blur-md text-cream p-6 md:p-8 rounded-2xl shadow-2xl border border-cream/10 flex flex-col justify-between">
          
          {/* Tab Navigation Menu (HSR Style) */}
          <div className="flex border-b border-cream/10 pb-4 justify-between font-heading text-sm overflow-x-auto no-scrollbar gap-2">
            {[
              { id: 'attributes', label: 'ATTRIBUTES' },
              { id: 'projects', label: 'LIGHTCONES' },
              { id: 'skills', label: 'TRACES' }
            ].map(tab => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`py-2 px-4 transition-all duration-200 border-b-2 tracking-widest ${activeTab === tab.id ? 'border-orange-hair text-orange-hair font-bold bg-cream/5' : 'border-transparent text-cream/40 hover:text-cream'} cursor-pointer`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          {/* Tab Content Display */}
          <div className="flex-1 py-6">
            
            {/* TAB 1: ATTRIBUTES */}
            {activeTab === 'attributes' && (
              <div className="space-y-6 animate-fadeIn">
                <div>
                  <h3 className="font-heading text-3xl font-bold tracking-wide text-brown-light italic">The Erudite Intelligence</h3>
                  <p className="font-mono text-xs text-orange-hair mt-1">LV. 80 / E6 // DATA SCIENCE ENTHUSIAST</p>
                </div>
                <p className="text-cream/70 text-sm leading-relaxed">
                  Fokus pada eksplorasi penalaran probabilitas dan estimasi ketidakpastian (*uncertainty estimation*). Gemar mengubah tumpukan logit mentah menjadi visualisasi distribusi probabilitas murni yang konklusif.
                </p>
                
                {/* Core Skills Stats Grid */}
                <div className="grid grid-cols-2 gap-4 pt-4 border-t border-cream/10 font-mono text-xs">
                  <div className="flex flex-col gap-1 p-2 bg-cream/5 border border-cream/5 rounded">
                    <div className="flex justify-between">
                      <span className="opacity-60">PYTORCH / TRAINING</span>
                      <span className="text-orange-hair">92%</span>
                    </div>
                    <div className="w-full h-[3px] bg-cream/10 rounded-full mt-1 overflow-hidden">
                      <div className="bg-orange-hair h-full w-[92%]"></div>
                    </div>
                  </div>
                  <div className="flex flex-col gap-1 p-2 bg-cream/5 border border-cream/5 rounded">
                    <div className="flex justify-between">
                      <span className="opacity-60">NUMPY / DATA ANALYSIS</span>
                      <span className="text-orange-hair">95%</span>
                    </div>
                    <div className="w-full h-[3px] bg-cream/10 rounded-full mt-1 overflow-hidden">
                      <div className="bg-orange-hair h-full w-[95%]"></div>
                    </div>
                  </div>
                  <div className="flex flex-col gap-1 p-2 bg-cream/5 border border-cream/5 rounded">
                    <div className="flex justify-between">
                      <span className="opacity-60">MATPLOTLIB / VISUALS</span>
                      <span className="text-orange-hair">88%</span>
                    </div>
                    <div className="w-full h-[3px] bg-cream/10 rounded-full mt-1 overflow-hidden">
                      <div className="bg-teal-medium h-full w-[88%]"></div>
                    </div>
                  </div>
                  <div className="flex flex-col gap-1 p-2 bg-cream/5 border border-cream/5 rounded">
                    <div className="flex justify-between">
                      <span className="opacity-60">PROBABILITY LOGIC</span>
                      <span className="text-orange-hair">90%</span>
                    </div>
                    <div className="w-full h-[3px] bg-cream/10 rounded-full mt-1 overflow-hidden">
                      <div className="bg-teal-medium h-full w-[90%]"></div>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* TAB 2: LIGHTCONES (PROJECTS) */}
            {activeTab === 'projects' && (
              <div className="space-y-4 animate-fadeIn">
                <h3 className="font-heading text-xl font-bold text-brown-light mb-2">Equipped Artifacts & Experiments</h3>
                
                {/* Project 1 */}
                <div className="flex gap-4 p-3 bg-cream/5 border border-cream/10 rounded-xl hover:border-orange-hair/40 transition-colors group">
                  <div className="w-12 h-16 bg-cream/10 rounded flex items-center justify-center font-heading italic text-orange-hair text-xl shadow transition-transform group-hover:scale-105">✦</div>
                  <div className="flex-1">
                    <h4 className="font-heading font-bold text-sm text-cream flex justify-between">
                      <span>MNIST Logits Uncertainty Estimator</span>
                      <span className="text-xs font-mono text-orange-hair">5★</span>
                    </h4>
                    <p className="text-xs text-cream/60 mt-0.5 leading-relaxed">
                      Menganalisis probabilitas rata-rata dan deviasi standar distribusi logit dari model klasifikasi digit untuk mengukur tingkat ketidakpastian prediksi neural network.
                    </p>
                  </div>
                </div>

                {/* Project 2 */}
                <div className="flex gap-4 p-3 bg-cream/5 border border-cream/10 rounded-xl hover:border-orange-hair/40 transition-colors group">
                  <div className="w-12 h-16 bg-cream/10 rounded flex items-center justify-center font-heading italic text-orange-hair text-xl shadow transition-transform group-hover:scale-105">✦</div>
                  <div className="flex-1">
                    <h4 className="font-heading font-bold text-sm text-cream flex justify-between">
                      <span>Autonomous Dataset Structurer</span>
                      <span className="text-xs font-mono text-orange-hair">4★</span>
                    </h4>
                    <p className="text-xs text-cream/60 mt-0.5 leading-relaxed">
                      Sistem otomatisasi pipeline data untuk kompresi, organisasi berkas mentah, dan validasi ekstensi berkas instrumentasi eksperimental (`tk10`).
                    </p>
                  </div>
                </div>
              </div>
            )}

            {/* TAB 3: TRACES (JOURNEY / SKILLS) */}
            {activeTab === 'skills' && (
              <div className="space-y-4 animate-fadeIn">
                <h3 className="font-heading text-xl font-bold text-brown-light">Traces / Core Methodology</h3>
                <p className="text-xs text-cream/40">Pohon kapabilitas taktis pemrosesan arsitektur data:</p>
                
                {/* Trace Tree Diagram */}
                <div className="flex flex-col items-center gap-2 py-2 select-none">
                  {/* Ultimate Node */}
                  <div className="w-12 h-12 rounded-full bg-orange-hair text-cream flex items-center justify-center font-bold text-xs shadow-lg border-2 border-cream animate-pulse cursor-help" title="Predictive Inference Engine">ULT</div>
                  <span className="text-[11px] font-mono tracking-wider text-brown-light">Inference Engine</span>
                  
                  <div className="w-0.5 h-6 bg-cream/20"></div>
                  
                  {/* Skill Nodes Branch */}
                  <div className="flex gap-12">
                    <div className="flex flex-col items-center relative">
                      <div className="w-10 h-10 rounded-full bg-teal-medium text-cream flex items-center justify-center font-bold text-xs border border-cream/20 cursor-help" title="Data Cleansing & Distribution Statistical Analysis">STAT</div>
                      <span className="text-[10px] font-mono mt-1 opacity-75">Data Analytics</span>
                    </div>
                    <div className="flex flex-col items-center">
                      <div className="w-10 h-10 rounded-full bg-teal-medium text-cream flex items-center justify-center font-bold text-xs border border-cream/20 cursor-help" title="Deep Learning Architecture Design & Optimization">DL</div>
                      <span className="text-[10px] font-mono mt-1 opacity-75">Model Architecture</span>
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* Info Footer HUD */}
          <div className="border-t border-cream/10 pt-4 flex justify-between items-center text-xs font-mono text-cream/40">
            <span>MATRIX PROTOCOL: SECURE</span>
            <span className="text-orange-hair">UID: 2026-DATA-SCI</span>
          </div>
        </div>
      </section>
     Konsep ini jauh lebih keren dan sinematik! Jadi, alih-alih memisahkannya menjadi tiga kotak mandiri, kita satukan semua bab ke dalam satu jalur konstelasi linier yang panjang secara horizontal (o--------o--------o--------o).

Jalur ini akan membentang dari kiri ke kanan. Di setiap bulatan node (o), terdapat nomor bab dan judulnya. Saat kotak atau bulatan bab tersebut didekati kursor, garis penghubung antar-bab akan menyala oranye, dan detail modul belajarnya akan muncul ke permukaan.

Berikut adalah kode komponen Expedition Journey Map versi linier horizontal terbaru:

JavaScript
      {/* =========================================================
          3. EXPEDITION JOURNEY SECTION (Linear Horizontal Star Map)
          ========================================================= */}
      <section id="journey" className="relative z-20 max-w-6xl mx-auto px-6 py-24 overflow-hidden">
        
        {/* Section Header */}
        <div className="text-center space-y-2 mb-20">
          <div className="text-xs font-mono tracking-widest text-orange-hair">WARP TRAIL // LEVEL SELECT</div>
          <h2 className="font-heading text-4xl md:text-5xl font-bold tracking-wide text-cream italic">
            Expedition Progress Trail
          </h2>
          <div className="w-24 h-[1px] bg-gradient-to-r from-transparent via-brown-light to-transparent mx-auto mt-4"></div>
        </div>

        {/* LINEAR STAR RAILWAY CONTAINER */}
        <div className="relative w-full py-12 px-4 overflow-x-auto no-scrollbar">
          
          {/* Pembungkus Jalur (Lebar minimum dipatok agar garis horizontalnya memanjang gagah di layar kecil) */}
          <div className="relative min-w-[900px] flex justify-between items-start">
            
            {/* --------------------------------------------------
                BACKBONE RAIL (Garis Utama Jalur Kereta Antariksa)
                -------------------------------------------------- */}
            {/* Garis Dasar Mati (Background) */}
            <div className="absolute top-[22px] left-8 right-8 h-[2px] bg-cream/10 z-0"></div>
            
            {/* Garis Aktif Menyala Semuanya (Sinyal Estetik) */}
            <div className="absolute top-[22px] left-8 w-[50%] h-[2px] bg-gradient-to-r from-teal-medium to-orange-hair z-0 opacity-70"></div>


            {/* --------------------------------------------------
                CHAPTER STATIONS (Perulangan Node Bab o---o---o)
                -------------------------------------------------- */}
            {[
              {
                id: "01",
                label: "Bab 1",
                title: "The Data Cradle",
                level: "Basic Level",
                status: "COMPLETED",
                color: "border-teal-medium text-teal-medium bg-teal-medium/10",
                modules: ["Python Syntax", "Data Structures", "NumPy Vectorization"]
              },
              {
                id: "02",
                label: "Bab 2",
                title: "Synaptic Deep Dive",
                level: "Intermediate",
                status: "IN PROGRESS",
                color: "border-orange-hair text-orange-hair bg-orange-hair/10 animate-pulse",
                modules: ["PyTorch Tensors", "Neural Networks", "MNIST Training"]
              },
              {
                id: "03",
                label: "Bab 3",
                title: "The Abyss Oracle",
                level: "Advanced",
                status: "LOCKED",
                color: "border-brown-light/40 text-brown-light/40 bg-transparent",
                modules: ["Uncertainty Estimation", "Logit Distributions", "Model Calibration"]
              },
              {
                id: "04",
                label: "Bab 4",
                title: "Galaxy Deployment",
                level: "Expert Frontier",
                status: "LOCKED",
                color: "border-cream/20 text-cream/20 bg-transparent",
                modules: ["Pipeline Optimization", "API Serving", "Cloud Infrastructure"]
              }
            ].map((node, index) => (
              <div key={index} className="flex flex-col items-center w-56 relative z-10 group cursor-pointer">
                
                {/* 1. NODE BULATAN UTAMA o(Bab X) */}
                <div className={`w-12 h-12 rounded-full border-2 flex flex-col items-center justify-center transition-all duration-500 bg-space-dark font-mono text-[10px] font-bold tracking-tighter ${node.color} group-hover:scale-115 group-hover:border-orange-hair group-hover:text-orange-hair group-hover:shadow-[0_0_15px_rgba(232,98,42,0.4)]`}>
                  <span>{node.id}</span>
                  <span className="text-[7px] uppercase tracking-widest -mt-0.5">{node.label}</span>
                </div>

                {/* Status Indicator Dot Kecil di Atas Node */}
                <div className={`w-1.5 h-1.5 rounded-full mt-2 transition-colors ${
                  node.status === "COMPLETED" ? "bg-teal-medium" :
                  node.status === "IN PROGRESS" ? "bg-orange-hair" : "bg-cream/20"
                }`}></div>

                {/* 2. KOTAK INFORMASI BAB (Muncul Menggantung di Bawah Jalur) */}
                <div className="mt-6 w-full bg-space-dark/90 p-4 rounded-xl border border-cream/5 text-center transition-all duration-300 group-hover:border-orange-hair/30 group-hover:bg-space-dark shadow-xl group-hover:-translate-y-1">
                  
                  <span className="text-[9px] font-mono opacity-40 tracking-widest block uppercase">
                    {node.level}
                  </span>
                  
                  <h4 className="font-heading font-bold text-sm text-cream mt-1 group-hover:text-orange-hair transition-colors">
                    {node.title}
                  </h4>
                  
                  <div className="w-8 h-[1px] bg-cream/10 mx-auto my-3 group-hover:bg-orange-hair/30 transition-colors"></div>
                  
                  {/* Daftar Modul Mini di Dalam Bab */}
                  <ul className="text-[11px] font-body text-cream/60 space-y-1 text-left inline-block">
                    {node.modules.map((mod, mIdx) => (
                      <li key={mIdx} className="flex items-center gap-1.5">
                        <span className="text-orange-hair opacity-70">✦</span>
                        <span className="truncate max-w-[160px]">{mod}</span>
                      </li>
                    ))}
                  </ul>

                </div>

              </div>
            ))}

          </div>
        </div>

        {/* Swipe Hint untuk Pengguna Mobile */}
        <div className="text-center mt-6 opacity-30 font-mono text-[10px] tracking-widest md:hidden">
          ◀ SWIPE TO EXPLORE ORBIT TRAIL ▶
        </div>

      </section>

      {/* 3. WARP CONTACT SECTION */}
      <section id="warp-contact" className="relative z-20 max-w-4xl mx-auto px-6 py-28 text-center space-y-8">
        <div className="space-y-3">
          <h2 className="font-heading text-4xl md:text-6xl font-bold tracking-wide text-cream">Ready For Departure?</h2>
          <p className="max-w-md mx-auto text-cream/60 text-sm">
            Kirim koordinat transmisi sinyal kamu untuk memulai ekspedisi kolaborasi baru.
          </p>
        </div>

        <form className="max-w-md mx-auto bg-space-dark/90 text-cream p-6 md:p-8 rounded-tr-[40px] rounded-bl-[40px] shadow-2xl border-2 border-brown-light text-left space-y-4 relative overflow-hidden">
          <div className="absolute top-0 right-0 w-8 h-8 bg-brown-light rounded-bl-full pointer-events-none"></div>
          
          <div className="space-y-1">
            <label className="block text-[11px] font-mono tracking-widest text-brown-light">PASSENGER NAME :</label>
            <input 
              type="text" 
              placeholder="Your Name" 
              className="w-full bg-cream/5 border-b border-cream/20 focus:border-orange-hair py-2 px-3 text-sm rounded outline-none transition-colors font-body text-cream"
            />
          </div>

          <div className="space-y-1">
            <label className="block text-[11px] font-mono tracking-widest text-brown-light">FREQUENCY SIGNAL (EMAIL) :</label>
            <input 
              type="email" 
              placeholder="your@frequency.com" 
              className="w-full bg-cream/5 border-b border-cream/20 focus:border-orange-hair py-2 px-3 text-sm rounded outline-none transition-colors font-body text-cream"
            />
          </div>

          <div className="space-y-1">
            <label className="block text-[11px] font-mono tracking-widest text-brown-light">TRANSMISSION LOG :</label>
            <textarea 
              rows="3"
              placeholder="Write your mission objective..." 
              className="w-full bg-cream/5 border border-cream/20 focus:border-orange-hair p-3 text-sm rounded-lg outline-none transition-colors font-body text-cream resize-none"
            ></textarea>
          </div>

          <div className="pt-4">
            <button 
              type="submit" 
              onClick={(e) => e.preventDefault()}
              className="w-full bg-orange-hair hover:bg-cream hover:text-teal-dark text-cream font-heading font-bold tracking-widest py-3 text-xs rounded transition-all duration-300 shadow-md cursor-pointer"
            >
              EXECUTE WARP BEACON ✦
            </button>
          </div>
        </form>

        <p className="text-[11px] text-cream/30 pt-16 font-mono tracking-wider">
          &copy; 2026 Sirena OS. All Data Matrix Synchronized.
        </p>
      </section>

      {/* =========================================================
          4. CONTACT & TERMINAL INTERFACE SECTION
          ========================================================= */}
      <section id="contact" className="relative z-20 max-w-4xl mx-auto px-6 py-24">
        
        {/* Border Frame Top Decorative */}
        <div className="w-full h-[1px] bg-gradient-to-r from-transparent via-cream/20 to-transparent mb-16"></div>

        <div className="bg-space-dark/90 backdrop-blur-md rounded-2xl border border-cream/10 p-8 md:p-12 shadow-2xl relative overflow-hidden">
          {/* Decorative Corner Tags */}
          <div className="absolute top-0 left-0 w-3 h-3 border-t-2 border-l-2 border-orange-hair"></div>
          <div className="absolute top-0 right-0 w-3 h-3 border-t-2 border-r-2 border-orange-hair"></div>
          <div className="absolute bottom-0 left-0 w-3 h-3 border-b-2 border-l-2 border-orange-hair"></div>
          <div className="absolute bottom-0 right-0 w-3 h-3 border-b-2 border-r-2 border-orange-hair"></div>

          <div className="text-center space-y-6 max-w-2xl mx-auto">
            {/* Header Mini */}
            <div className="text-xs font-mono tracking-widest text-orange-hair animate-pulse">
              SYNC_COMMS // ESTABLISHING CONNECTION
            </div>
            
            <h2 className="font-heading text-3xl md:text-4xl font-bold tracking-wide text-cream italic">
              Connect with Iqbal
            </h2>
            
            <p className="text-sm md:text-base text-cream/70 font-body leading-relaxed">
              Sistem transmisi data terbuka. Jika Anda tertarik dengan eksperimen arsitektur deep learning, optimasi probabilitas logit, atau sekadar ingin berdiskusi mengenai dunia data science, silakan ketuk salah satu node frekuensi di bawah ini.
            </p>

            {/* SOCIAL MEDIA NODE LINK GRID */}
            <div className="flex flex-wrap justify-center gap-6 pt-8">
              
              {/* 1. GITHUB */}
              <a 
                href="https://github.com/IqbalYumi" 
                target="_blank" 
                rel="noopener noreferrer"
                className="w-14 h-14 rounded-xl border border-cream/10 bg-cream/5 flex items-center justify-center text-cream hover:text-orange-hair hover:border-orange-hair/50 hover:bg-space-dark transition-all duration-300 hover:-translate-y-1.5 hover:shadow-[0_0_15px_rgba(232,98,42,0.3)] group"
                title="GitHub Repository"
              >
                <svg className="w-6 h-6 fill-current transition-transform duration-300 group-hover:scale-115" viewBox="0 0 24 24">
                  <path d="M12 2A10 10 0 0 0 2 12c0 4.42 2.87 8.17 6.84 9.5.5.08.66-.23.66-.5v-1.69c-2.77.6-3.36-1.34-3.36-1.34-.46-1.16-1.11-1.47-1.11-1.47-.9-.62.07-.6.07-.6 1 .07 1.53 1.03 1.53 1.03.9 1.52 2.34 1.07 2.91.83.1-.65.35-1.09.63-1.34-2.22-.25-4.55-1.11-4.55-4.94 0-1.1.39-1.99 1.03-2.69-.1-.25-.45-1.27.1-2.64 0 0 .84-.27 2.75 1.02A9.58 9.58 0 0 1 12 6.84c.85.04 1.71.15 2.5.43 1.91-1.3 2.75-1.02 2.75-1.02.55 1.37.2 2.39.1 2.64.64.7 1.03 1.6 1.03 2.69 0 3.84-2.34 4.68-4.57 4.93.36.31.68.92.68 1.85V21c0 .27.16.59.67.5C19.14 20.16 22 16.42 22 12A10 10 0 0 0 12 2z"/>
                </svg>
              </a>

              {/* 2. LINKEDIN */}
              <a 
                href="https://linkedin.com/in/Iqbal Alfathi Bagarib" 
                target="_blank" 
                rel="noopener noreferrer"
                className="w-14 h-14 rounded-xl border border-cream/10 bg-cream/5 flex items-center justify-center text-cream hover:text-orange-hair hover:border-orange-hair/50 hover:bg-space-dark transition-all duration-300 hover:-translate-y-1.5 hover:shadow-[0_0_15px_rgba(232,98,42,0.3)] group"
                title="LinkedIn Network"
              >
                <svg className="w-6 h-6 fill-current transition-transform duration-300 group-hover:scale-115" viewBox="0 0 24 24">
                  <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.32 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.79M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z"/>
                </svg>
              </a>

              {/* 3. INSTAGRAM */}
              <a 
                href="https://instagram.com/ajasendiri____" 
                target="_blank" 
                rel="noopener noreferrer"
                className="w-14 h-14 rounded-xl border border-cream/10 bg-cream/5 flex items-center justify-center text-cream hover:text-orange-hair hover:border-orange-hair/50 hover:bg-space-dark transition-all duration-300 hover:-translate-y-1.5 hover:shadow-[0_0_15px_rgba(232,98,42,0.3)] group"
                title="Instagram Profile"
              >
                <svg className="w-6 h-6 fill-current transition-transform duration-300 group-hover:scale-115" viewBox="0 0 24 24">
                  <path d="M7.8 2h8.4C19.4 2 22 4.6 22 7.8v8.4a5.8 5.8 0 0 1-5.8 5.8H7.8C4.6 22 2 19.4 2 16.2V7.8A5.8 5.8 0 0 1 7.8 2m-.2 2A3.6 3.6 0 0 0 4 7.6v8.8A3.6 3.6 0 0 0 7.6 20h8.8a3.6 3.6 0 0 0 3.6-3.6V7.6A3.6 3.6 0 0 0 16.4 4H7.6m12.4 2.25a.75.75 0 1 1 0 1.5.75.75 0 0 1 0-1.5M12 7a5 5 0 1 1 0 10 5 5 0 0 1 0-10m0 2a3 3 0 1 0 0 6 3 3 0 0 0 0-6z"/>
                </svg>
              </a>

              {/* 4. FACEBOOK */}
              <a 
                href="https://facebook.com/yuyuuki.yunimeyuki" 
                target="_blank" 
                rel="noopener noreferrer"
                className="w-14 h-14 rounded-xl border border-cream/10 bg-cream/5 flex items-center justify-center text-cream hover:text-orange-hair hover:border-orange-hair/50 hover:bg-space-dark transition-all duration-300 hover:-translate-y-1.5 hover:shadow-[0_0_15px_rgba(232,98,42,0.3)] group"
                title="Facebook Interface"
              >
                <svg className="w-6 h-6 fill-current transition-transform duration-300 group-hover:scale-115" viewBox="0 0 24 24">
                  <path d="M22 12c0-5.52-4.48-10-10-10S2 6.48 2 12c0 4.84 3.44 8.87 8 9.8V15H8v-3h2V9.5C10 7.57 11.57 6 13.5 6H16v3h-2c-.55 0-1 .45-1 1v2h3v3h-3v6.95c4.56-.93 8-4.96 8-9.85z"/>
                </svg>
              </a>

              {/* 5. TIKTOK */}
              <a 
                href="https://tiktok.com/@Iqbal_Lucis" 
                target="_blank" 
                rel="noopener noreferrer"
                className="w-14 h-14 rounded-xl border border-cream/10 bg-cream/5 flex items-center justify-center text-cream hover:text-orange-hair hover:border-orange-hair/50 hover:bg-space-dark transition-all duration-300 hover:-translate-y-1.5 hover:shadow-[0_0_15px_rgba(232,98,42,0.3)] group"
                title="TikTok Feed"
              >
                <svg className="w-6 h-6 fill-current transition-transform duration-300 group-hover:scale-115" viewBox="0 0 24 24">
                  <path d="M12.525.02c1.31 0 2.583.397 3.66 1.144a7.351 7.351 0 0 1 .645-.064A5.674 5.674 0 0 0 22 6.776V11.2c-1.303-.016-2.584-.424-3.666-1.183a8.1 8.1 0 0 1-.413 2.502v4.864c0 3.655-2.922 6.617-6.526 6.617C7.79 24 4.87 21.038 4.87 17.383c0-3.656 2.92-6.618 6.525-6.618.324 0 .647.025.967.075V15.3c-.312-.075-.63-.112-.967-.112a3.197 3.197 0 0 0-3.176 3.195c0 1.766 1.42 3.196 3.176 3.196a3.197 3.197 0 0 0 3.176-3.196V0h-3.246z"/>
                </svg>
              </a>

            </div>

            {/* Sub HUD Parameter Footer Info */}
            <div className="pt-8 text-[11px] font-mono text-cream/30 flex justify-between items-center border-t border-cream/5 mt-8">
              <span>COMMS_PROTOCOL: STABLE</span>
              <span>GEO_LOCATION: INDONESIA</span>
            </div>

          </div>
        </div>
      </section>

    </div>

    
  );
}

export default App;