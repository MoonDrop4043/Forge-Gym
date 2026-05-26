import { motion, useScroll, useTransform } from "motion/react";
import { ArrowRight, Trophy, Zap, Users, MapPin, Activity, MessageSquare, ChevronRight, Instagram, Youtube, Phone, Menu, X, Dumbbell, Flame, Sparkles, Bell, Calendar, Heart, Megaphone, Search, Check } from "lucide-react";
import React, { useState, useRef, useEffect } from "react";
import { createUserWithEmailAndPassword, signInWithEmailAndPassword, signOut, onAuthStateChanged } from "firebase/auth";
import { setDoc, doc, getDoc, serverTimestamp, collection, getDocs, deleteDoc, updateDoc } from "firebase/firestore";
import { auth, db, handleFirestoreError, OperationType } from "./firebase";

// --- Components ---

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);

  const navLinks = [
    { name: "Sobre Nós", href: "#sobre-nos" },
    { name: "Notícias", href: "#noticias" },
    { name: "Planos", href: "#planos" },
    { name: "Matrícula", href: "#matricula" },
  ];

  return (
    <nav className="fixed top-0 w-full z-50 border-b border-white/10 bg-black/40 backdrop-blur-xl">
      <div className="max-w-7xl mx-auto px-10 h-20 flex items-center justify-between">
        <div className="flex items-center gap-2 group cursor-pointer" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}>
          <div className="w-10 h-10 bg-iron-red rounded-sm flex items-center justify-center font-black text-2xl skew-x-[-12deg] group-hover:skew-x-0 transition-transform">F</div>
          <span className="text-xl font-black tracking-tighter italic uppercase">FORGE</span>
        </div>
        
        <div className="hidden md:flex items-center gap-8 text-[11px] font-bold tracking-[0.2em] uppercase text-white/60">
          {navLinks.map((link) => (
            <a 
              key={link.name}
              href={link.href} 
              className="hover:text-white transition-colors"
            >
              {link.name}
            </a>
          ))}
        </div>

        <div className="flex items-center gap-4">
          <button 
            onClick={() => document.getElementById('login')?.scrollIntoView({ behavior: 'smooth' })}
            className="hidden sm:block px-6 py-2 bg-iron-red text-[11px] font-black uppercase tracking-widest hover:bg-blue-700 transition-colors shadow-[0_0_20px_rgba(37,99,235,0.3)] cursor-pointer"
          >
            Login / Área GP
          </button>
          
          <button 
            className="md:hidden text-white p-2"
            onClick={() => setIsOpen(!isOpen)}
          >
            {isOpen ? <X /> : <Menu />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <motion.div 
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="md:hidden absolute top-20 w-full bg-iron-black border-b border-white/10 p-10 flex flex-col gap-6"
        >
          {navLinks.map((link) => (
            <a 
              key={link.name}
              href={link.href} 
              onClick={() => setIsOpen(false)}
              className="text-xl font-black italic uppercase tracking-tighter text-white/60 hover:text-iron-red transition-colors"
            >
              {link.name}
            </a>
          ))}
          <button 
            onClick={() => {
              setIsOpen(false);
              document.getElementById('login')?.scrollIntoView({ behavior: 'smooth' });
            }}
            className="w-full py-4 bg-iron-red text-[11px] font-black uppercase tracking-widest"
          >
            Login / Área GP
          </button>
        </motion.div>
      )}
    </nav>
  );
};

const Hero = () => {
  const { scrollY } = useScroll();
  const y = useTransform(scrollY, [0, 500], [0, 200]);

  return (
    <section className="relative min-h-screen flex flex-col justify-center overflow-hidden pt-20">
      <motion.div style={{ y }} className="absolute inset-0 z-0">
        <img 
          src="https://images.unsplash.com/photo-1534438327276-14e5300c3a48?auto=format&fit=crop&q=80&w=2070" 
          alt="Forge Empire"
          className="w-full h-full object-cover grayscale opacity-20"
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 bg-gradient-to-tr from-iron-red/10 via-iron-black/80 to-iron-black" />
      </motion.div>

      <div className="relative z-10 max-w-7xl mx-auto px-10 w-full grid grid-cols-1 md:grid-cols-12 items-center gap-12">
        <div className="md:col-span-8">
          <motion.div 
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
          >
            <span className="text-iron-red font-mono text-sm tracking-[0.3em] uppercase mb-4 block">Est. 2018 | São Caetano do Sul</span>
            <h1 className="text-7xl md:text-9xl font-black italic tracking-tighter leading-[0.85] uppercase mb-8">
              The House of<br /><span className="text-transparent bg-clip-text bg-gradient-to-r from-white to-white/40">Bodybuilding</span>
            </h1>
            <p className="text-lg md:text-xl text-white/60 max-w-xl mb-10 leading-relaxed font-light">
              Experience the highest standard of training in Latin America. Powered by world-class Panatta Sport equipment and the elite minds of bodybuilding.
            </p>
            <div className="flex flex-wrap gap-8 mb-12">
              <div className="flex flex-col border-l-2 border-iron-red pl-4">
                <span className="text-2xl font-black italic">24/7</span>
                <span className="text-[10px] uppercase tracking-widest text-white/40">Access Hours</span>
              </div>
              <div className="flex flex-col border-l-2 border-iron-red pl-4">
                <span className="text-2xl font-black italic">6,000 m²</span>
                <span className="text-[10px] uppercase tracking-widest text-white/40">Training Area</span>
              </div>
              <div className="flex flex-col border-l-2 border-iron-red pl-4">
                <span className="text-2xl font-black italic">450+</span>
                <span className="text-[10px] uppercase tracking-widest text-white/40">Elite Machines</span>
              </div>
            </div>
            <div className="flex gap-4">
              <button className="group flex items-center gap-3 bg-iron-red text-white px-10 py-5 font-black uppercase tracking-widest hover:bg-red-700 transition-all duration-300 shadow-xl">
                Explore CT <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </button>
              <button className="px-10 py-5 border border-white/20 font-black uppercase tracking-widest hover:bg-white hover:text-black transition-all duration-300">
                PRO Team
              </button>
            </div>
          </motion.div>
        </div>

        <div className="md:col-span-4 hidden md:block">
           <motion.div 
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.2 }}
            className="bg-black/60 border border-white/10 p-8 rounded-lg backdrop-blur-md"
           >
              <div className="flex justify-between items-center mb-6">
                <span className="text-[10px] font-bold uppercase tracking-widest text-white/40">Live Gym Status</span>
                <div className="flex items-center gap-2">
                  <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
                  <span className="text-[10px] font-bold uppercase tracking-widest text-green-500">Optimal</span>
                </div>
              </div>
              <div className="text-5xl font-black italic mb-2">62% <span className="text-sm text-white/40 not-italic font-normal uppercase tracking-widest">Capacity</span></div>
              <div className="w-full h-1 bg-white/10 rounded-full overflow-hidden mb-6">
                <div className="h-full bg-iron-red w-[62%] transition-all duration-1000"></div>
              </div>
              <p className="text-[11px] text-white/40 uppercase tracking-tight leading-relaxed">
                Current window: High machine availability in Cardio Zone B and Monolith Line.
              </p>
           </motion.div>
        </div>
      </div>
    </section>
  );
};

const Stats = () => {
  const stats = [
    { label: "UNIDADES BRASIL", value: "10+", icon: MapPin },
    { label: "EQUIPAMENTOS ELITE", value: "5000+", icon: Activity },
    { label: "ATLETAS PRO", value: "50+", icon: Trophy },
    { label: "MEMBROS ATIVOS", value: "25k+", icon: Users },
  ];

  return (
    <section className="bg-iron-black border-y border-white/10">
      <div className="max-w-7xl mx-auto px-10 grid grid-cols-2 md:grid-cols-4 divide-x divide-white/10">
        {stats.map((stat, i) => (
          <motion.div 
            key={i}
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ delay: i * 0.1 }}
            viewport={{ once: true }}
            className="p-12 flex flex-col items-center text-center group hover:bg-white/[0.02] transition-colors"
          >
            <stat.icon className="w-6 h-6 text-white/20 mb-6 group-hover:text-iron-red transition-colors" />
            <span className="text-6xl font-black italic text-white mb-2 group-hover:text-iron-red transition-colors">{stat.value}</span>
            <span className="text-[11px] font-bold tracking-[0.2em] text-white/40 uppercase">{stat.label}</span>
          </motion.div>
        ))}
      </div>
    </section>
  );
};

const Units = () => {
  const units = [
    { 
      name: "SÃO CAETANO DO SUL", 
      image: "https://images.unsplash.com/photo-1540497077202-7c8a3999166f?q=80&w=2070",
      description: "O maior centro de treinamento da América Latina.",
      tag: "Main Unit"
    },
    { 
      name: "SÃO JOSÉ DOS CAMPOS", 
      image: "https://images.unsplash.com/photo-1534438327276-14e5300c3a48?q=80&w=2070",
      description: "Estrutura moderna focada em performance máxima.",
      tag: "New Opening"
    },
    { 
      name: "CURITIBA", 
      image: "https://images.unsplash.com/photo-1517836357463-d25dfeac3438?q=80&w=2070",
      description: "Excelência técnica em um ambiente industrial.",
      tag: "Performance Zone"
    },
    { 
      name: "CAMPINAS", 
      image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQcT_2ujJX9xTXOxcn0Cx_7P66PA1plYL-VRA&s",
      description: "Infraestrutura premium no coração do interior paulista.",
      tag: "Elite Unit"
    },
    { 
      name: "BELO HORIZONTE", 
      image: "https://images.unsplash.com/photo-1593079831268-3381b0db4a77?q=80&w=2070",
      description: "Onde a força mineira encontra a tecnologia Panatta.",
      tag: "Power House"
    },
    { 
      name: "FLORIANÓPOLIS", 
      image: "https://share.google/UlyCdjFi0uAfRXSTp",
      description: "Treinamento de alto nível com visual de tirar o fôlego.",
      tag: "Island Gym"
    },
    { 
      name: "GOIÂNIA", 
      image: "https://images.unsplash.com/photo-1623874514711-0f321325f318?q=80&w=2070",
      description: "A força do centro-oeste em um complexo imponente.",
      tag: "Growth Hub"
    }
  ];

  return (
    <section id="unidades" className="scroll-mt-20 py-32 px-10 max-w-7xl mx-auto">
      <div className="flex flex-col md:flex-row justify-between items-end mb-20 gap-8">
        <div className="max-w-2xl">
          <span className="text-iron-red font-mono text-sm tracking-[0.3em] uppercase mb-4 block">Strategic Locations</span>
          <h2 className="text-7xl md:text-8xl font-black italic uppercase tracking-tighter leading-[0.85]">The Bodybuilding <br /><span className="text-white/20">Empire</span></h2>
        </div>
        <p className="max-w-xs text-white/40 text-left md:text-right uppercase text-[11px] tracking-widest leading-loose">
          A Forge é mais que uma academia. Somos uma potência que inspira, conecta e transforma vidas todos os dias.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {units.map((unit, i) => (
          <motion.div 
            key={i}
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-40px" }}
            transition={{ duration: 0.8, delay: i * 0.1, ease: [0.16, 1, 0.3, 1] }}
            whileHover={{ y: -8 }}
            className="group relative h-[600px] border border-white/10 overflow-hidden cursor-pointer"
          >
            <div className="absolute inset-0 bg-iron-black">
              <img 
                src={unit.image} 
                alt={unit.name} 
                className="w-full h-full object-cover grayscale opacity-40 group-hover:opacity-100 group-hover:scale-110 transition-all duration-700"
                referrerPolicy="no-referrer"
              />
            </div>
            <div className="absolute inset-0 bg-gradient-to-t from-iron-black via-iron-black/20 to-transparent" />
            
            <div className="absolute top-6 left-6">
               <span className="bg-iron-red text-[9px] font-black px-3 py-1 uppercase italic tracking-widest">{unit.tag}</span>
            </div>

            <div className="absolute inset-x-0 bottom-0 p-8 z-20">
              <h3 className="text-3xl font-black italic uppercase mb-2 group-hover:text-iron-red transition-colors">{unit.name}</h3>
              <p className="text-white/60 text-sm mb-8 uppercase tracking-widest font-bold text-[10px]">{unit.description}</p>
              <button className="w-full py-4 border border-white/20 bg-white/5 backdrop-blur-sm text-[11px] font-black uppercase tracking-[0.3em] group-hover:bg-white group-hover:text-black transition-all">
                Tour the Floor
              </button>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
};

const ModalitiesSection = () => {
  const [activeTab, setActiveTab] = useState(0);

  const modalities = [
    {
      id: "crossfit",
      name: "CROSSFIT / IRON BOX",
      tagline: "FORÇA & CONDICIONAMENTO MULTIDIMENSIONAL",
      description: "Um espaço de ultra performance dedicado ao LPO (Levantamento de Peso Olímpico), ginástica básica e condicionamento metabólico de alta voltagem. Treine com rigs de aço industrial, anilhas competitivas e um plano focado em superação diária.",
      image: "https://images.unsplash.com/photo-1517838277536-f5f99be501cd?q=80&w=1000",
      icon: Flame,
      coach: "Coach Bruno 'Caveira' (Head Coach LPO)",
      schedule: "Segunda a Sábado • Aulas de Hora em Hora",
      specs: ["WODs Diários", "Rigs de Aço Carbono", "Anilhas Olímpicas", "LPO Guideline"],
      benefits: [
        { title: "Condicionamento de Elite", desc: "Desenvolva força explosiva, agilidade e alta capacidade respiratória de forma totalmente integrada." },
        { title: "Força Explosiva Real", desc: "Aplicação direta de transferências biomecânicas de potência sob a supervisão de especialistas certificados." },
        { title: "Sinergia de Grupo", desc: "Treine cercado de pessoas com o mesmo mindset focado na superação e no progresso diário." }
      ]
    },
    {
      id: "yoga",
      name: "YOGA / ALINHAMENTO",
      tagline: "FOCO CIRÚRGICO & RESTAURAÇÃO ARTICULAR",
      description: "Sessões refinadas de Vinyasa Flow e alongamento profundo especialmente articuladas para praticantes de musculação pesada. Otimize sua amplitude física, libere a fáscia muscular de forma estratégica e aprenda o controle de respiração fundamental para cargas extremas.",
      image: "https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?q=80&w=1000",
      icon: Sparkles,
      coach: "Mestra Helena Zen (Especialista em Mobilidade)",
      schedule: "Terças, Quintas e Sábados • Vias Flexíveis",
      specs: ["Deep Stretching", "Melhora de Mobilidade", "Mindset Tuning", "Prevenção de Lesões"],
      benefits: [
        { title: "Amplitude Exponencial", desc: "Aumente a profundidade do seu agachamento e sinta as articulações totalmente protegidas." },
        { title: "Recuperação Acelerada", desc: "Ativação direta do sistema parassimpático, agilizando drasticamente os processos de síntese proteica." },
        { title: "Respiração & Foco", desc: "Aprenda a oxigenar os músculos sob pressão de cargas extremas, mantendo o controle total da mente." }
      ]
    },
    {
      id: "lutas",
      name: "LUTAS / FIGHT COMPLEX",
      tagline: "COMBATE, AGILIDADE & DISCIPLINA",
      description: "Grade de treinos intensa abrangendo Muay Thai, Jiu-Jitsu e Boxe Clássico comandados por atletas profissionais. Ringue de boxe em tamanho oficial de federação, tatames macios e de alta absorção de impacto, e sacos pesados de couro legítimo.",
      image: "https://images.unsplash.com/photo-1517438322307-e67111335449?q=80&w=1000",
      icon: Dumbbell,
      coach: "Sensei Marcus 'Guerreiro' (Faixa Preta 4º Dan)",
      schedule: "Segunda a Sexta • Grade Manhã, Tarde e Noite",
      specs: ["Tatame Absorvente", "Ringue de Boxe Oficial", "Sacos de Pancada Premium", "Técnicas Reais"],
      benefits: [
        { title: "Estímulo Metabólico Brutal", desc: "Queima calórica expressiva de até 800kcal/sessão aliada a reflexo e tempo de reação." },
        { title: "Autodefesa & Resiliência", desc: "Domínio biomecânico corporal no chão e em pé, desenvolvendo força nos núcleos funcionais principais." },
        { title: "Foco sob Alta Pressão", desc: "Fortaleça seu nível mental para tomar decisões rápidas em cenários intensos e de alta adrenalina." }
      ]
    }
  ];

  const currentModality = modalities[activeTab];

  return (
    <section id="modalidades" className="scroll-mt-20 py-32 bg-iron-gray px-10 relative overflow-hidden">
      {/* Background Gradients */}
      <div className="absolute top-0 right-0 w-full h-full bg-[radial-gradient(circle_at_80%_20%,rgba(227,30,36,0.03),transparent_40%)]" />
      
      <div className="max-w-7xl mx-auto relative z-10">
        <div className="flex flex-col md:flex-row justify-between items-end mb-20 gap-8">
          <div className="max-w-2xl">
            <span className="text-iron-red font-mono text-sm tracking-[0.3em] uppercase mb-4 block">Specialized Arenas</span>
            <h2 className="text-7xl md:text-8xl font-black italic uppercase tracking-tighter leading-[0.85]">Além do <br /><span className="text-white">Fisiculturismo</span></h2>
          </div>
          <p className="max-w-xs text-white/40 text-left md:text-right uppercase text-[11px] tracking-widest leading-loose">
            Exploda seus horizontes e impulsione seu rendimento físico completo integrando modalidades de elite à sua rotina.
          </p>
        </div>

        {/* Tab Buttons Container */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          {/* Vertical Menu Buttons */}
          <motion.div 
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-4 flex flex-col gap-4 w-full"
          >
            {modalities.map((m, idx) => {
              const IconComponent = m.icon;
              const isActive = idx === activeTab;
              return (
                <button
                  key={m.id}
                  onClick={() => setActiveTab(idx)}
                  className={`w-full text-left p-8 border transition-all duration-300 flex items-center justify-between group rounded-sm ${
                    isActive 
                      ? "border-iron-red bg-iron-red/5 text-white shadow-[0_4px_20px_rgba(227,30,36,0.15)]" 
                      : "border-white/10 bg-white/[0.02] text-white/60 hover:text-white hover:border-white/30"
                  }`}
                >
                  <div className="flex items-center gap-5">
                    <div className={`w-12 h-12 flex items-center justify-center rounded-sm transition-colors ${
                      isActive ? "bg-iron-red text-white" : "bg-white/5 text-white/40 group-hover:text-white"
                    }`}>
                      <IconComponent className="w-5 h-5" />
                    </div>
                    <div>
                      <div className="font-mono text-[9px] tracking-[0.2em] text-white/40 uppercase">Arena 0{idx + 1}</div>
                      <div className="text-xl font-black italic uppercase tracking-tight">{m.name.split(" / ")[0]}</div>
                    </div>
                  </div>
                  <ChevronRight className={`w-5 h-5 transition-transform ${
                    isActive ? "text-iron-red translate-x-1" : "text-white/20 group-hover:translate-x-1"
                  }`} />
                </button>
              );
            })}
          </motion.div>

          {/* Active Modality Detail Panel */}
          <div className="lg:col-span-8 w-full">
            <motion.div
              key={activeTab}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -30 }}
              transition={{ type: "spring", stiffness: 120, damping: 20 }}
              className="border border-white/10 bg-iron-black p-8 md:p-12 relative overflow-hidden"
            >
              {/* Corner accent */}
              <div className="absolute top-0 right-0 p-4 font-mono text-[8px] text-white/20 tracking-wider">SYSTEM_MODALITY_SYNC_OK</div>
              
              <div className="grid grid-cols-1 md:grid-cols-12 gap-10">
                {/* Content info */}
                <div className="md:col-span-7 flex flex-col justify-between" id="arena-specs">
                  <div>
                    <span className="text-iron-red text-xs font-black uppercase tracking-[0.25em] italic block mb-3">
                      {currentModality.tagline}
                    </span>
                    <h3 className="text-4xl md:text-5xl font-black italic uppercase text-white tracking-tighter mb-6 leading-none">
                      {currentModality.name}
                    </h3>
                    <p className="text-white/60 text-xs md:text-sm leading-relaxed mb-8 uppercase tracking-wide font-medium">
                      {currentModality.description}
                    </p>

                    {/* Meta Specs */}
                    <div className="flex flex-wrap gap-2 mb-10">
                      {currentModality.specs.map((spec, sIdx) => (
                        <span key={sIdx} className="bg-white/5 border border-white/10 px-3 py-1.5 text-[9px] font-bold uppercase tracking-widest text-white/80 rounded-sm">
                          {spec}
                        </span>
                      ))}
                    </div>

                    {/* Coach & Schedule info */}
                    <div className="border-t border-white/10 pt-6 space-y-3">
                      <div className="flex items-center gap-3 text-xs uppercase font-bold tracking-widest text-white/80">
                        <span className="text-iron-red">Treinamento:</span> {currentModality.coach}
                      </div>
                      <div className="flex items-center gap-3 text-xs uppercase font-bold tracking-widest text-white/40">
                        <span>Horários:</span> {currentModality.schedule}
                      </div>
                    </div>
                  </div>
                </div>

                {/* Cover visual on MD+ */}
                <div className="md:col-span-5 relative h-64 md:h-auto min-h-[300px] border border-white/10 overflow-hidden group">
                  <div className="absolute inset-0 bg-iron-black">
                    <img 
                      src={currentModality.image} 
                      alt={currentModality.name} 
                      className="w-full h-full object-cover grayscale opacity-50 group-hover:opacity-100 group-hover:scale-105 transition-all duration-700"
                      referrerPolicy="no-referrer"
                    />
                  </div>
                  <div className="absolute inset-0 bg-gradient-to-t from-iron-black via-iron-black/20 to-transparent" />
                  <div className="absolute bottom-6 left-6 right-6">
                    <span className="bg-iron-red text-[8px] font-black px-3 py-1.5 uppercase italic tracking-widest text-white">
                      ESTRUTURA COMPLETA
                    </span>
                  </div>
                </div>
              </div>

              {/* Benefits Cards Section */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-12 pt-12 border-t border-white/10">
                {currentModality.benefits.map((benefit, bIdx) => (
                  <div key={bIdx} className="p-6 bg-white/[0.02] border border-white/5 flex flex-col justify-between group hover:border-iron-red/30 transition-all">
                    <div>
                      <div className="w-8 h-8 bg-white/5 flex items-center justify-center font-black italic text-sm text-iron-red mb-4 group-hover:bg-iron-red group-hover:text-white transition-colors">
                        0{bIdx + 1}
                      </div>
                      <h4 className="text-white font-black italic uppercase text-sm mb-2 group-hover:text-iron-red transition-colors">
                        {benefit.title}
                      </h4>
                      <p className="text-[11px] text-white/40 uppercase tracking-tight leading-relaxed">
                        {benefit.desc}
                      </p>
                    </div>
                  </div>
                ))}
              </div>

              {/* Action Button */}
              <div className="mt-10 flex justify-end">
                <button
                  onClick={() => document.getElementById('aula-experimental')?.scrollIntoView({ behavior: 'smooth' })}
                  className="flex items-center gap-3 bg-white text-black px-8 py-4 font-black text-[10px] uppercase tracking-widest hover:bg-iron-red hover:text-white transition-all shadow-xl italic skew-x-[-12deg]"
                >
                  <span className="inline-block skew-x-[12deg]">Agendar Treino Experimental</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
};

const AboutSection = () => {
  const [activeCuriosity, setActiveCuriosity] = useState<number | null>(null);

  const curiosities = [
    {
      id: 1,
      title: "Anilhas Calibradas Sob Medida",
      icon: Dumbbell,
      tag: "BIOMECÂNICA EXATA",
      short: "Todas as nossas anilhas e halteres de ferro fundido são produzidos com pesagem de precisão.",
      longer: "Fundidas com ligas especiais no coração das metalúrgicas brasileiras de excelência, cada peça passa por uma usinagem computadorizada para garantir uma margem de variação menor que 0.1% (tolerância equivalente ao padrão de competições internacionais). Seu treino de carga progressiva é exatamente o que está marcado no ferro — sem descuidos ou desequilíbrios físicos, blindando suas articulações.",
      stat: "< 1g De Variação"
    },
    {
      id: 2,
      title: "Frequência Sônica Acústica",
      icon: Activity,
      tag: "ESTÍMULO NEURO-SÔNICO",
      short: "Nossas playlists de treino não são aleatórias, elas usam frequência psicoacústica biativa.",
      longer: "A engenharia acústica das Arenas Forge foi projetada com subwoofers industriais estrategicamente angulados para fazer reverberar batidas graves calibradas especificamente entre 130 e 145 BPM em ressonância harmônica. Estudos de fisiologia esportiva demonstram que esse padrão sônico estimula as glândulas suprarrenais, acelerando a captação de oxigênio muscular e reduzindo a percepção de fadiga motora.",
      stat: "140 BPM Ressonância"
    },
    {
      id: 3,
      title: "The Iron Bell (Sino de Ferro)",
      icon: Trophy,
      tag: "RITUAL DE FORÇA",
      short: "Um sino de bronze maciço de 15kg forjado à mão que representa o ápice da jornada.",
      longer: "No coração do CT, repousa o sino gravado com as marcas dos maiores campeões da casa. A regra é rígida: o sino só pode ser badalado de forma oficial quando um membro supera seu Recorde Pessoal absoluto (PR) de carga em agachamento, supino ou levantamento terra, testemunhado por um coach experiente. A badalada sela o nome do atleta na lenda do dia sob o grito da comunidade.",
      stat: "15kg Bronze Maciço"
    },
    {
      id: 4,
      title: "Ar Puro Elevado a Nível Médico",
      icon: Zap,
      tag: "MÁXIMA MITOCÔNDRIA",
      short: "Isolamento térmico pressurizado e filtros HEPA hospitalares que renovam o oxigênio.",
      longer: "Treinar em ambiente fechado com ar viciado reduz seu ejetamento cardíaco. Nossos sistemas pneumáticos renovam e purificam 100% do oxigênio interno a cada 4 minutos com purificação tripla de nível de UTIs cirúrgicas. Além de filtrar 99.9% de resíduos de magnésio e suor, o oxigênio é sutilmente infundido em doses ideais de ozônio ativo para elevar a oxigenação celular e a velocidade de regeneração pós-série.",
      stat: "Renovação 4 Min"
    }
  ];

  return (
    <section id="sobre-nos" className="scroll-mt-20 py-32 bg-iron-black relative overflow-hidden text-white border-b border-white/10">
      {/* Background aesthetics represent a steel forge, warm heat and structured layout */}
      <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(circle_at_20%_30%,rgba(227,30,36,0.02),transparent_40%)]" />
      <div className="absolute bottom-0 right-0 w-full h-full bg-[radial-gradient(circle_at_80%_85%,rgba(245,158,11,0.02),transparent_40%)]" />

      <div className="max-w-7xl mx-auto px-10 relative z-10">
        
        {/* Section Header */}
        <div className="flex flex-col lg:flex-row justify-between items-start lg:items-end mb-24 gap-10">
          <div className="max-w-3xl">
            <span className="text-iron-red font-mono text-sm tracking-[0.3em] uppercase mb-4 block">THE FORGE ARCHIVES</span>
            <h2 className="text-7xl md:text-8xl font-black italic uppercase tracking-tighter leading-[0.85] mb-6">
              SOBRE A <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-white via-white/80 to-iron-red">FORGE BRAND</span>
            </h2>
            <p className="text-white/60 text-sm md:text-base leading-relaxed uppercase tracking-wider font-light max-w-xl">
              Mais do que barras e anilhas. A Forge é o santuário onde a ciência da alta performance encontra o calor da forja do caráter humano. Conheça as curiosidades que tornam nosso ecossistema impiedoso.
            </p>
          </div>
          
          <div className="flex flex-col gap-2 p-6 bg-white/[0.02] border border-white/10 rounded-sm max-w-sm">
            <div className="font-mono text-xs text-iron-red tracking-widest uppercase">MANIFESTO ORIGINAL:</div>
            <p className="text-xs font-black italic uppercase text-white/80 leading-relaxed">
              &quot;O FERRO É UM ESPELHO INCRIVELMENTE HONESTO. ELE RESPONDE EXATAMENTE À QUANTIDADE DE ESFORÇO QUE VOCÊ DEPOSITA NELE. NENHUM ATALHO, NENHUMA DESCULPA.&quot;
            </p>
          </div>
        </div>

        {/* Brand Legacy Row with Image and Text */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-center mb-32">
          {/* Legacy Visual Representation */}
          <div className="lg:col-span-5 relative h-[450px] overflow-hidden border border-white/10 rounded-sm group">
            <div className="absolute inset-0 bg-black/40 z-10 transition-colors group-hover:bg-black/20" />
            <img 
              src="https://images.unsplash.com/photo-1518152006812-cdff28b66480?q=80&w=1000" 
              alt="O calor da Forja" 
              className="w-full h-full object-cover grayscale opacity-60 group-hover:opacity-100 group-hover:scale-105 transition-all duration-1000"
              referrerPolicy="no-referrer"
            />
            {/* Corner tag representing the Forge system tag */}
            <div className="absolute top-6 left-6 z-20 bg-iron-red font-black text-[9px] px-3 py-1.5 uppercase italic tracking-widest text-white shadow-xl">
              ORIGIN_EST_2018
            </div>
            
            <div className="absolute bottom-6 left-6 right-6 z-20">
              <span className="text-[10px] text-white/40 font-mono tracking-widest uppercase block mb-1">FOUNDERS LEGACY</span>
              <h3 className="text-xl font-black italic uppercase tracking-tight text-white mb-2">DO CARVÃO AO AÇO INOXIDÁVEL</h3>
              <p className="text-[11px] text-white/60 uppercase leading-relaxed tracking-wide">
                Fundada sob a premissa de que academias tradicionais perderam a alma, a Forge resgatou o treinamento de força cru com o mais alto padrão tecnológico do mundo.
              </p>
            </div>
          </div>

          {/* Legacy Storytelling Text */}
          <div className="lg:col-span-7 space-y-8">
            <span className="text-iron-red font-mono text-xs tracking-[0.25em] uppercase font-bold block">NOSSO DIFERENCIAL SEGREDO</span>
            <h3 className="text-5xl font-black italic uppercase tracking-tighter leading-none">
              A Obsessão pelos <span className="text-iron-red">Mínimos Detalhes</span>
            </h3>
            
            <p className="text-white/70 text-sm leading-relaxed uppercase tracking-wide font-medium">
              Na maioria das grandes redes comerciais de fitness, a prioridade é o volume de alunos por metro quadrado. Na Forge, focamos na qualidade de cada contração da fibra muscular. Nosso espaço é planejado com distâncias físicas biomecanicamente calculadas entre cada estação de carga, isolamento acústico anti-eco e superfícies aderentes de alta tração de nível olímpico para evitar escorregar no leg press.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 pt-6 border-t border-white/10">
              <div>
                <h4 className="text-white font-black italic uppercase text-sm mb-2">Sem Filas nos Halteres</h4>
                <p className="text-[11px] text-white/40 uppercase tracking-tight leading-relaxed">
                  Contamos com grades redundantes de halteres de 1kg a 80kg duplicadas a cada área funcional para evitar gargalos e perdas de tempo sônico de repouso das séries.
                </p>
              </div>
              
              <div>
                <h4 className="text-white font-black italic uppercase text-sm mb-2">Clube Secreto de Performance</h4>
                <p className="text-[11px] text-white/40 uppercase tracking-tight leading-relaxed">
                  Realizamos seminários internos fechados mensais com nutrólogos e cientistas esportivos de elite, abertos de forma gratuita e exclusiva para membros Gigantes.
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Curiosities / Easter Eggs Interactive Section */}
        <div className="space-y-10">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 border-b border-white/10 pb-8">
            <div>
              <span className="text-amber-500 font-mono text-xs tracking-widest uppercase font-bold block mb-1">INTERACTIVE CT ARCHIVES</span>
              <h3 className="text-3xl font-black italic uppercase tracking-tight">CURIOSIDADES & SEGREDOS OCULTOS</h3>
            </div>
            <p className="text-[11px] text-white/40 uppercase font-mono tracking-wider max-w-sm">
              [ CLIQUE EM UM DOS CARDS ABAIXO PARA DETALHAR O SEGREDO DO NOSSO PROTOCOLO DE CONSTRUÇÃO ]
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {curiosities.map((item, idx) => {
              const IconComp = item.icon;
              const isSelected = activeCuriosity === idx;

              return (
                <div 
                  key={item.id}
                  onClick={() => setActiveCuriosity(isSelected ? null : idx)}
                  className={`p-8 border rounded-sm transition-all duration-300 cursor-pointer relative overflow-hidden group select-none ${
                    isSelected 
                      ? "border-iron-red bg-iron-red/5 shadow-[0_4px_30px_rgba(227,30,36,0.1)]" 
                      : "border-white/10 bg-white/[0.01] hover:border-white/30 hover:bg-white/[0.03]"
                  }`}
                >
                  <div className="flex justify-between items-start gap-4 mb-4">
                    <div className="flex items-center gap-4">
                      <div className={`w-12 h-12 flex items-center justify-center rounded-sm transition-colors ${
                        isSelected ? "bg-iron-red text-white animate-pulse" : "bg-white/5 text-white/50 group-hover:text-white"
                      }`}>
                        <IconComp className="w-6 h-6" />
                      </div>
                      <div>
                        <span className="text-[9px] font-mono tracking-widest text-iron-red uppercase block mb-1">
                          {item.tag}
                        </span>
                        <h4 className="text-lg font-black italic uppercase text-white tracking-tight">
                          {item.title}
                        </h4>
                      </div>
                    </div>
                    
                    <span className="font-mono text-[9px] text-white/30 tracking-widest uppercase bg-white/5 px-2 py-1 rounded-sm">
                      SEC_0{item.id}
                    </span>
                  </div>

                  <p className="text-white/60 text-xs uppercase tracking-wide leading-relaxed mb-4">
                    {item.short}
                  </p>

                  {/* Expandable and smooth sliding subsegment using transitions */}
                  <div 
                    className={`transition-all duration-300 ease-in-out overflow-hidden ${
                      isSelected ? "max-h-96 opacity-100 mt-6 pt-6 border-t border-white/10" : "max-h-0 opacity-0 pointer-events-none"
                    }`}
                  >
                    <p className="text-white/80 text-xs uppercase tracking-wide leading-relaxed mb-6">
                      {item.longer}
                    </p>
                    
                    <div className="flex justify-between items-center bg-black/40 p-4 border border-white/5 rounded-sm">
                      <span className="text-[10px] font-mono text-iron-red uppercase tracking-widest font-black">MÉTRICA SISTÊMICA:</span>
                      <span className="text-xs font-black italic text-white uppercase tracking-wider bg-white/5 px-3 py-1.5 rounded-sm">
                        {item.stat}
                      </span>
                    </div>
                  </div>

                  <div className="mt-4 flex justify-between items-center text-[10px] font-bold tracking-widest uppercase">
                    <span className={isSelected ? "text-iron-red font-black" : "text-white/30 group-hover:text-white/60 transition-colors"}>
                      {isSelected ? "[ Ocultar Segredo ]" : "[ Ver Detalhes do Protocolo ]"}
                    </span>
                    <span className="text-white/10 font-mono text-[9px]">SYSTEM_SECURE_LOCK</span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Brand Statistics Banner Mini */}
        <div className="mt-24 p-10 bg-gradient-to-r from-iron-red/10 via-amber-500/10 to-transparent border border-white/10 rounded-sm flex flex-col md:flex-row justify-between items-center gap-8 relative overflow-hidden">
          <div className="absolute top-0 right-0 p-4 font-mono text-[8px] text-white/15 tracking-wider uppercase">AUTHENTICATION_GEN_OK</div>
          <div className="max-w-xl">
            <h4 className="text-white font-black italic uppercase text-lg tracking-tight mb-2">Quer testar essa estrutura lendária de perto?</h4>
            <p className="text-white/50 uppercase text-[10px] tracking-widest leading-loose">
              Damos a você o passe livre de treino experimental de 1 dia inteiramente gratuito com acesso completo a todo o suporte de performance Forge.
            </p>
          </div>
          <button 
            onClick={() => document.getElementById("aula-experimental")?.scrollIntoView({ behavior: "smooth" })}
            className="px-8 py-4 bg-white text-black font-black text-xs uppercase tracking-widest shrink-0 hover:bg-iron-red hover:text-white transition-all italic skew-x-[-12deg]"
          >
            <span className="inline-block skew-x-[12deg]">Agendar Visita Agora</span>
          </button>
        </div>

      </div>
    </section>
  );
};

const NewsAndNotificationsSection = () => {
  const [searchQuery, setSearchQuery] = useState("");
  const [activeTab, setActiveTab] = useState("TODAS");
  const [activeNews, setActiveNews] = useState<any | null>(null);
  const [toastMessage, setToastMessage] = useState<string | null>(null);
  
  // Real-time custom boards state for user posts
  const [userPosts, setUserPosts] = useState([
    { id: 101, sender: "Gigante Arthur", text: "Alguém para treinar perna na CT Florianópolis hoje às 19h? Foco agachamento 160kg.", time: "Há 12 min", tag: "COMUNIDADE" },
    { id: 102, sender: "Coach Valéria", text: "Recorde de carga quebrado hoje no agachamento - 240kg pelo atleta Rodrigo. O Sino de Bronze mereceu tocar!", time: "Há 1 hora", tag: "CONQUISTAS" },
    { id: 103, sender: "Atleta Larissa", text: "Whey Protein de Chocolate Belga reabastecido no lounge de São Caetano! Corre antes que acabe.", time: "Há 3 horas", tag: "AVISOS" }
  ]);
  const [newSender, setNewSender] = useState("");
  const [newMessage, setNewMessage] = useState("");
  const [postTag, setPostTag] = useState("COMUNIDADE");

  // Subscriptions toggles
  const [subs, setSubs] = useState({
    manutencao: true,
    ia: false,
    eventos: true
  });

  const [newsLikes, setNewsLikes] = useState({
    1: 294,
    2: 182,
    3: 405
  });

  const [likedList, setLikedList] = useState<number[]>([]);

  const toggleSub = (key: 'manutencao' | 'ia' | 'eventos', name: string) => {
    const newValue = !subs[key];
    setSubs({ ...subs, [key]: newValue });
    
    // Show toast
    setToastMessage(newValue 
      ? `Notificações de "${name}" ativadas com sucesso!` 
      : `Notificações de "${name}" desativadas.`
    );
    setTimeout(() => {
      setToastMessage(null);
    }, 4000);
  };

  const handleLike = (id: number, e: React.MouseEvent) => {
    e.stopPropagation();
    if (likedList.includes(id)) {
      setNewsLikes({ ...newsLikes, [id]: newsLikes[id as keyof typeof newsLikes] - 1 });
      setLikedList(likedList.filter(item => item !== id));
    } else {
      setNewsLikes({ ...newsLikes, [id]: newsLikes[id as keyof typeof newsLikes] + 1 });
      setLikedList([...likedList, id]);
    }
  };

  const handleCreatePost = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newSender.trim() || !newMessage.trim()) return;

    const newPostObj = {
      id: Date.now(),
      sender: newSender.trim(),
      text: newMessage.trim(),
      time: "Agora mesmo",
      tag: postTag
    };

    setUserPosts([newPostObj, ...userPosts]);
    setNewSender("");
    setNewMessage("");
    
    setToastMessage("Seu recado foi pregado no mural da Forge!");
    setTimeout(() => {
      setToastMessage(null);
    }, 4000);
  };

  const notifications = [
    {
      id: 1,
      tag: "MANUTENÇÃO",
      message: "Manutenção periódica concluída nas polias da Arena B. Roldanas de fricção zero ativas.",
      time: "Há 15 min",
      severity: "success"
    },
    {
      id: 2,
      tag: "SISTEMA",
      message: "Modelo Nutri AI versão 3.5 integrado à rede Forge. Melhoria em sugestões funcionais pré-treino.",
      time: "Há 2 horas",
      severity: "info"
    },
    {
      id: 3,
      tag: "TREINO",
      message: "CT Sede expandiu a área de pesos livres em 200m² para evitar filas nas remadas curvadas.",
      time: "Ontem",
      severity: "warning"
    },
    {
      id: 4,
      tag: "EVENTOS",
      message: "As vagas para o Forge Classic Camp estão 90% preenchidas. Inscrições fecham na sexta.",
      time: "Há 2 dias",
      severity: "danger"
    },
    {
      id: 5,
      tag: "MANUTENÇÃO",
      message: "Higienização completa dos dutos e resfriadores de ozônio ativos agendada para quarta às 03:00.",
      time: "Há 3 dias",
      severity: "info"
    }
  ];

  const newsData = [
    {
      id: 1,
      title: "EXPANSÃO PANATTA ITALY: 15 NOVAS MÁQUINAS CHEGARAM AO CT",
      category: "EQUIPAMENTOS",
      date: "Há 4 horas",
      image: "https://images.unsplash.com/photo-1540206351-d6465b3ac5c1?auto=format&fit=crop&q=80&w=1000",
      brief: "A Forja acaba de descarregar o lote exclusivo direto de Pisa, Itália. Biomecânica de ponta com cargas guiadas convergentes.",
      content: `A busca pela perfeição mecânica nunca termina. A Forge acaba de instalar 15 novas joias da engenharia italiana Panatta Sport em nossas arenas principais.\n\n### O que chegou:\n- **Super Squat Convergente**: Isola totalmente os quadríceps sem sobrecarregar a articulação sacro-lombar.\n- **Belt Squat Pendular**: Ajuste micrométrico de ângulo para amplitude máxima de alongamento e contração.\n- **Pectoral Fly Circular**: Tensão contínua perfeita em todo o arco contrátil do peitoral maior.\n\n### Ajuste Biomecânico Realizado:\nTodo o maquinário de aço estrutural pesado já foi testado, graxado e calibrado pelos nossos técnicos de elite e atletas Pro do CT. Sinta a diferença mecânica de trabalhar o vetor de força exata em seu próximo treino.\n\nVenha treinar com os melhores equipamentos do planeta.`,
      author: "Direção de Performance",
      readTime: "3 min de leitura"
    },
    {
      id: 2,
      title: "FORGE CAMP BODYBUILDING COM ATLETAS PRO",
      category: "EVENTOS",
      date: "Ontem",
      image: "https://images.unsplash.com/photo-1517838277536-f5f99be501cd?auto=format&fit=crop&q=80&w=1000",
      brief: "Vagas abertas para o maior seminário prático de pose, dieta avançada e técnicas de intensidade hardcore do semestre.",
      content: `Um treinamento imersivo de 3 dias que elevará seu físico e sua mente ao estado de excelência que você busca.\n\n### Cronograma de Imersão:\n- **Dia 1 (Sexta-feira)**: Bioquímica nutricional estratégica, gestão hormonal do cortisol e protocolos avançados de hidratação pré-competição.\n- **Dia 2 (Sábado)**: Workshop de intensidade hardcore em biomecânica aplicada. Técnicas de rest-pause, drop sets e execução no limite seguro de falha concêntrica.\n- **Dia 3 (Domingo)**: Técnicas de postulação em palco e rotinas livres com árbitros federados de musculação competitiva.\n\n### Inscrições:\nAs vagas são estritamente limitadas a 40 participantes para assegurar atenção individual direta durante os treinos. Alunos do plano Gigante contam com 50% de cashback e prioridade nas reservas. Inscreva-se via app ou recepção central.`,
      author: "Forge Pro Team",
      readTime: "5 min de leitura"
    },
    {
      id: 3,
      title: "NOITE DOS MONSTROS: ARENA DA MADRUGADA COM DJs",
      category: "TREINO",
      date: "16 de Maio",
      image: "https://images.unsplash.com/photo-1574680096145-d05b474e2155?auto=format&fit=crop&q=80&w=1000",
      brief: "Prepare o pré-treino de alta dosagem. Nos dias 22 e 23 de Maio, o CT funcionará até às 3h da manhã com DJs convidados.",
      content: `O ambiente de treino é o nosso combustível supremo. Para inaugurar a nova iluminação sônica azul e as áreas de lazer, lançamos a primeira edição oficial da Noite dos Monstros na Forja.\n\n### Experiência Exclusiva:\n- **Set List de Ressonância**: DJs de Techno Industrial e Hardstyle agressivo tocando ao vivo em sincronia com os BPMs cardíacos ideais de treino.\n- **Degustação de Shots Nitrogênicos**: Nosso juice bar servirá Shots termogênicos e vasodilatadores de absorção instantânea de forma inteiramente gratuita das 22h às 02h.\n- **Desafios de Carga Extrema**: Competições amistosas de levantamento terra por repetições sob aclamação geral com prêmios de suplementação importada para os maiores pesos levantados.\n\nNão feche os olhos para suas metas. A forja da meia-noite consagra os verdadeiros guardiões do ferro.`,
      author: "Forge Eventos",
      readTime: "4 min de leitura"
    }
  ];

  // Filters logic
  const filteredNotifications = notifications.filter(n => {
    const matchesSearch = n.message.toLowerCase().includes(searchQuery.toLowerCase()) || n.tag.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesTab = activeTab === "TODAS" || n.tag === activeTab;
    return matchesSearch && matchesTab;
  });

  return (
    <section id="noticias" className="scroll-mt-20 py-32 bg-iron-gray border-b border-white/5 relative overflow-hidden text-white">
      {/* Decorative light effects - Dark Blue glow */}
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-iron-red/5 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-blue-500/5 rounded-full blur-[120px] pointer-events-none" />

      {/* Dynamic Slide Toast Alerts */}
      {toastMessage && (
        <motion.div 
          initial={{ opacity: 0, y: 50, x: "-50%" }}
          animate={{ opacity: 1, y: 0, x: "-50%" }}
          exit={{ opacity: 0, y: 30, x: "-50%" }}
          className="fixed bottom-10 left-1/2 -translate-x-1/2 z-50 bg-iron-red border border-white/20 text-white font-bold text-xs uppercase tracking-widest px-8 py-4 rounded-sm shadow-[0_0_30px_rgba(37,99,235,0.4)] flex items-center gap-3"
        >
          <Bell className="w-4 h-4 text-white animate-bounce" />
          <span>{toastMessage}</span>
        </motion.div>
      )}

      <div className="max-w-7xl mx-auto px-10 relative z-10">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-20 gap-8">
          <div>
            <span className="text-iron-red font-mono text-sm tracking-[0.3em] uppercase mb-4 block flex items-center gap-2">
              <span className="w-2 h-2 bg-iron-red rounded-full animate-pulse" /> SINALIZAÇÃO INTERATIVA
            </span>
            <h2 className="text-6xl font-black italic uppercase tracking-tighter leading-[0.85]">
              MURAL &amp; <br /><span className="text-white/20">NOTÍCIAS RECENTES</span>
            </h2>
          </div>
          <p className="max-w-xs text-white/40 uppercase text-[10px] tracking-widest leading-loose">
            O fluxo de informações do ecossistema Forge. Notificações importantes de infraestrutura e crônicas exclusivas de alta performance.
          </p>
        </div>

        {/* Master News Layout Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          
          {/* LEFT COLUMN: LIVE BULLETINS + INTERACTIVE COMPUNNETY WALL (5 Cols) */}
          <div className="lg:col-span-5 space-y-10">
            
            {/* Live Bulletins Console Frame */}
            <div className="bg-iron-black border border-white/10 p-6 rounded-sm relative">
              <div className="absolute top-0 right-0 p-3 bg-white/[0.02] border-l border-b border-white/10 text-[8px] font-mono tracking-widest text-white/30 truncate">
                GATEWAY_FEED_ONLINE
              </div>

              <div className="flex items-center gap-3 mb-6">
                <Bell className="w-5 h-5 text-iron-red animate-pulse" />
                <h3 className="font-black italic uppercase text-lg tracking-wide text-white">Central de Avisos</h3>
              </div>

              {/* Filtering Controls */}
              <div className="space-y-4 mb-6">
                {/* Search Bar */}
                <div className="relative">
                  <Search className="w-4 h-4 text-white/35 absolute left-4 top-1/2 -translate-y-1/2" />
                  <input 
                    type="text" 
                    placeholder="Filtrar avisos ou eventos..." 
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="w-full bg-white/[0.02] border border-white/10 rounded-sm py-3 pl-12 pr-4 text-xs font-bold uppercase tracking-widest placeholder:text-white/20 focus:outline-none focus:border-iron-red transition-all"
                  />
                </div>

                {/* Filter Pills */}
                <div className="flex flex-wrap gap-2">
                  {["TODAS", "MANUTENÇÃO", "SISTEMA", "TREINO", "EVENTOS"].map((pill) => (
                    <button
                      key={pill}
                      onClick={() => setActiveTab(pill)}
                      className={`px-3 py-1.5 rounded-sm text-[9px] font-black uppercase tracking-widest transition-all ${
                        activeTab === pill 
                          ? "bg-iron-red text-white shadow-md" 
                          : "bg-white/[0.02] border border-white/10 text-white/40 hover:text-white hover:bg-white/[0.04]"
                      }`}
                    >
                      {pill}
                    </button>
                  ))}
                </div>
              </div>

              {/* Bulletins Feed Items List */}
              <div className="space-y-4 max-h-[300px] overflow-y-auto pr-2 custom-scrollbar border-b border-white/5 pb-6">
                {filteredNotifications.length > 0 ? (
                  filteredNotifications.map((n) => (
                    <motion.div 
                      key={n.id}
                      initial={{ opacity: 0, x: -10 }}
                      animate={{ opacity: 1, x: 0 }}
                      className="p-4 bg-white/[0.01] border border-white/5 rounded-sm hover:border-white/15 transition-all flex gap-3 items-start group"
                    >
                      <div className="mt-1">
                        <span className={`w-2 h-2 rounded-full block ${
                          n.severity === "success" ? "bg-green-500 animate-pulse" :
                          n.severity === "danger" ? "bg-red-500 animate-pulse" :
                          n.severity === "warning" ? "bg-amber-500 animate-pulse" : "bg-iron-red animate-pulse"
                        }`} />
                      </div>
                      <div className="flex-1">
                        <div className="flex justify-between items-center mb-1">
                          <span className="text-[9px] text-iron-red font-mono tracking-widest font-black uppercase">{n.tag}</span>
                          <span className="text-[8px] text-white/30 font-mono uppercase">{n.time}</span>
                        </div>
                        <p className="text-xs text-white/70 uppercase tracking-wide leading-relaxed font-semibold">
                          {n.message}
                        </p>
                      </div>
                    </motion.div>
                  ))
                ) : (
                  <div className="py-8 text-center text-xs text-white/20 uppercase tracking-widest font-bold italic">
                    Nenhum aviso encontrado para seu filtro.
                  </div>
                )}
              </div>

              {/* Quick Interactive Subscribtion Controls */}
              <div className="pt-6">
                <h4 className="text-[10px] text-white/45 font-mono tracking-widest uppercase font-black mb-4 flex items-center gap-2">
                  <Megaphone className="w-3.5 h-3.5 text-iron-red" /> Configurar Alertas no Celular (SMS/APP)
                </h4>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                  <button 
                    onClick={() => toggleSub("manutencao", "Manutenção")}
                    className={`flex items-center justify-between p-3 rounded-sm border transition-all ${
                      subs.manutencao 
                        ? "border-iron-red bg-iron-red/10 text-white" 
                        : "border-white/10 bg-white/[0.01] text-white/30 hover:border-white/25"
                    }`}
                  >
                    <span className="text-[10px] font-black uppercase tracking-wider">Manutenções</span>
                    {subs.manutencao ? <Check className="w-3.5 h-3.5 text-iron-red" /> : <div className="w-2.5 h-2.5 rounded-full border border-white/20" />}
                  </button>

                  <button 
                    onClick={() => toggleSub("ia", "Nutri IA Updates")}
                    className={`flex items-center justify-between p-3 rounded-sm border transition-all ${
                      subs.ia 
                        ? "border-iron-red bg-iron-red/10 text-white" 
                        : "border-white/10 bg-white/[0.01] text-white/30 hover:border-white/25"
                    }`}
                  >
                    <span className="text-[10px] font-black uppercase tracking-wider">Nutri IA</span>
                    {subs.ia ? <Check className="w-3.5 h-3.5 text-iron-red" /> : <div className="w-2.5 h-2.5 rounded-full border border-white/20" />}
                  </button>

                  <button 
                    onClick={() => toggleSub("eventos", "Treinos & Festas")}
                    className={`flex items-center justify-between p-3 rounded-sm border transition-all ${
                      subs.eventos 
                        ? "border-iron-red bg-iron-red/10 text-white" 
                        : "border-white/10 bg-white/[0.01] text-white/30 hover:border-white/25"
                    }`}
                  >
                    <span className="text-[10px] font-black uppercase tracking-wider">Eventos</span>
                    {subs.eventos ? <Check className="w-3.5 h-3.5 text-iron-red" /> : <div className="w-2.5 h-2.5 rounded-full border border-white/20" />}
                  </button>
                </div>
              </div>

            </div>

            {/* REAL-TIME COMMUNITY DEBATES & CHATTER BOARD */}
            <div className="bg-iron-black border border-white/10 p-6 rounded-sm relative">
              <div className="flex items-center gap-3 mb-6">
                <Users className="w-5 h-5 text-iron-red" />
                <h3 className="font-black italic uppercase text-lg tracking-wide text-white">Mural da Comunidade</h3>
              </div>

              {/* Feed of messages */}
              <div className="space-y-4 max-h-[220px] overflow-y-auto pr-2 mb-6 border-b border-white/5 pb-6">
                {userPosts.map((post) => (
                  <div key={post.id} className="p-3 bg-white/[0.01] border-l-2 border-iron-red/60 rounded-r-sm max-w-full">
                    <div className="flex justify-between items-center mb-1">
                      <span className="text-xs font-black text-white italic">{post.sender}</span>
                      <div className="flex items-center gap-2">
                        <span className="text-[8px] bg-white/5 text-white/40 px-2 rounded-sm font-mono">{post.tag}</span>
                        <span className="text-[8px] text-white/20 font-mono">{post.time}</span>
                      </div>
                    </div>
                    <p className="text-[11px] text-white/70 uppercase tracking-wide leading-relaxed">
                      &quot;{post.text}&quot;
                    </p>
                  </div>
                ))}
              </div>

              {/* Submit a message form */}
              <form 
                onSubmit={(e) => {
                  e.preventDefault();
                  handleCreatePost(e);
                }} 
                className="space-y-4"
              >
                <span className="text-[9px] text-white/44 font-mono tracking-widest uppercase block mb-1">DEIXE SUA SINALIZAÇÃO OU CONVITE DE TREINO</span>
                <div className="grid grid-cols-2 gap-3">
                  <input 
                    type="text" 
                    placeholder="Seu Nome/Tag..." 
                    value={newSender}
                    onChange={(e) => setNewSender(e.target.value)}
                    className="w-full bg-white/[0.02] border border-white/10 rounded-sm py-2.5 px-3 text-xs uppercase font-bold tracking-widest placeholder:text-white/20 focus:outline-none focus:border-iron-red transition-all"
                    required
                  />
                  <select 
                    value={postTag}
                    onChange={(e) => setPostTag(e.target.value)}
                    className="w-full bg-iron-gray border border-white/10 rounded-sm py-2.5 px-3 text-xs uppercase font-bold tracking-widest text-white/80 focus:outline-none focus:border-iron-red transition-all"
                  >
                    <option value="COMUNIDADE">COMUNIDADE</option>
                    <option value="PARCEIRO">PARCEIRO</option>
                    <option value="CONQUISTAS">CONQUISTA</option>
                  </select>
                </div>
                <div className="relative">
                  <input 
                    type="text" 
                    placeholder="Escreva sua mensagem rápida..." 
                    value={newMessage}
                    onChange={(e) => setNewMessage(e.target.value)}
                    className="w-full bg-white/[0.02] border border-white/10 rounded-sm py-3 px-3 text-xs uppercase font-semibold tracking-wide placeholder:text-white/20 focus:outline-none focus:border-iron-red transition-all pr-16"
                    maxLength={130}
                    required
                  />
                  <button 
                    type="submit"
                    className="absolute right-2 top-1/2 -translate-y-1/2 px-3 py-1.5 bg-iron-red text-[10px] font-black uppercase tracking-widest hover:bg-blue-700 transition-colors"
                  >
                    Postar
                  </button>
                </div>
              </form>
            </div>

          </div>

          {/* RIGHT COLUMN: LATEST NEWS CARDS COLS (7 Cols) */}
          <div className="lg:col-span-7 space-y-8">
            <span className="text-iron-red font-mono text-xs tracking-[0.25em] uppercase font-bold block">EDITORIAL NEWSROOM</span>
            <h3 className="text-4xl font-black italic uppercase tracking-tighter leading-none mb-6">
              Crônicas de <span className="text-iron-red">Alta Performance</span>
            </h3>

            {/* List of News Highlights */}
            <div className="space-y-6">
              {newsData.map((news) => {
                const isLiked = likedList.includes(news.id);
                return (
                  <motion.div 
                    key={news.id}
                    onClick={() => setActiveNews(news)}
                    className="bg-white/[0.02] border border-white/10 hover:border-iron-red/50 hover:bg-white/[0.03] transition-all p-6 rounded-sm flex flex-col md:flex-row gap-6 cursor-pointer group relative"
                  >
                    {/* Image thumb */}
                    <div className="w-full md:w-44 h-32 overflow-hidden border border-white/10 rounded-sm shrink-0 relative">
                      <img 
                        src={news.image} 
                        alt={news.title} 
                        className="w-full h-full object-cover grayscale opacity-50 group-hover:grayscale-0 group-hover:scale-105 group-hover:opacity-80 transition-all duration-700" 
                        referrerPolicy="no-referrer"
                      />
                      <div className="absolute top-2 left-2 bg-iron-red text-[8px] font-black px-2 py-1 uppercase tracking-widest italic">{news.category}</div>
                    </div>

                    {/* Meta info & content summary */}
                    <div className="flex-1 flex flex-col justify-between">
                      <div>
                        <div className="flex justify-between items-center mb-2">
                          <span className="text-[10px] font-mono text-white/30 uppercase flex items-center gap-1.5">
                            <Calendar className="w-3 h-3 text-iron-red" /> {news.date}
                          </span>
                          <span className="text-[9px] font-mono text-white/20 tracking-wider bg-white/5 px-2 py-0.5 uppercase">{news.readTime}</span>
                        </div>
                        <h4 className="text-lg font-black italic tracking-tight uppercase text-white leading-tight mb-2 group-hover:text-iron-red transition-colors">
                          {news.title}
                        </h4>
                        <p className="text-xs text-white/50 uppercase leading-relaxed tracking-wider mb-4 line-clamp-2">
                          {news.brief}
                        </p>
                      </div>

                      {/* Card actions line */}
                      <div className="flex justify-between items-center pt-3 border-t border-white/5">
                        <span className="text-[10px] font-black uppercase text-iron-red tracking-widest flex items-center gap-1">
                          Ler Matéria Completa <ChevronRight className="w-3.5 h-3.5 mt-0.5 group-hover:translate-x-1 transition-transform" />
                        </span>

                        {/* Interactive heart button */}
                        <button 
                          onClick={(e) => handleLike(news.id, e)}
                          className={`flex items-center gap-1.5 px-3 py-1.5 bg-white/5 hover:bg-white/10 rounded-sm transition-colors text-xs font-mono select-none ${
                            isLiked ? "text-iron-red bg-iron-red/10 border border-iron-red/35" : "text-white/40"
                          }`}
                        >
                          <Heart className={`w-3.5 h-3.5 ${isLiked ? "fill-iron-red stroke-iron-red" : "group-hover:text-red-500"}`} />
                          <span className="font-bold text-[11px]">{newsLikes[news.id as keyof typeof newsLikes]}</span>
                        </button>
                      </div>
                    </div>

                  </motion.div>
                );
              })}
            </div>

          </div>

        </div>

        {/* IMMERSIVE POPUP DETAIL MODAL OVERLAY */}
        {activeNews && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 backdrop-blur-md bg-black/80">
            <motion.div 
              initial={{ opacity: 0, scale: 0.95, y: 30 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              className="bg-iron-gray border border-white/15 rounded-sm p-8 md:p-12 max-w-3xl w-full max-h-[90vh] overflow-y-auto relative shadow-2xl custom-scrollbar"
            >
              {/* Close button absolute */}
              <button 
                onClick={() => setActiveNews(null)}
                className="absolute top-6 right-6 w-10 h-10 bg-white/5 hover:bg-iron-red hover:text-white transition-colors flex items-center justify-center text-white rounded-sm border border-white/10"
              >
                <X className="w-5 h-5" />
              </button>

              <div className="mb-6">
                <span className="text-[10px] font-mono tracking-widest uppercase font-black px-2.5 py-1 bg-iron-red text-white italic mr-3 rounded-xs">{activeNews.category}</span>
                <span className="text-[11px] text-white/40 uppercase tracking-widest inline-flex items-center gap-1.5">
                  <Calendar className="w-3.5 h-3.5 text-iron-red" /> {activeNews.date}
                </span>
              </div>

              <h3 className="text-3xl md:text-4xl font-black italic uppercase tracking-tighter text-white leading-tight mb-6">
                {activeNews.title}
              </h3>

              {/* News banner image */}
              <div className="w-full h-72 overflow-hidden border border-white/10 rounded-sm mb-6 relative">
                <img 
                  src={activeNews.image} 
                  alt={activeNews.title} 
                  className="w-full h-full object-cover grayscale opacity-70 hover:grayscale-0 transition-all duration-500" 
                  referrerPolicy="no-referrer"
                />
              </div>

              {/* Formatted body text elements */}
              <div className="text-white/80 space-y-4 uppercase tracking-wide text-xs md:text-sm leading-relaxed mb-8 whitespace-pre-line">
                {activeNews.content}
              </div>

              {/* Modal footer credentials row */}
              <div className="pt-6 border-t border-white/10 flex flex-col md:flex-row justify-between items-start md:items-center gap-4 text-xs">
                <div>
                  <span className="text-white/30 uppercase block text-[9px] font-mono tracking-widest">AUTOR DO EDITORIAL:</span>
                  <span className="font-bold text-white uppercase italic">{activeNews.author}</span>
                </div>
                
                <div className="flex gap-4">
                  <button 
                    onClick={() => {
                      navigator.clipboard.writeText(window.location.href);
                      setToastMessage("Link do editorial copiado para a área de transferência!");
                      setTimeout(() => setToastMessage(null), 3500);
                    }}
                    className="px-4 py-2 bg-white/5 border border-white/10 hover:bg-white/10 transition-colors uppercase text-[10px] tracking-widest font-black"
                  >
                    Compartilhar Link
                  </button>
                  <button 
                    onClick={() => setActiveNews(null)}
                    className="px-6 py-2 bg-iron-red text-white hover:bg-red-700 transition-colors uppercase text-[10px] tracking-widest font-black"
                  >
                    Fechar Artigo
                  </button>
                </div>
              </div>

            </motion.div>
          </div>
        )}

      </div>
    </section>
  );
};

const AICoach = () => {
  const [messages, setMessages] = useState<{ role: 'user' | 'assistant', content: string }[]>([
    { role: 'assistant', content: 'FALA GIGANTE! O ambiente transforma. Pronta para elevar seu nível hoje? Me pergunte sobre treinos, dieta ou o mindset Forge.' }
  ]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages]);

  const handleSend = async () => {
    if (!input.trim() || isLoading) return;

    const userMessage = input.trim();
    setInput('');
    setMessages(prev => [...prev, { role: 'user', content: userMessage }]);
    setIsLoading(true);

    try {
      const res = await fetch('/api/coach', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ message: userMessage })
      });
      
      if (!res.ok) throw new Error('API Error');
      
      const data = await res.json();
      setMessages(prev => [...prev, { role: 'assistant', content: data.text }]);
    } catch (err) {
      setMessages(prev => [...prev, { role: 'assistant', content: 'Erro no sistema, tente novamente!' }]);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <section className="py-32 bg-iron-black border-y border-white/10 relative">
      <div className="absolute top-0 right-0 w-full h-full bg-[radial-gradient(circle_at_70%_50%,rgba(227,30,36,0.05),transparent_50%)]" />
      <div className="max-w-7xl mx-auto px-10 grid grid-cols-1 md:grid-cols-12 gap-16 items-center">
        <div className="md:col-span-6">
          <span className="text-iron-red font-mono text-sm tracking-[0.3em] uppercase mb-4 block">Performance Intel</span>
          <h2 className="text-7xl font-black italic uppercase tracking-tighter leading-[0.85] mb-8">Treine com <br /><span className="text-iron-red">Inteligência</span></h2>
          <p className="text-white/60 text-lg mb-12 uppercase tracking-wide font-bold italic text-[14px]">
            Nossa IA foi treinada com o mindset dos maiores atletas e treinadores da Forge. Obtenha respostas imediatas para otimizar seus ganhos.
          </p>
          <div className="grid grid-cols-2 gap-6">
            <div className="p-6 bg-white/[0.02] border-l-4 border-iron-red">
              <Zap className="text-iron-red mb-3 w-5 h-5" />
              <div className="text-white font-black italic uppercase text-lg mb-1">Dicas de Treino</div>
              <div className="text-[10px] text-white/40 uppercase tracking-widest font-bold">Técnicas avançadas</div>
            </div>
            <div className="p-6 bg-white/[0.02] border-l-4 border-iron-red">
              <Activity className="text-iron-red mb-3 w-5 h-5" />
              <div className="text-white font-black italic uppercase text-lg mb-1">Diet AI</div>
              <div className="text-[10px] text-white/40 uppercase tracking-widest font-bold">Macros & Bio-hacking</div>
            </div>
          </div>
        </div>

        <div className="md:col-span-6 w-full max-w-xl">
          <div className="bg-white/5 border border-white/10 rounded-lg overflow-hidden flex flex-col h-[650px] shadow-2xl backdrop-blur-xl">
            <div className="p-8 border-b border-white/10 bg-black/40 flex items-center justify-between">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-iron-red rounded-sm flex items-center justify-center font-black italic text-xl">FG</div>
                <div>
                  <div className="font-black italic uppercase tracking-widest">Forge System v3.0</div>
                  <div className="flex items-center gap-2 text-[9px] text-green-500 font-bold tracking-widest uppercase">
                    <div className="w-1.5 h-1.5 bg-green-500 rounded-full animate-pulse" /> Encrypted Link Active
                  </div>
                </div>
              </div>
              <div className="text-[9px] font-mono text-white/20">CORE_SYNC_99%</div>
            </div>

            <div ref={scrollRef} className="flex-1 overflow-y-auto p-8 space-y-8 scrollbar-hide">
              {messages.map((m, i) => (
                <div key={i} className={`flex ${m.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                  <div className={`max-w-[85%] px-6 py-4 border-l-2 ${m.role === 'user' ? 'bg-iron-red/10 border-iron-red text-white' : 'bg-white/[0.02] border-white/20 text-white/80'}`}>
                    <p className="text-sm leading-relaxed uppercase tracking-wide font-medium italic">{m.content}</p>
                  </div>
                </div>
              ))}
              {isLoading && (
                <div className="flex justify-start">
                  <div className="bg-white/[0.02] border-l-2 border-white/20 px-6 py-4 animate-pulse">
                    <div className="flex gap-2">
                       {[0,1,2].map(x => <div key={x} className="w-1 h-1 bg-white/40 rounded-full" />)}
                    </div>
                  </div>
                </div>
              )}
            </div>

            <div className="p-8 border-t border-white/10 bg-black/40 flex gap-4">
              <input 
                type="text" 
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && handleSend()}
                placeholder="PROMPT SYSTEM QUERY..."
                className="flex-1 bg-white/5 border border-white/20 rounded-sm px-6 py-4 text-xs font-bold uppercase tracking-widest placeholder:text-white/20 focus:outline-none focus:border-iron-red transition-all"
              />
              <button 
                onClick={handleSend}
                disabled={isLoading}
                className="w-14 h-14 bg-iron-red flex items-center justify-center hover:bg-red-700 transition-colors disabled:opacity-50"
              >
                <ArrowRight className="w-6 h-6 text-white" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

const NutritionPreviewSection = () => {
  const [goal, setGoal] = useState("Hipertrofia Insana");
  const [weight, setWeight] = useState("");
  const [height, setHeight] = useState("");
  const [age, setAge] = useState("");
  const [trainingTime, setTrainingTime] = useState("Avançado Hardcore");
  const [response, setResponse] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [loadingText, setLoadingText] = useState("");
  const [previewsLeft, setPreviewsLeft] = useState(3);

  const loadingPhrases = [
    "ACESSANDO BANCO DE MEAL PLANS DO CT...",
    "CONECTANDO COM O MOTOR PRO-SYSTEM NUTRITION...",
    "SINCRONIZANDO DIRETRIZES DE BIO-STACKING...",
    "PROCESSANDO MACRONUTRIENTES PARA SEU PESO...",
    "SIMULANDO CRESCIMENTO MIOCELULAR...",
    "COMPILANDO PRESCRIÇÃO PREMIUM DE ATLETAS..."
  ];

  useEffect(() => {
    let interval: any;
    if (isLoading) {
      let index = 0;
      setLoadingText(loadingPhrases[0]);
      interval = setInterval(() => {
        index = (index + 1) % loadingPhrases.length;
        setLoadingText(loadingPhrases[index]);
      }, 1200);
    }
    return () => clearInterval(interval);
  }, [isLoading]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!weight || !height || isLoading) return;
    
    setIsLoading(true);
    setResponse(null);

    try {
      const res = await fetch("/api/nutrition", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ goal, weight, height, age, trainingTime })
      });

      if (!res.ok) throw new Error("API Error");

      const data = await res.json();
      setResponse(data.text);
      setPreviewsLeft(prev => Math.max(0, prev - 1));
    } catch (err) {
      setResponse("ERRO CRÍTICO NO BANCO DE DADOS NUTRI_AI. Servidor sobrecarregado. Tente novamente.");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <section id="nutri-ai" className="scroll-mt-20 py-32 bg-iron-black border-y border-white/10 relative overflow-hidden">
      {/* Background decoration with warm amber/gold glows representing premium tier */}
      <div className="absolute top-0 right-0 w-full h-full bg-[radial-gradient(circle_at_80%_30%,rgba(245,158,11,0.03),transparent_50%)]" />
      <div className="absolute bottom-0 left-0 w-full h-full bg-[radial-gradient(circle_at_20%_80%,rgba(227,30,36,0.03),transparent_50%)]" />

      <div className="max-w-7xl mx-auto px-10 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-center">
          
          {/* Left Column - Information about Gigante Nutrition AI */}
          <motion.div 
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-5 space-y-8"
          >
            <div className="inline-flex items-center gap-3 bg-amber-500/10 border border-amber-500/20 px-4 py-2 rounded-sm text-amber-500 text-[10px] font-black uppercase tracking-[0.25em] italic">
              <span className="w-1.5 h-1.5 bg-amber-500 rounded-full animate-ping" />
              Recurso Exclusivo Plano Gigante
            </div>
            
            <h2 className="text-6xl md:text-7xl font-black italic uppercase tracking-tighter leading-[0.85] text-white">
              ASSISTENTE <br />
              <span className="text-amber-500">NUTRICIONAL AI</span>
            </h2>
            
            <p className="text-white/60 text-sm leading-relaxed uppercase tracking-wide font-medium">
              Obtenha um plano de macros milimétrico e orientações de suplementação sob demanda baseados no protocolo dos atletas mais imponentes do Brasil. 
            </p>

            <div className="space-y-4">
              <div className="flex gap-4 items-start">
                <div className="w-8 h-8 rounded-sm bg-amber-500/10 border border-amber-500/20 flex items-center justify-center shrink-0 text-amber-500 font-bold text-xs italic">
                  01
                </div>
                <div>
                  <h4 className="text-white text-xs font-black uppercase italic tracking-wider">Macros Calibrados em Segundos</h4>
                  <p className="text-[10px] text-white/40 uppercase tracking-wide">Fórmula customizada para ganho seco ou perda extrema.</p>
                </div>
              </div>
              
              <div className="flex gap-4 items-start">
                <div className="w-8 h-8 rounded-sm bg-amber-500/10 border border-amber-500/20 flex items-center justify-center shrink-0 text-amber-500 font-bold text-xs italic">
                  02
                </div>
                <div>
                  <h4 className="text-white text-xs font-black uppercase italic tracking-wider">Protocolo PRO de Suplementação</h4>
                  <p className="text-[10px] text-white/40 uppercase tracking-wide">Como e quando tomar creatina, beta-alanina, wheys e EAAs.</p>
                </div>
              </div>

              <div className="flex gap-4 items-start">
                <div className="w-8 h-8 rounded-sm bg-amber-500/10 border border-amber-500/20 flex items-center justify-center shrink-0 text-amber-500 font-bold text-xs italic">
                  03
                </div>
                <div>
                  <h4 className="text-white text-xs font-black uppercase italic tracking-wider">Acompanhamento via WhatsApp</h4>
                  <p className="text-[10px] text-amber-500/80 font-bold uppercase tracking-wide">💡 Apenas assinantes ativos recebem ajustes e lembretes diários!</p>
                </div>
              </div>
            </div>

            <div className="bg-white/[0.02] border border-white/5 p-6 rounded-sm">
              <div className="flex justify-between items-center text-xs font-bold uppercase tracking-widest mb-2 text-white/60">
                <span>Prévias de Teste Disponíveis:</span>
                <span className="text-amber-500">{previewsLeft} de 3 restantes</span>
              </div>
              <div className="w-full bg-white/10 h-1.5 rounded-full overflow-hidden">
                <div 
                  className="bg-amber-500 h-full transition-all duration-500"
                  style={{ width: `${(previewsLeft / 3) * 100}%` }}
                />
              </div>
            </div>
          </motion.div>

          {/* Right Column - Interactive Form and Dynamic Preview */}
          <motion.div 
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-7 w-full"
          >
            <div className="bg-gradient-to-b from-amber-500/5 to-transparent border border-amber-500/25 p-8 md:p-12 relative overflow-hidden rounded-sm backdrop-blur-xl shadow-2xl">
              
              {/* Scanline premium lines */}
              <div className="absolute top-0 right-0 p-4 font-mono text-[9px] text-amber-500/40 tracking-widest">NUTRITION_LINK_v3.29</div>

              {!response && !isLoading ? (
                /* Form State */
                <form onSubmit={handleSubmit} className="space-y-8">
                  <div className="flex items-center gap-3 border-b border-amber-500/20 pb-4 mb-4">
                    <Sparkles className="text-amber-500 w-5 h-5 animate-pulse" />
                    <span className="text-white font-black italic uppercase text-lg tracking-tight">Configure Seu Perfil de Atleta</span>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <label className="text-[10px] font-black uppercase tracking-[0.2em] text-white/50">Seu Foco Principal</label>
                      <select 
                        value={goal}
                        onChange={(e) => setGoal(e.target.value)}
                        className="w-full bg-white/5 border border-white/10 p-4 text-xs font-bold uppercase tracking-widest text-white focus:border-amber-500 outline-none transition-all appearance-none cursor-pointer"
                      >
                        <option className="bg-iron-black text-white">Hipertrofia Insana</option>
                        <option className="bg-iron-black text-white">Definição Seca Máxima</option>
                        <option className="bg-iron-black text-white">Recomposição Corporal</option>
                        <option className="bg-iron-black text-white">Aumento Absoluto de Força</option>
                      </select>
                    </div>

                    <div className="space-y-2">
                      <label className="text-[10px] font-black uppercase tracking-[0.2em] text-white/50">Tempo de Treino Atual</label>
                      <select 
                        value={trainingTime}
                        onChange={(e) => setTrainingTime(e.target.value)}
                        className="w-full bg-white/5 border border-white/10 p-4 text-xs font-bold uppercase tracking-widest text-white focus:border-amber-500 outline-none transition-all appearance-none cursor-pointer"
                      >
                        <option className="bg-iron-black text-white">Iniciante / Iniciando agora</option>
                        <option className="bg-iron-black text-white">Intermediário Estagnado</option>
                        <option className="bg-iron-black text-white">Avançado Hardcore</option>
                        <option className="bg-iron-black text-white">Atleta Competidor</option>
                      </select>
                    </div>

                    <div className="space-y-2">
                      <label className="text-[10px] font-black uppercase tracking-[0.2em] text-white/50">Peso Atual (kg)</label>
                      <input 
                        required 
                        type="number" 
                        value={weight}
                        onChange={(e) => setWeight(e.target.value)}
                        placeholder="Ex: 82" 
                        className="w-full bg-white/5 border border-white/10 p-4 text-xs font-bold uppercase tracking-widest text-white focus:border-amber-500 outline-none transition-all"
                      />
                    </div>

                    <div className="space-y-2">
                      <label className="text-[10px] font-black uppercase tracking-[0.2em] text-white/50">Altura (cm)</label>
                      <input 
                        required 
                        type="number" 
                        value={height}
                        onChange={(e) => setHeight(e.target.value)}
                        placeholder="Ex: 178" 
                        className="w-full bg-white/5 border border-white/10 p-4 text-xs font-bold uppercase tracking-widest text-white focus:border-amber-500 outline-none transition-all"
                      />
                    </div>

                    <div className="space-y-2 md:col-span-2">
                      <label className="text-[10px] font-black uppercase tracking-[0.2em] text-white/50">Idade (Anos)</label>
                      <input 
                        required
                        type="number"
                        value={age}
                        onChange={(e) => setAge(e.target.value)}
                        placeholder="Ex: 26" 
                        className="w-full bg-white/5 border border-white/10 p-4 text-xs font-bold uppercase tracking-widest text-white focus:border-amber-500 outline-none transition-all"
                      />
                    </div>
                  </div>

                  <button 
                    type="submit" 
                    className="w-full py-5 bg-amber-500 text-black text-[12px] font-black uppercase tracking-[0.3em] hover:bg-white hover:text-black transition-all shadow-[0_10px_30px_rgba(245,158,11,0.15)] italic select-none cursor-pointer"
                  >
                    Gerar Prévia de Protocolo Nutricional
                  </button>
                </form>
              ) : isLoading ? (
                /* High-tech Loading State */
                <div className="flex flex-col items-center justify-center py-20 text-center space-y-8">
                  <div className="relative">
                    <div className="w-20 h-20 border-4 border-amber-500/20 border-t-amber-500 rounded-full animate-spin" />
                    <Sparkles className="absolute inset-0 m-auto w-6 h-6 text-amber-500 animate-pulse" />
                  </div>
                  <div>
                    <h4 className="text-amber-500 font-black italic uppercase text-lg tracking-widest font-mono animate-pulse">
                      METABOLIC ENGINE STARTING
                    </h4>
                    <p className="text-[10px] text-white/40 uppercase tracking-[0.2em] mt-2 font-bold font-mono">
                      {loadingText}
                    </p>
                  </div>
                </div>
              ) : (
                /* VIP AI Output Preview */
                <motion.div 
                  initial={{ opacity: 0 }} 
                  animate={{ opacity: 1 }} 
                  className="space-y-8 animate-fade-in"
                >
                  <div className="flex flex-wrap items-center justify-between gap-4 border-b border-amber-500/20 pb-6">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 bg-amber-500 rounded-sm flex items-center justify-center font-black text-black text-lg skew-x-[-12deg]">N</div>
                      <div>
                        <div className="text-white font-black italic uppercase tracking-wider text-sm">PLANILHA NUTRI GIGANTE (PRO)</div>
                        <div className="text-[9px] text-amber-500 font-bold tracking-widest uppercase flex items-center gap-1.5">
                          <span className="w-1.5 h-1.5 bg-amber-500 rounded-full animate-ping" />
                          Prontuário Gerado com Sucesso
                        </div>
                      </div>
                    </div>
                    <span className="bg-amber-500/10 border border-amber-500/20 text-amber-500 text-[8px] font-black px-3 py-1.5 uppercase tracking-widest italic rounded-sm">
                      CONTA PREVIEW TR-87
                    </span>
                  </div>

                  {/* AI Generated Content Container */}
                  <div className="text-white/90 text-xs md:text-sm tracking-wide leading-relaxed uppercase overflow-y-auto max-h-[350px] space-y-4 pr-2 select-text font-medium text-left">
                    {response?.split("\n").map((line, lIdx) => {
                      if (line.startsWith("1.") || line.startsWith("2.") || line.startsWith("3.") || line.startsWith("4.")) {
                        return (
                          <div key={lIdx} className="text-amber-500 font-black italic text-lg tracking-tight mt-6 border-b border-amber-500/10 pb-2 mb-2">
                            {line}
                          </div>
                        );
                      }
                      if (line.trim().startsWith("-") || line.trim().startsWith("*")) {
                        return (
                          <div key={lIdx} className="pl-4 flex items-start gap-2 text-white/80 py-1 border-l-2 border-amber-500/20 ml-2">
                            <span className="text-amber-500 font-bold">•</span>
                            <span>{line.replace(/^[-*]\s*/, "")}</span>
                          </div>
                        );
                      }
                      return <p key={lIdx} className="mb-2 text-white/70">{line}</p>;
                    })}
                  </div>

                  {/* Gigante Premium Lock Overlay Indicator */}
                  <div className="p-6 bg-white/[0.02] border border-amber-500/20 rounded-sm relative overflow-hidden flex flex-col items-center text-center space-y-4">
                    <div className="absolute inset-0 bg-gradient-to-tr from-amber-500/5 to-transparent pointer-events-none" />
                    <Trophy className="w-8 h-8 text-amber-500" />
                    <div>
                      <h4 className="text-amber-500 font-black italic uppercase text-sm tracking-wider">GARANTA SINTONIA COMPLETA & WHATSAPP DIRECT</h4>
                      <p className="text-[10px] text-white/40 uppercase tracking-widest leading-loose mt-1">
                        Apenas assinantes <strong className="text-white">GIGANTE</strong> recebem ajustes semanais com o Nutricionista, cálculo de ingestão hídrica em tempo real, monitoramento hormonal e lembrete diário de refeições via WhatsApp oficial.
                      </p>
                    </div>

                    <div className="flex flex-col sm:flex-row gap-4 w-full pt-2">
                      <button 
                        onClick={() => {
                          setResponse(null);
                        }}
                        className="flex-1 py-3 text-white/50 border border-white/10 hover:border-white/30 hover:text-white transition-colors text-[10px] font-black uppercase tracking-widest italic skew-x-[-12deg]"
                      >
                        <span className="inline-block skew-x-[12deg]">Nova Simulação</span>
                      </button>
                      <button 
                        onClick={() => document.getElementById("planos")?.scrollIntoView({ behavior: "smooth" })}
                        className="flex-1 py-3 bg-amber-500 text-black text-[10px] font-black uppercase tracking-widest hover:bg-white transition-all italic skew-x-[-12deg]"
                      >
                        <span className="inline-block skew-x-[12deg]">MUDAR PARA O PLANO GIGANTE</span>
                      </button>
                    </div>
                  </div>
                </motion.div>
              )}

            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
};

const PricingSection = () => {
  const [isAnnual, setIsAnnual] = useState(true);

  const plans = [
    {
      name: "Silver",
      monthly: "189",
      annual: "159",
      description: "Entrada básica. Foco em horários alternativos.",
      highlight: false
    },
    {
      name: "Gold",
      monthly: "349",
      annual: "289",
      description: "Experiência completa Forge em qualquer CT.",
      highlight: true
    },
    {
      name: "Gigante",
      monthly: "499",
      annual: "389",
      description: "O auge. Protocolos PRO e mordomia absoluta.",
      highlight: false
    }
  ];

  const features = [
    { name: "Acesso Unidade Sede", silver: true, gold: true, gigante: true },
    { name: "Livre Acesso Redes Forge", silver: false, gold: true, gigante: true },
    { name: "Acesso 24h (Full Access)", silver: "Limitado", gold: true, gigante: true },
    { name: "Bioimpedância Digital", silver: "R$ 50/un", gold: "1/mês", gigante: "Ilimitado" },
    { name: "Recovery & Sauna", silver: false, gold: "1x/mês", gigante: "Ilimitado" },
    { name: "Dose Proteica Pós-Treino", silver: false, gold: false, gigante: "Livre" },
    { name: "Consultoria Atleta PRO", silver: false, gold: false, gigante: "Mensal" },
    { name: "Iron Lounge (VIP Area)", silver: false, gold: false, gigante: true },
    { name: "Acesso App Forge PRO", silver: true, gold: true, gigante: true },
    { name: "Convidados Por Visita", silver: 0, gold: 1, gigante: "Ilimitado" },
  ];

  return (
    <section id="planos" className="scroll-mt-20 py-32 bg-iron-black px-10 relative overflow-hidden">
      <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(circle_at_20%_20%,rgba(227,30,36,0.03),transparent_40%)]" />
      
      <div className="max-w-7xl mx-auto relative z-10">
        <div className="flex flex-col items-center text-center mb-20">
          <span className="text-iron-red font-mono text-sm tracking-[0.3em] uppercase mb-4 block">Membership Tiers</span>
          <h2 className="text-7xl md:text-8xl font-black italic uppercase tracking-tighter leading-[0.85] mb-12">Escolha seu <br /><span className="text-white">Destino</span></h2>
          
          <div className="flex items-center gap-4 bg-white/5 p-1 border border-white/10 rounded-sm skew-x-[-12deg]">
            <button 
              onClick={() => setIsAnnual(false)}
              className={`px-8 py-3 text-[10px] font-black uppercase tracking-widest transition-all ${!isAnnual ? 'bg-iron-red text-white' : 'text-white/40 hover:text-white'}`}
            >
              <span className="inline-block skew-x-[12deg]">Mensal</span>
            </button>
            <button 
              onClick={() => setIsAnnual(true)}
              className={`px-8 py-3 text-[10px] font-black uppercase tracking-widest transition-all ${isAnnual ? 'bg-iron-red text-white' : 'text-white/40 hover:text-white'}`}
            >
              <span className="inline-block skew-x-[12deg]">Anual (-15%)</span>
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-24">
          {plans.map((plan, i) => (
            <motion.div 
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
              viewport={{ once: true }}
              className={`relative p-10 border ${plan.highlight ? 'border-iron-red bg-iron-red/5' : 'border-white/10 bg-white/[0.02]'} flex flex-col`}
            >
              {plan.highlight && (
                <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-iron-red text-white px-4 py-1 font-black italic uppercase text-[10px] tracking-widest">
                  Mais Popular
                </div>
              )}
              <h3 className="text-4xl font-black italic uppercase text-white mb-2">{plan.name}</h3>
              <p className="text-[11px] text-white/40 uppercase tracking-widest font-bold mb-8">{plan.description}</p>
              
              <div className="flex items-baseline gap-2 mb-10">
                <span className="text-5xl font-black italic text-white">R$ {isAnnual ? plan.annual : plan.monthly}</span>
                <span className="text-white/40 font-bold uppercase text-[10px]">/ mês</span>
              </div>

              <button 
                onClick={() => document.getElementById('matricula')?.scrollIntoView({ behavior: 'smooth' })}
                className={`w-full py-5 font-black uppercase tracking-[0.3em] text-[11px] italic transition-all ${plan.highlight ? 'bg-iron-red text-white hover:bg-white hover:text-black' : 'border border-white/20 text-white hover:bg-white hover:text-black'}`}
              >
                Selecionar Plano
              </button>
            </motion.div>
          ))}
        </div>

        <div className="overflow-x-auto">
          <div className="min-w-[800px]">
            <div className="grid grid-cols-5 border-b border-white/20 pb-8 px-6 text-[10px] font-black uppercase tracking-[0.4em] text-white/40 italic">
              <div className="col-span-2">Benefícios & Recursos</div>
              <div className="text-center">Silver</div>
              <div className="text-center">Gold</div>
              <div className="text-center">Gigante</div>
            </div>
            {features.map((feature, i) => (
              <div key={i} className="grid grid-cols-5 border-b border-white/5 py-6 px-6 group hover:bg-white/[0.02] transition-colors items-center">
                <div className="col-span-2 text-sm font-bold uppercase tracking-widest text-white/60 group-hover:text-white transition-colors italic">{feature.name}</div>
                {[feature.silver, feature.gold, feature.gigante].map((val, idx) => (
                  <div key={idx} className="flex justify-center italic text-xs font-black uppercase tracking-widest">
                    {typeof val === 'boolean' ? (
                      val ? <div className="w-5 h-5 bg-iron-red flex items-center justify-center rounded-sm"><ArrowRight size={14} className="text-white" /></div> : <div className="w-5 h-5 bg-white/5 flex items-center justify-center rounded-sm"><span className="text-white/20">/</span></div>
                    ) : (
                      <span className={val !== '0' ? 'text-iron-red' : 'text-white/20'}>{val}</span>
                    )}
                  </div>
                ))}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

const TrialSection = () => {
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <section id="aula-experimental" className="scroll-mt-20 py-32 bg-iron-gray px-10 relative overflow-hidden">
      <div className="absolute top-0 left-0 w-full h-full opacity-5 pointer-events-none">
        <div className="absolute inset-0 border-[40px] border-white skew-x-[-12deg] translate-x-1/2" />
      </div>
      
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-12 gap-16 items-center relative z-10">
        <div className="md:col-span-5">
          <span className="text-iron-red font-mono text-sm tracking-[0.3em] uppercase mb-4 block">First Step to Greatness</span>
          <h2 className="text-7xl font-black italic uppercase tracking-tighter leading-[0.85] mb-8">Aula <br /><span className="text-white">Experimental</span></h2>
          <p className="text-white/60 text-lg mb-8 uppercase tracking-wide font-bold italic text-[14px] leading-relaxed">
            Sinta o ambiente que transforma atletas em lendas. Sua primeira jornada na Forge começa aqui.
          </p>
          <ul className="space-y-4 mb-12">
            {[
              "Acesso total aos equipamentos Panatta",
              "Tour guiado pelo centro de treinamento",
              "Diagnóstico básico de performance",
              "Mindset Forge experience"
            ].map((item, i) => (
              <li key={i} className="flex items-center gap-3 text-[11px] font-bold uppercase tracking-widest text-white/80">
                <div className="w-2 h-2 bg-iron-red skew-x-[-12deg]" />
                {item}
              </li>
            ))}
          </ul>
        </div>

        <div className="md:col-span-7">
          {submitted ? (
            <motion.div 
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              className="bg-iron-black p-20 border border-iron-red text-center"
            >
              <div className="w-20 h-20 bg-iron-red rounded-full flex items-center justify-center mx-auto mb-8">
                <ArrowRight className="w-10 h-10 text-white" />
              </div>
              <h3 className="text-4xl font-black italic uppercase mb-4 text-white">REQUISIÇÃO RECEBIDA</h3>
              <p className="text-white/60 uppercase tracking-widest text-xs font-bold">Prepare seu mindset. Entraremos em contato via WhatsApp em breve.</p>
            </motion.div>
          ) : (
            <form onSubmit={handleSubmit} className="bg-iron-black p-10 border border-white/10 shadow-2xl relative">
              <div className="absolute top-0 right-0 p-4 font-mono text-[9px] text-white/20">SYSTEM_AUTH_REQUIRED</div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
                <div className="space-y-2">
                  <label className="text-[10px] font-black uppercase tracking-[0.2em] text-white/40">Nome Completo</label>
                  <input required type="text" className="w-full bg-white/5 border border-white/10 p-4 text-xs font-bold uppercase tracking-widest focus:border-iron-red outline-none transition-all" placeholder="GIGANTE" />
                </div>
                <div className="space-y-2">
                  <label className="text-[10px] font-black uppercase tracking-[0.2em] text-white/40">WhatsApp</label>
                  <input required type="tel" className="w-full bg-white/5 border border-white/10 p-4 text-xs font-bold uppercase tracking-widest focus:border-iron-red outline-none transition-all" placeholder="(11) 99999-9999" />
                </div>
                <div className="space-y-2">
                  <label className="text-[10px] font-black uppercase tracking-[0.2em] text-white/40">Unidade de Interesse</label>
                  <select className="w-full bg-white/5 border border-white/10 p-4 text-xs font-bold uppercase tracking-widest focus:border-iron-red outline-none transition-all appearance-none cursor-pointer">
                    <option className="bg-iron-black">São Caetano do Sul</option>
                    <option className="bg-iron-black">São José dos Campos</option>
                    <option className="bg-iron-black">Curitiba</option>
                    <option className="bg-iron-black">Campinas</option>
                    <option className="bg-iron-black">Belo Horizonte</option>
                    <option className="bg-iron-black">Florianópolis</option>
                    <option className="bg-iron-black">Goiânia</option>
                  </select>
                </div>
                <div className="space-y-2">
                  <label className="text-[10px] font-black uppercase tracking-[0.2em] text-white/40">Horário Preferencial</label>
                  <select className="w-full bg-white/5 border border-white/10 p-4 text-xs font-bold uppercase tracking-widest focus:border-iron-red outline-none transition-all appearance-none cursor-pointer">
                    <option className="bg-iron-black">Manhã (06h - 12h)</option>
                    <option className="bg-iron-black">Tarde (12h - 18h)</option>
                    <option className="bg-iron-black">Noite (18h - 00h)</option>
                    <option className="bg-iron-black">Madrugada (Iron 24h)</option>
                  </select>
                </div>
              </div>
              <button type="submit" className="w-full py-5 bg-iron-red text-[12px] font-black uppercase tracking-[0.4em] italic hover:bg-white hover:text-black transition-all shadow-[0_10px_30px_rgba(227,30,36,0.2)]">
                SOLICITAR ACESSO
              </button>
              <p className="mt-6 text-[9px] text-center text-white/20 uppercase tracking-widest">Sujeito a disponibilidade de agenda por unidade.</p>
            </form>
          )}
        </div>
      </div>
    </section>
  );
};

const EnrollmentSection = () => {
  const [step, setStep] = useState(1);
  const [selectedPlan, setSelectedPlan] = useState("Gold");
  const [billingCycle, setBillingCycle] = useState("annual");
  const [formData, setFormData] = useState({
    nome: "",
    email: "",
    cpf: "",
    unidade: "São Caetano do Sul",
    nascimento: "",
    whatsapp: "",
    senha: "",
    cardName: "",
    cardNumber: "",
    cardExpiry: "",
    cardCvv: ""
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [completed, setCompleted] = useState(false);
  const [activationCode, setActivationCode] = useState("");
  const [enrollmentError, setEnrollmentError] = useState<string | null>(null);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleNextStep = (e: React.FormEvent) => {
    e.preventDefault();
    if (step < 3) {
      setStep(prev => prev + 1);
    }
  };

  const planPrices = {
    Silver: { monthly: 189, annual: 159 },
    Gold: { monthly: 349, annual: 289 },
    Gigante: { monthly: 499, annual: 389 }
  };

  const currentPrice = planPrices[selectedPlan as keyof typeof planPrices][billingCycle as 'monthly' | 'annual'];

  const handleSubmitEnrollment = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setEnrollmentError(null);
    
    try {
      // 1. Authenticate and register user in Firebase Authentication
      const userCredential = await createUserWithEmailAndPassword(auth, formData.email, formData.senha);
      const user = userCredential.user;

      // 2. Safely persist registration metadata directly to users/ doc in Firestore
      const docPath = `users/${user.uid}`;
      try {
        await setDoc(doc(db, "users", user.uid), {
          uid: user.uid,
          nome: formData.nome,
          email: formData.email,
          unidade: formData.unidade,
          createdAt: serverTimestamp(),
          updatedAt: serverTimestamp()
        });
      } catch (firestoreErr) {
        handleFirestoreError(firestoreErr, OperationType.CREATE, docPath);
      }

      setIsSubmitting(false);
      setCompleted(true);
      const randomCode = "FRG-" + Math.floor(100000 + Math.random() * 900000);
      setActivationCode(randomCode);
    } catch (err: any) {
      setIsSubmitting(false);
      console.error("Cadastro erro:", err);
      if (err.code === "auth/email-already-in-use") {
        setEnrollmentError("ESTE E-MAIL JÁ ESTÁ SENDO USADO POR OUTRO ATLETA.");
      } else if (err.code === "auth/weak-password") {
        setEnrollmentError("A SENHA DEVE TER NO MÍNIMO 6 CARACTERES.");
      } else {
        setEnrollmentError(err.message || "FALHA NO CRIPTOGRAFADOR DE MATRÍCULA.");
      }
    }
  };

  return (
    <section id="matricula" className="scroll-mt-20 py-32 bg-iron-black relative overflow-hidden text-white border-t border-white/5">
      {/* Visual steel grid overlay */}
      <div className="absolute inset-0 bg-[linear-gradient(rgba(37,99,235,0.01)_1px,transparent_1px),linear-gradient(90deg,rgba(37,99,235,0.01)_1px,transparent_1px)] bg-[size:40px_40px] pointer-events-none" />
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[700px] h-[300px] bg-iron-red/5 rounded-full blur-[120px] pointer-events-none" />

      <div className="max-w-4xl mx-auto px-10 relative z-10">
        
        {/* Header Header */}
        <div className="text-center mb-16">
          <span className="text-iron-red font-mono text-xs tracking-[0.3em] uppercase mb-4 block flex items-center justify-center gap-2">
            <span className="w-2 h-2 bg-iron-red rounded-full animate-pulse" /> MATRÍCULA INSTANTÂNEA SECURA
          </span>
          <h2 className="text-5xl md:text-6xl font-black italic uppercase tracking-tighter leading-none mb-4">
            FAÇA SUA <span className="text-transparent bg-clip-text bg-gradient-to-r from-white to-iron-red">MATRÍCULA</span>
          </h2>
          <p className="text-white/40 uppercase text-[10px] tracking-widest max-w-md mx-auto leading-relaxed">
            Área integrada criptografada. Preencha seus dados abaixo e configure seu acesso definitivo ao CT em menos de 3 minutos.
          </p>
        </div>

        {/* Multi-step progress bar */}
        {!completed && (
          <div className="flex items-center justify-between mb-16 max-w-md mx-auto relative px-6">
            <div className="absolute left-6 right-6 top-1/2 -translate-y-1/2 h-[1px] bg-white/10 z-0" />
            <div className="absolute left-6 right-6 top-1/2 -translate-y-1/2 h-[1px] bg-iron-red z-0 transition-all duration-500" style={{ width: `${(step - 1) * 50}%` }} />
            
            {[1, 2, 3].map((s) => (
              <div key={s} className="relative z-10 flex flex-col items-center">
                <div className={`w-10 h-10 rounded-sm flex items-center justify-center font-black text-xs transition-all duration-300 ${
                  step >= s 
                    ? "bg-iron-red text-white shadow-[0_0_15px_rgba(37,99,235,0.4)]" 
                    : "bg-iron-gray text-white/40 border border-white/10"
                }`}>
                  {s}
                </div>
                <span className={`text-[8px] font-black uppercase tracking-widest mt-2 transition-colors duration-300 ${
                  step === s ? "text-iron-red" : "text-white/30"
                }`}>
                  {s === 1 ? "Plano" : s === 2 ? "Cadastro" : "Pagamento"}
                </span>
              </div>
            ))}
          </div>
        )}

        {/* Main interactive form card frame */}
        <div className="bg-white/[0.02] border border-white/10 p-8 md:p-12 relative rounded-sm backdrop-blur-xl">
          
          <div className="absolute top-0 right-0 p-4 font-mono text-[8px] text-white/20 uppercase tracking-widest select-none">
            {completed ? "MATRÍCULA_CONFIRMADA" : `PASSO_0${step}_FORGE_SYSTEM`}
          </div>

          {completed ? (
            /* Success View */
            <motion.div 
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              className="text-center py-8 space-y-8"
            >
              <div className="w-16 h-16 bg-green-500/15 border border-green-500/30 rounded-full flex items-center justify-center mx-auto text-green-500 animate-pulse">
                <Check className="w-8 h-8" />
              </div>

              <div>
                <h3 className="text-3xl font-black italic uppercase text-white mb-2">Seja bem-vindo, Gigante!</h3>
                <p className="text-xs text-white/50 uppercase tracking-widest max-w-md mx-auto leading-relaxed">
                  Sua matrícula no convênio <strong className="text-white font-black">{selectedPlan}</strong> foi efetivada sob sistema de criptografia SSL militar. Seu cartão de acesso virtual foi gerado com sucesso.
                </p>
              </div>

              {/* Secure code tag */}
              <div className="bg-black/50 p-6 border border-white/15 rounded-sm max-w-sm mx-auto font-mono">
                <span className="text-[9px] text-white/30 tracking-widest uppercase block mb-2">CÓDIGO DE INGRESSO DE ATLETA</span>
                <span className="text-2xl font-bold tracking-widest text-iron-red uppercase">{activationCode}</span>
                <p className="text-[9px] text-white/40 uppercase tracking-wider mt-3 leading-relaxed">
                  Apresente este código token na recepção de qualquer unidade Forge para retirar seu anel/chave RFID de acesso livre.
                </p>
              </div>

              <div className="pt-6">
                <button 
                  onClick={() => {
                    setStep(1);
                    setCompleted(false);
                  }}
                  className="px-8 py-4 border border-white/20 hover:bg-white hover:text-black transition-all text-xs font-black uppercase tracking-widest"
                >
                  Fazer Nova Matrícula
                </button>
              </div>
            </motion.div>
          ) : (
            <div className="space-y-8">
              {/* Step 1: Selector Plan & Billing */}
              {step === 1 && (
                <div className="space-y-8">
                  <div className="border-b border-white/5 pb-4">
                    <h3 className="text-xl font-black italic uppercase text-white">Escolha suas Diretrizes de Carga</h3>
                    <p className="text-[10px] text-white/40 uppercase tracking-widest">Selecione seu plano e o modo de faturamento preferido</p>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    {["Silver", "Gold", "Gigante"].map((plan) => (
                      <div 
                        key={plan}
                        onClick={() => setSelectedPlan(plan)}
                        className={`p-6 border rounded-sm cursor-pointer select-none transition-all ${
                          selectedPlan === plan 
                            ? "border-iron-red bg-iron-red/5" 
                            : "border-white/10 bg-white/[0.01] hover:border-white/25"
                        }`}
                      >
                        <div className="flex justify-between items-center mb-4">
                          <span className="text-lg font-black uppercase italic">{plan}</span>
                          <div className={`w-4 h-4 rounded-full border flex items-center justify-center ${selectedPlan === plan ? "border-iron-red bg-iron-red text-white" : "border-white/20"}`}>
                            {selectedPlan === plan && <div className="w-1.5 h-1.5 bg-white rounded-full" />}
                          </div>
                        </div>
                        <span className="text-3xl font-black italic text-white block mb-1">
                          R$ {planPrices[plan as keyof typeof planPrices][billingCycle as 'monthly' | 'annual']}
                        </span>
                        <span className="text-[9px] text-white/40 uppercase font-mono tracking-wider">Por Mês / Faturamento {billingCycle === 'annual' ? "Anual" : "Mensal"}</span>
                      </div>
                    ))}
                  </div>

                  <div className="space-y-3">
                    <label className="text-[10px] font-mono tracking-widest text-white/40 uppercase font-black block">Ciclo de Renovação</label>
                    <div className="flex gap-4">
                      <button 
                        onClick={() => setBillingCycle("monthly")}
                        className={`flex-1 py-4 border text-xs font-black uppercase tracking-widest transition-all ${
                          billingCycle === "monthly" 
                            ? "border-iron-red bg-iron-red/10 text-white" 
                            : "border-white/10 bg-white/[0.01] text-white/40 hover:text-white"
                        }`}
                      >
                        Mensal Recorrente
                      </button>
                      <button 
                        onClick={() => setBillingCycle("annual")}
                        className={`flex-1 py-4 border text-xs font-black uppercase tracking-widest transition-all ${
                          billingCycle === "annual" 
                            ? "border-iron-red bg-iron-red/10 text-white" 
                            : "border-white/10 bg-white/[0.01] text-white/40 hover:text-white"
                        }`}
                      >
                        Anual Garantido (-15%)
                      </button>
                    </div>
                  </div>

                  <div className="pt-6 border-t border-white/5 flex justify-end">
                    <button 
                      onClick={() => setStep(2)}
                      className="px-8 py-4 bg-iron-red text-xs font-black uppercase tracking-widest hover:bg-blue-700 transition"
                    >
                      Prosseguir para Cadastro
                    </button>
                  </div>
                </div>
              )}

              {/* Step 2: Form Cadastro */}
              {step === 2 && (
                <form onSubmit={handleNextStep} className="space-y-6">
                  <div className="border-b border-white/5 pb-4">
                    <h3 className="text-xl font-black italic uppercase text-white">Identificação Biométrica Integrada</h3>
                    <p className="text-[10px] text-white/40 uppercase tracking-widest">Seus dados para emissão do contrato e crachá magnético oficial</p>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <label className="text-[10px] font-black uppercase tracking-[0.2em] text-white/40 block">Nome Completo</label>
                      <input 
                        required 
                        type="text" 
                        name="nome"
                        value={formData.nome}
                        onChange={handleInputChange}
                        className="w-full bg-white/5 border border-white/15 p-4 text-xs font-bold uppercase tracking-widest focus:border-iron-red outline-none transition-all" 
                        placeholder="Nome de Atleta" 
                      />
                    </div>

                    <div className="space-y-2">
                      <label className="text-[10px] font-black uppercase tracking-[0.2em] text-white/40 block">E-mail de Contato</label>
                      <input 
                        required 
                        type="email" 
                        name="email"
                        value={formData.email}
                        onChange={handleInputChange}
                        className="w-full bg-white/5 border border-white/15 p-4 text-xs font-bold uppercase tracking-widest focus:border-iron-red outline-none transition-all" 
                        placeholder="nome@email.com" 
                      />
                    </div>

                    <div className="space-y-2">
                      <label className="text-[10px] font-black uppercase tracking-[0.2em] text-white/40 block">WhatsApp de Confirmação</label>
                      <input 
                        required 
                        type="tel" 
                        name="whatsapp"
                        value={formData.whatsapp}
                        onChange={handleInputChange}
                        className="w-full bg-white/5 border border-white/15 p-4 text-xs font-bold uppercase tracking-widest focus:border-iron-red outline-none transition-all" 
                        placeholder="(11) 99999-9999" 
                      />
                    </div>

                    <div className="space-y-2">
                      <label className="text-[10px] font-black uppercase tracking-[0.2em] text-white/40 block">Documento CPF</label>
                      <input 
                        required 
                        type="text" 
                        name="cpf"
                        value={formData.cpf}
                        onChange={handleInputChange}
                        className="w-full bg-white/5 border border-white/15 p-4 text-xs font-bold uppercase tracking-widest focus:border-iron-red outline-none transition-all" 
                        placeholder="000.000.000-00" 
                      />
                    </div>

                    <div className="space-y-2">
                      <label className="text-[10px] font-black uppercase tracking-[0.2em] text-white/40 block">Unidade Principal</label>
                      <select 
                        name="unidade"
                        value={formData.unidade}
                        onChange={handleInputChange}
                        className="w-full bg-iron-gray border border-white/15 p-4 text-xs font-bold uppercase tracking-widest focus:border-iron-red outline-none transition-all appearance-none cursor-pointer"
                      >
                        <option className="bg-iron-black">São Caetano do Sul</option>
                        <option className="bg-iron-black">São José dos Campos</option>
                        <option className="bg-iron-black">Curitiba</option>
                        <option className="bg-iron-black">Campinas</option>
                        <option className="bg-iron-black">Belo Horizonte</option>
                        <option className="bg-iron-black">Florianópolis</option>
                        <option className="bg-iron-black">Goiânia</option>
                      </select>
                    </div>

                    <div className="space-y-2">
                      <label className="text-[10px] font-black uppercase tracking-[0.2em] text-white/40 block">Data de Nascimento</label>
                      <input 
                        required 
                        type="date" 
                        name="nascimento"
                        value={formData.nascimento}
                        onChange={handleInputChange}
                        className="w-full bg-white/5 border border-white/15 p-4 text-xs font-bold uppercase tracking-widest focus:border-iron-red outline-none transition-all text-white" 
                      />
                    </div>

                    <div className="space-y-2">
                      <label className="text-[10px] font-black uppercase tracking-[0.2em] text-white/40 block">Senha para Login na Área GP</label>
                      <input 
                        required 
                        type="password" 
                        name="senha"
                        value={formData.senha}
                        onChange={handleInputChange}
                        className="w-full bg-white/5 border border-white/15 p-4 text-xs font-mono font-bold tracking-widest focus:border-iron-red outline-none transition-all" 
                        placeholder="Mínimo 6 caracteres" 
                      />
                    </div>
                  </div>

                  <div className="pt-6 border-t border-white/5 flex justify-between gap-4">
                    <button 
                      type="button"
                      onClick={() => setStep(1)}
                      className="px-6 py-4 border border-white/20 text-xs font-black uppercase tracking-widest text-white/60 hover:text-white"
                    >
                      Voltar Passo
                    </button>
                    <button 
                      type="submit"
                      className="px-8 py-4 bg-iron-red text-xs font-black uppercase tracking-widest hover:bg-blue-700 transition"
                    >
                      Prosseguir para Pagamento
                    </button>
                  </div>
                </form>
              )}

              {/* Step 3: Payment Frame */}
              {step === 3 && (
                <form onSubmit={handleSubmitEnrollment} className="space-y-6">
                  <div className="border-b border-white/5 pb-4">
                    <h3 className="text-xl font-black italic uppercase text-white">Transação do Selo de Carga</h3>
                    <p className="text-[10px] text-white/40 uppercase tracking-widest">Processamento imediato e seguro sem taxas fantasmas</p>
                  </div>

                  {enrollmentError && (
                    <div className="p-4 bg-red-500/10 border border-red-500/25 text-red-500 text-[10px] font-black uppercase tracking-widest text-center">
                      {enrollmentError}
                    </div>
                  )}

                  {/* Pricing Overview */}
                  <div className="bg-black/40 p-5 rounded-sm flex justify-between items-center border border-white/5">
                    <div>
                      <span className="text-[9px] text-white/40 uppercase font-mono tracking-widest">PLANO SELECIONADO:</span>
                      <strong className="block text-sm font-black text-white uppercase italic">{selectedPlan} - FATURAMENTO {billingCycle === 'annual' ? "ANUAL" : "MENSAL"}</strong>
                    </div>
                    <div className="text-right">
                      <span className="text-[9px] text-white/40 uppercase font-mono tracking-widest">TOTAL A SER DEBITADO:</span>
                      <strong className="block text-2xl font-black text-iron-red italic">R$ {currentPrice},00/mês</strong>
                    </div>
                  </div>

                  <div className="space-y-4">
                    <div className="space-y-2">
                      <label className="text-[10px] font-black uppercase tracking-[0.2em] text-white/40 block">Nome Impresso no Cartão</label>
                      <input 
                        required 
                        type="text" 
                        name="cardName"
                        value={formData.cardName}
                        onChange={handleInputChange}
                        className="w-full bg-white/5 border border-white/15 p-4 text-xs font-bold uppercase tracking-widest focus:border-iron-red outline-none transition-all" 
                        placeholder="NOME COMO NO CARTÃO" 
                      />
                    </div>

                    <div className="space-y-2">
                      <label className="text-[10px] font-black uppercase tracking-[0.2em] text-white/40 block">Número do Cartão de Crédito</label>
                      <input 
                        required 
                        type="text" 
                        name="cardNumber"
                        value={formData.cardNumber}
                        onChange={handleInputChange}
                        maxLength={19}
                        className="w-full bg-white/5 border border-white/15 p-4 text-xs font-mono font-bold tracking-widest focus:border-iron-red outline-none transition-all" 
                        placeholder="0000 0000 0000 0000" 
                      />
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <label className="text-[10px] font-black uppercase tracking-[0.2em] text-white/40 block">Validade (MM/AA)</label>
                        <input 
                          required 
                          type="text" 
                          name="cardExpiry"
                          value={formData.cardExpiry}
                          onChange={handleInputChange}
                          maxLength={5}
                          className="w-full bg-white/5 border border-white/15 p-4 text-xs font-mono font-bold tracking-widest focus:border-iron-red outline-none transition-all" 
                          placeholder="MM/AA" 
                        />
                      </div>

                      <div className="space-y-2">
                        <label className="text-[10px] font-black uppercase tracking-[0.2em] text-white/40 block">Código CVV</label>
                        <input 
                          required 
                          type="text" 
                          name="cardCvv"
                          value={formData.cardCvv}
                          onChange={handleInputChange}
                          maxLength={4}
                          className="w-full bg-white/5 border border-white/15 p-4 text-xs font-mono font-bold tracking-widest focus:border-iron-red outline-none transition-all" 
                          placeholder="000" 
                        />
                      </div>
                    </div>
                  </div>

                  <p className="text-[9px] text-white/30 uppercase tracking-wide leading-relaxed">
                    * Ao clicar em Finalizar, você concorda com os termos de renovação periódica sem anuidade oculta. Cancelamento facilitado sem multa em até sete dias após o faturamento inicial.
                  </p>

                  <div className="pt-6 border-t border-white/5 flex justify-between gap-4">
                    <button 
                      type="button"
                      onClick={() => setStep(2)}
                      className="px-6 py-4 border border-white/20 text-xs font-black uppercase tracking-widest text-white/60 hover:text-white"
                      disabled={isSubmitting}
                    >
                      Voltar Passo
                    </button>
                    <button 
                      type="submit"
                      disabled={isSubmitting}
                      className="px-8 py-4 bg-iron-red text-xs font-black uppercase tracking-widest hover:bg-blue-700 transition flex items-center gap-3 disabled:opacity-50"
                    >
                      {isSubmitting ? (
                        <>
                          <div className="w-4 h-4 rounded-full border-2 border-white border-t-transparent animate-spin" />
                          <span>ENCRIPTANDO CONEXÃO...</span>
                        </>
                      ) : (
                        <span>FINALIZAR MATRÍCULA</span>
                      )}
                    </button>
                  </div>
                </form>
              )}
            </div>
          )}
        </div>
      </div>
    </section>
  );
};

const LoginSection = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [loggedInUser, setLoggedInUser] = useState<any | null>({
    nome: "JOÃO RENATO",
    unidade: "São Caetano do Sul",
    email: "arrudajoaorenato9@gmail.com",
    uid: "admin-bypass-arrudajoaorenato9"
  });
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [rememberMe, setRememberMe] = useState(true);
  const [isRegistering, setIsRegistering] = useState(false);

  // Admin capabilities state
  const [isAdminView, setIsAdminView] = useState(true);
  const [athletesList, setAthletesList] = useState<any[]>([]);
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedUnitFilter, setSelectedUnitFilter] = useState("TODAS");
  const [editingAthlete, setEditingAthlete] = useState<any | null>(null);
  const [editNome, setEditNome] = useState("");
  const [editUnidade, setEditUnidade] = useState("São Caetano do Sul");
  const [editEmail, setEditEmail] = useState("");
  
  const [showAddForm, setShowAddForm] = useState(false);
  const [newAthleteNome, setNewAthleteNome] = useState("");
  const [newAthleteEmail, setNewAthleteEmail] = useState("");
  const [newAthleteUnidade, setNewAthleteUnidade] = useState("São Caetano do Sul");

  const isAdmin = loggedInUser?.email === "arrudajoaorenato9@gmail.com";

  useEffect(() => {
    const unsub = onAuthStateChanged(auth, async (user) => {
      if (user) {
        try {
          const userDoc = await getDoc(doc(db, "users", user.uid));
          if (userDoc.exists()) {
            setLoggedInUser(userDoc.data());
          } else {
            setLoggedInUser({
              nome: user.email?.split("@")[0].toUpperCase() || "ATLETA",
              unidade: "São Caetano do Sul",
              email: user.email,
              uid: user.uid
            });
          }
        } catch (err) {
          console.error("Erro ao carregar dados do usuário:", err);
        }
      } else {
        // Safe guard bypass so we don't clear the admin auto-login
        setLoggedInUser((prev: any) => {
          if (prev?.email === "arrudajoaorenato9@gmail.com") {
            return prev;
          }
          return null;
        });
      }
    });
    return () => unsub();
  }, []);

  // Listen to the users collection in real time if the user is an admin
  useEffect(() => {
    if (!isAdmin || !isAdminView) return;

    const pathForSnapshot = "users";
    const unsubscribeSnapshot = getDocs(collection(db, pathForSnapshot))
      .then((snapshot) => {
        const list: any[] = [];
        snapshot.forEach((docSnap) => {
          list.push({ id: docSnap.id, ...docSnap.data() });
        });
        setAthletesList(list);
      })
      .catch((err) => {
        handleFirestoreError(err, OperationType.LIST, pathForSnapshot);
      });

    // We can also poll or set up actual real-time updater
    const timer = setInterval(async () => {
      try {
        const snapshot = await getDocs(collection(db, "users"));
        const list: any[] = [];
        snapshot.forEach((docSnap) => {
          list.push({ id: docSnap.id, ...docSnap.data() });
        });
        setAthletesList(list);
      } catch (err) {
        console.error("Erro ao sincronizar lista:", err);
      }
    }, 4000);

    return () => clearInterval(timer);
  }, [isAdmin, isAdminView]);

  const handleLoginSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg(null);
    setIsLoading(true);

    try {
      if (isRegistering) {
        const userCred = await createUserWithEmailAndPassword(auth, email, password);
        await setDoc(doc(db, "users", userCred.user.uid), {
          uid: userCred.user.uid,
          nome: email.split("@")[0].toUpperCase(),
          unidade: "São Caetano do Sul",
          email: email,
          createdAt: serverTimestamp(),
          updatedAt: serverTimestamp()
        });
      } else {
        await signInWithEmailAndPassword(auth, email, password);
      }
      setIsLoading(false);
    } catch (err: any) {
      setIsLoading(false);
      console.error("Erro de autenticação:", err);
      if (err.code === "auth/operation-not-allowed") {
        setErrorMsg("O PROVEDOR DE LOGIN 'E-MAIL/SENHA' ESTÁ DESATIVADO NO SEU FIREBASE CONSOLE! Ative em: Authentication (Autenticação) > Sign-in method > Email/Password no seu Painel do Firebase.");
      } else if (err.code === "auth/email-already-in-use") {
        setErrorMsg("ESTE E-MAIL JÁ POSSUI UM REGISTRO ATIVO NA BASE DE DADOS.");
      } else if (err.code === "auth/weak-password") {
        setErrorMsg("SENHA MUITO FRACA! PREENCHA UMA SENHA DE NO MÍNIMO 6 CARACTERES.");
      } else if (err.code === "auth/invalid-credential" || err.code === "auth/user-not-found" || err.code === "auth/wrong-password") {
        setErrorMsg("E-MAIL OU SENHA DE ATLETA INCORRETOS.");
      } else {
        setErrorMsg(`ERRO DE AUTENTICAÇÃO: ${err.message || "TENTE NOVAMENTE."}`);
      }
    }
  };

  const handleLogout = async () => {
    try {
      await signOut(auth);
      setLoggedInUser(null);
      setEmail("");
      setPassword("");
      setIsAdminView(false);
    } catch (err) {
      console.error("Logout erro:", err);
    }
  };

  // Actions for users management
  const handleDeleteAthlete = async (userId: string) => {
    if (!confirm("TEM CERTEZA QUE DESEJA REMOVER DEFINITIVAMENTE ESTE ATLETA DA BASE DE DADOS?")) return;
    try {
      await deleteDoc(doc(db, "users", userId));
      setAthletesList(prev => prev.filter(u => u.id !== userId));
    } catch (err: any) {
      handleFirestoreError(err, OperationType.DELETE, `users/${userId}`);
    }
  };

  const startEditAthlete = (athlete: any) => {
    setEditingAthlete(athlete);
    setEditNome(athlete.nome || "");
    setEditEmail(athlete.email || "");
    setEditUnidade(athlete.unidade || "São Caetano do Sul");
  };

  const handleUpdateAthlete = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingAthlete) return;
    const docPath = `users/${editingAthlete.id}`;
    try {
      await updateDoc(doc(db, "users", editingAthlete.id), {
        nome: editNome,
        email: editEmail,
        unidade: editUnidade,
        updatedAt: serverTimestamp()
      });
      setAthletesList(prev => prev.map(u => u.id === editingAthlete.id ? { ...u, nome: editNome, email: editEmail, unidade: editUnidade } : u));
      setEditingAthlete(null);
    } catch (err: any) {
      handleFirestoreError(err, OperationType.UPDATE, docPath);
    }
  };

  const handleCreateAthleteAdmin = async (e: React.FormEvent) => {
    e.preventDefault();
    const fakeUid = "FORGE-ATLETA-" + Math.floor(100000 + Math.random() * 900000);
    const docPath = `users/${fakeUid}`;
    try {
      await setDoc(doc(db, "users", fakeUid), {
        uid: fakeUid,
        nome: newAthleteNome,
        email: newAthleteEmail,
        unidade: newAthleteUnidade,
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp()
      });
      
      // Update local state temporarily
      setAthletesList(prev => [...prev, {
        id: fakeUid,
        uid: fakeUid,
        nome: newAthleteNome,
        email: newAthleteEmail,
        unidade: newAthleteUnidade,
        createdAt: new Date().toISOString()
      }]);

      setNewAthleteNome("");
      setNewAthleteEmail("");
      setShowAddForm(false);
    } catch (err: any) {
      handleFirestoreError(err, OperationType.CREATE, docPath);
    }
  };

  // Filtering calculations
  const filteredAthletes = athletesList.filter(u => {
    const matchesSearch = (u.nome || "").toLowerCase().includes(searchQuery.toLowerCase()) || 
                          (u.email || "").toLowerCase().includes(searchQuery.toLowerCase());
    const matchesUnit = selectedUnitFilter === "TODAS" || u.unidade === selectedUnitFilter;
    return matchesSearch && matchesUnit;
  });

  const uniqueUnits = ["TODAS", "São Caetano do Sul", "São José", "Curitiba"];

  return (
    <section id="login" className="scroll-mt-20 py-32 bg-iron-gray relative overflow-hidden text-white border-t border-b border-white/5">
      {/* Visual neon background details */}
      <div className="absolute top-1/2 left-1/3 -translate-y-1/2 w-[600px] h-[300px] bg-iron-red/5 rounded-full blur-[100px] pointer-events-none" />
      
      <div className={`${isAdminView ? "max-w-6xl" : "max-w-4xl"} mx-auto px-10 relative z-10 transition-all duration-500`}>
        
        {/* Section Title */}
        <div className="text-center mb-16">
          <span className="text-iron-red font-mono text-xs tracking-[0.3em] uppercase mb-4 block flex items-center justify-center gap-2">
            <span className="w-2 h-2 bg-iron-red rounded-full animate-pulse" /> {isAdminView ? "MODO GERENCIAL DE ALTA SEGURANÇA" : "ÁREA DO ATLETA GIGANTE"}
          </span>
          <h2 className="text-5xl md:text-6xl font-black italic uppercase tracking-tighter leading-none mb-4">
            {isAdminView ? "PAINEL ADMINISTRATIVO" : "A FORJA LOGIN"}
          </h2>
          <p className="text-white/40 uppercase text-[10px] tracking-widest max-w-sm mx-auto leading-relaxed">
            {isAdminView ? "Gerencie atletas ativos, realize novos cadastros e filtre os relatórios de presença." : "Acesse seus treinos personalizados, histórico de faturamento e dados em tempo real da sua conta Forge."}
          </p>
        </div>

        {isAdminView ? (
          /* IMMERSIVE ADMINISTRATIVE DASHBOARD */
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start"
          >
            {/* Left Column: Management Stats & New Athlete Add */}
            <div className="lg:col-span-4 space-y-6">
              
              <div className="bg-iron-black border border-white/10 p-6 rounded-sm">
                <span className="text-[9px] font-mono uppercase tracking-[0.2em] text-white/40 block mb-4">ESTATÍSTICAS DA FORJA</span>
                
                <div className="space-y-4">
                  <div className="p-4 bg-white/[0.02] border border-white/5 rounded-sm flex justify-between items-center">
                    <div>
                      <span className="text-[8px] text-white/30 font-mono block uppercase">Total de Atletas</span>
                      <span className="text-xl font-black italic text-white">{athletesList.length} Registrados</span>
                    </div>
                    <Users className="text-iron-red w-5 h-5" />
                  </div>

                  <div className="p-4 bg-white/[0.02] border border-white/5 rounded-sm flex justify-between items-center">
                    <div>
                      <span className="text-[8px] text-white/30 font-mono block uppercase">Filiais Ativas</span>
                      <span className="text-sm font-black italic text-white">3 Unidades CT</span>
                    </div>
                    <MapPin className="text-iron-red w-5 h-5" />
                  </div>
                </div>

                <div className="mt-6 pt-6 border-t border-white/5 space-y-2">
                  <button 
                    onClick={() => setIsAdminView(false)}
                    className="w-full py-3 border border-white/10 hover:bg-white/5 text-xs font-black uppercase tracking-widest transition"
                  >
                    Voltar para Visual Atleta
                  </button>
                  <button 
                    onClick={handleLogout}
                    className="w-full py-3 bg-red-500/10 hover:bg-red-500/20 text-red-500 text-xs font-black uppercase tracking-widest transition border border-red-500/20"
                  >
                    Encerrar Sessão
                  </button>
                </div>
              </div>

              {/* Add New Athlete Manual Form */}
              <div className="bg-iron-black border border-white/10 p-6 rounded-sm">
                <div className="flex justify-between items-center mb-4">
                  <span className="text-[9px] font-mono uppercase tracking-[0.2em] text-white/40 block">CADASTRO MANUAL</span>
                  <button 
                    onClick={() => setShowAddForm(!showAddForm)}
                    className="text-[9px] font-mono text-iron-red hover:underline uppercase"
                  >
                    {showAddForm ? "Fechar" : "Abrir"}
                  </button>
                </div>

                {showAddForm && (
                  <form onSubmit={handleCreateAthleteAdmin} className="space-y-4">
                    <div className="space-y-2">
                      <label className="text-[9px] font-black uppercase tracking-widest text-white/40 block">Nome Completo</label>
                      <input 
                        required 
                        type="text" 
                        value={newAthleteNome}
                        onChange={(e) => setNewAthleteNome(e.target.value)}
                        placeholder="NOME DO ATLETA"
                        className="w-full bg-white/5 border border-white/15 p-3 text-xs font-bold uppercase tracking-wider focus:border-iron-red outline-none transition-all text-white" 
                      />
                    </div>

                    <div className="space-y-2">
                      <label className="text-[9px] font-black uppercase tracking-widest text-white/40 block">Email</label>
                      <input 
                        required 
                        type="email" 
                        value={newAthleteEmail}
                        onChange={(e) => setNewAthleteEmail(e.target.value)}
                        placeholder="EMAIL@FORJA.COM"
                        className="w-full bg-white/5 border border-white/15 p-3 text-xs font-bold uppercase tracking-wider focus:border-iron-red outline-none transition-all text-white" 
                      />
                    </div>

                    <div className="space-y-2">
                      <label className="text-[9px] font-black uppercase tracking-widest text-white/40 block">Unidade CT</label>
                      <select 
                        value={newAthleteUnidade}
                        onChange={(e) => setNewAthleteUnidade(e.target.value)}
                        className="w-full bg-white/5 border border-white/15 p-3 text-xs font-bold uppercase tracking-wider focus:border-iron-red outline-none transition-all text-white"
                      >
                        <option value="São Caetano do Sul" className="bg-iron-black">São Caetano do Sul</option>
                        <option value="São José" className="bg-iron-black">São José</option>
                        <option value="Curitiba" className="bg-iron-black">Curitiba</option>
                      </select>
                    </div>

                    <button 
                      type="submit"
                      className="w-full py-3 bg-iron-red hover:bg-red-700 transition font-black uppercase tracking-widest text-xs italic"
                    >
                      REGISTRAR ATLETA
                    </button>
                  </form>
                )}
              </div>

            </div>

            {/* Right Column: Interactive Users List */}
            <div className="lg:col-span-8 bg-iron-black border border-white/10 p-6 md:p-8 rounded-sm space-y-6">
              
              {/* Search, Filter and Actions Toolbar */}
              <div className="flex flex-col sm:flex-row gap-4 justify-between items-center bg-white/[0.02] p-4 border border-white/5 rounded-sm">
                <div className="flex items-center gap-2 border border-white/10 px-3 py-2 bg-black/40 w-full sm:w-auto">
                  <Search size={14} className="text-white/40" />
                  <input 
                    type="text"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="BUSCAR ATLETA PELO NOME..."
                    className="bg-transparent text-xs font-bold uppercase tracking-widest outline-none text-white placeholder-white/30"
                  />
                </div>

                <div className="flex gap-2 w-full sm:w-auto">
                  <span className="text-[9px] font-mono tracking-widest text-white/30 flex items-center shrink-0 uppercase">Filtrar CT:</span>
                  <select 
                    value={selectedUnitFilter}
                    onChange={(e) => setSelectedUnitFilter(e.target.value)}
                    className="bg-white/5 border border-white/10 px-3 py-2 text-xs font-black uppercase tracking-widest text-white"
                  >
                    {uniqueUnits.map(unit => (
                      <option key={unit} value={unit} className="bg-iron-black">{unit}</option>
                    ))}
                  </select>
                </div>
              </div>

              {/* Users Table / Grid view */}
              <div className="overflow-x-auto">
                <table className="w-full text-left text-xs border-collapse">
                  <thead>
                    <tr className="border-b border-white/10 text-white/40">
                      <th className="py-3 px-2 font-mono uppercase tracking-widest text-[9px]">Atleta / Registro</th>
                      <th className="py-3 px-2 font-mono uppercase tracking-widest text-[9px]">Unidade Original</th>
                      <th className="py-3 px-2 font-mono uppercase tracking-widest text-[9px] text-right">Ações de Gerência</th>
                    </tr>
                  </thead>
                  <tbody>
                    {filteredAthletes.length > 0 ? (
                      filteredAthletes.map((ath) => (
                        <tr key={ath.id} className="border-b border-white/5 hover:bg-white/[0.02]">
                          <td className="py-4 px-2">
                            <span className="text-sm font-black uppercase block text-white italic">{ath.nome}</span>
                            <span className="text-[9px] font-mono text-white/40 block">{ath.email}</span>
                          </td>
                          <td className="py-4 px-2">
                            <span className="text-[10px] font-black uppercase tracking-widest text-iron-red block">{ath.unidade || "Forge Global"}</span>
                          </td>
                          <td className="py-4 px-2 text-right">
                            <div className="inline-flex gap-2">
                              <button 
                                onClick={() => startEditAthlete(ath)}
                                className="px-3 py-1.5 border border-white/15 text-[9px] font-mono uppercase text-white hover:bg-white hover:text-black transition"
                              >
                                Editar
                              </button>
                              <button 
                                onClick={() => handleDeleteAthlete(ath.id)}
                                className="px-3 py-1.5 bg-red-500/15 border border-red-500/30 text-red-500 text-[9px] font-mono uppercase hover:bg-red-500 hover:text-white transition"
                              >
                                Remover
                              </button>
                            </div>
                          </td>
                        </tr>
                      ))
                    ) : (
                      <tr>
                        <td colSpan={3} className="py-10 text-center text-white/30 uppercase tracking-widest font-bold">
                          NENHUM ATLETA ENCONTRADO COINCIDINDO COM OS FILTROS.
                        </td>
                      </tr>
                    )}
                  </tbody>
                </table>
              </div>

              {/* Edit Athlete Form Fields Modal overlay/inline frame */}
              {editingAthlete && (
                <div className="p-6 bg-white/[0.02] border border-white/10 rounded-sm space-y-4">
                  <div className="flex justify-between items-center border-b border-white/5 pb-2">
                    <span className="text-[10px] font-black uppercase tracking-widest text-iron-red italic">EDITAR REGISTRO DE ATLETA</span>
                    <button onClick={() => setEditingAthlete(null)} className="text-[9px] text-white/40 hover:text-white uppercase font-mono">X Fechar</button>
                  </div>

                  <form onSubmit={handleUpdateAthlete} className="grid grid-cols-1 md:grid-cols-3 gap-4 items-end">
                    <div className="space-y-2">
                      <label className="text-[9px] font-black uppercase text-white/40 block">Nome do Atleta</label>
                      <input 
                        required
                        type="text" 
                        value={editNome} 
                        onChange={(e) => setEditNome(e.target.value)}
                        className="w-full bg-white/5 border border-white/10 p-2.5 text-xs text-white uppercase focus:border-iron-red outline-none" 
                      />
                    </div>
                    <div className="space-y-2">
                      <label className="text-[9px] font-black uppercase text-white/40 block">Email Original</label>
                      <input 
                        required
                        type="email" 
                        value={editEmail} 
                        onChange={(e) => setEditEmail(e.target.value)}
                        className="w-full bg-white/5 border border-white/10 p-2.5 text-xs text-white uppercase focus:border-iron-red outline-none" 
                      />
                    </div>
                    <div className="space-y-2">
                      <label className="text-[9px] font-black uppercase text-white/40 block">Unidade CT</label>
                      <select 
                        value={editUnidade} 
                        onChange={(e) => setEditUnidade(e.target.value)}
                        className="w-full bg-white/5 border border-white/10 p-2.5 text-xs text-white uppercase focus:border-iron-red outline-none"
                      >
                        <option value="São Caetano do Sul" className="bg-iron-black">São Caetano do Sul</option>
                        <option value="São José" className="bg-iron-black">São José</option>
                        <option value="Curitiba" className="bg-iron-black">Curitiba</option>
                      </select>
                    </div>

                    <button 
                      type="submit" 
                      className="w-full py-2.5 bg-iron-red hover:bg-red-700 transition font-black uppercase text-xs italic md:col-span-3 text-center"
                    >
                      Salvar Alterações
                    </button>
                  </form>
                </div>
              )}

            </div>
          </motion.div>
        ) : (
          /* STANDARD LOGIN AND ATHLETE OVERVIEW DASHBOARD */
          <div className="max-w-md mx-auto bg-iron-black border border-white/10 p-8 md:p-12 relative rounded-sm backdrop-blur-xl">
            <div className="absolute top-0 right-0 p-4 font-mono text-[8px] text-white/20 uppercase tracking-widest select-none">
              SECURE_PORT_80
            </div>

            {loggedInUser ? (
              /* Logged In Dashboard Minimal View */
              <motion.div 
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className="space-y-8 text-center"
              >
                <div className="w-16 h-16 bg-iron-red/10 border border-iron-red/30 rounded-full flex items-center justify-center mx-auto text-iron-red">
                  <Users className="w-8 h-8 animate-pulse" />
                </div>

                <div>
                  <h3 className="text-2xl font-black italic uppercase text-white mb-1">BOM TREINO, {loggedInUser.nome}!</h3>
                  {isAdmin ? (
                    <span className="text-[10px] font-mono tracking-widest text-[#10B981] bg-[#10B981]/15 border border-[#10B981]/30 py-1 px-3.5 inline-block uppercase mt-1">ADMINISTRADOR INTEGRAL</span>
                  ) : (
                    <span className="text-[9px] font-mono tracking-widest text-iron-red uppercase block">STATUS DO ATLETA: ATIVO &amp; PESADO</span>
                  )}
                </div>

                {/* Fake dashboard quick info cards */}
                <div className="grid grid-cols-2 gap-3 pt-4 text-left">
                  <div className="p-3.5 bg-white/[0.02] border border-white/5 rounded-sm">
                    <span className="text-[8px] text-white/30 font-mono block uppercase mb-1">Frequência Semanal</span>
                    <span className="text-sm font-black italic uppercase text-white">5 / 6 Dias</span>
                  </div>
                  <div className="p-3.5 bg-white/[0.02] border border-white/5 rounded-sm">
                    <span className="text-[8px] text-white/30 font-mono block uppercase mb-1">Unidade Cadastrada</span>
                    <span className="text-sm font-black italic uppercase text-iron-red">{loggedInUser.unidade || "Principal"}</span>
                  </div>
                  <div className="p-3.5 bg-white/[0.02] border border-white/5 rounded-sm col-span-2">
                    <span className="text-[8px] text-white/30 font-mono block uppercase mb-1">Último Recorde de Carga (PR)</span>
                    <span className="text-xs font-black italic uppercase text-white block">Levantamento Terra: 210Kg</span>
                  </div>
                </div>

                <div className="pt-6 border-t border-white/5 flex flex-col gap-3">
                  {isAdmin && (
                    <button 
                      onClick={() => setIsAdminView(true)}
                      className="w-full py-3.5 bg-gradient-to-r from-emerald-600 to-teal-500 font-black text-xs uppercase tracking-widest hover:scale-[1.02] transition duration-300 rounded-sm italic"
                    >
                      Acessar Painel Gerencial
                    </button>
                  )}
                  <div className="flex gap-3">
                    <button 
                      onClick={() => document.getElementById("nutri-ai")?.scrollIntoView({ behavior: "smooth" })}
                      className="flex-1 py-3.5 bg-iron-red text-xs font-black uppercase tracking-widest hover:bg-blue-700 transition italic"
                    >
                      ACESSAR NUTRI-AI
                    </button>
                    <button 
                      onClick={handleLogout}
                      className="px-5 py-3.5 border border-white/10 hover:bg-white hover:text-black transition text-xs font-black uppercase tracking-widest"
                    >
                      Sair
                    </button>
                  </div>
                </div>
              </motion.div>
            ) : (
              /* Login Form View with Toggle */
              <div className="space-y-6">
                {/* Mode Selector Tabs */}
                <div className="grid grid-cols-2 border border-white/10 p-1 bg-black/40 rounded-sm">
                  <button
                    type="button"
                    onClick={() => { setIsRegistering(false); setErrorMsg(null); }}
                    className={`py-2 text-[10px] font-black uppercase tracking-wider transition ${!isRegistering ? "bg-iron-red text-white" : "text-white/40 hover:text-white"}`}
                  >
                    Entrar
                  </button>
                  <button
                    type="button"
                    onClick={() => { setIsRegistering(true); setErrorMsg(null); }}
                    className={`py-2 text-[10px] font-black uppercase tracking-wider transition ${isRegistering ? "bg-iron-red text-white" : "text-white/40 hover:text-white"}`}
                  >
                    Criar Conta / Senha
                  </button>
                </div>

                <form onSubmit={handleLoginSubmit} className="space-y-6">
                  {errorMsg && (
                    <div className="p-4 bg-red-500/10 border border-red-500/25 text-red-500 text-[10px] font-black uppercase tracking-widest text-left leading-relaxed">
                      {errorMsg}
                    </div>
                  )}

                  <div className="space-y-2">
                    <label className="text-[10px] font-black uppercase tracking-[0.2em] text-white/40 block">
                      {isRegistering ? "Cadastrar E-mail do Atleta" : "E-mail de Atleta"}
                    </label>
                    <input 
                      required 
                      type="email" 
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      className="w-full bg-white/5 border border-white/15 p-4 text-xs font-semibold uppercase tracking-wider focus:border-iron-red outline-none transition-all" 
                      placeholder="EXEMPLO@GIGANTE.COM" 
                    />
                  </div>

                  <div className="space-y-2">
                    <div className="flex justify-between items-center">
                      <label className="text-[10px] font-black uppercase tracking-[0.2em] text-white/40 block">
                        {isRegistering ? "Definir Nova Senha" : "Senha Criptografada"}
                      </label>
                      {!isRegistering && (
                        <a href="#" className="text-[9px] font-mono tracking-wider uppercase text-white/30 hover:text-iron-red transition">Esqueceu?</a>
                      )}
                    </div>
                    <input 
                      required 
                      type="password" 
                      value={password}
                      minLength={6}
                      onChange={(e) => setPassword(e.target.value)}
                      className="w-full bg-white/5 border border-white/15 p-4 text-xs font-mono font-bold tracking-widest focus:border-iron-red outline-none transition-all" 
                      placeholder="••••••••••••" 
                    />
                    {isRegistering && (
                      <span className="text-[8px] font-mono text-white/30 block uppercase tracking-wide">Mínimo de 6 caracteres.</span>
                    )}
                  </div>

                  {/* Remember me toggle */}
                  <div className="flex items-center justify-between select-none py-1">
                    <label className="flex items-center gap-3 cursor-pointer">
                      <input 
                        type="checkbox" 
                        checked={rememberMe}
                        onChange={(e) => setRememberMe(e.target.checked)}
                        className="accent-iron-red cursor-pointer"
                      />
                      <span className="text-[9px] font-black uppercase tracking-widest text-white/40">Manter conectado neste CT</span>
                    </label>
                    <span className="text-[8px] font-mono text-white/20">SSL_ACTIVE_256</span>
                  </div>

                  <button 
                    type="submit"
                    disabled={isLoading}
                    className="w-full py-4 bg-iron-red text-xs font-black uppercase tracking-widest hover:bg-blue-700 transition flex items-center justify-center gap-3 disabled:opacity-55 italic"
                  >
                    {isLoading ? (
                      <>
                        <div className="w-4 h-4 rounded-full border-2 border-white border-t-transparent animate-spin" />
                        <span>EFETUANDO REGISTRO...</span>
                      </>
                    ) : (
                      <span>{isRegistering ? "CRIAR CONTA E ACESSAR CT" : "ACESSAR DECK DE PERFORMANCE"}</span>
                    )}
                  </button>

                  <div className="pt-4 text-center border-t border-white/5">
                    <span className="text-[9px] text-white/30 uppercase tracking-widest">
                      {isRegistering ? "Já possui uma senha cadastrada? " : "Não possui uma senha? "}
                    </span>
                    <button 
                      type="button" 
                      onClick={() => setIsRegistering(!isRegistering)}
                      className="text-[9px] font-black uppercase tracking-widest text-iron-red hover:underline"
                    >
                      {isRegistering ? "Fazer Login" : "Criar sua Senha"}
                    </button>
                  </div>

                </form>
              </div>
            )}

          </div>
        )}

      </div>
    </section>
  );
};

const Footer = () => {
  return (
    <footer className="bg-iron-black pt-32 pb-12 border-t border-white/10 relative">
      <div className="max-w-7xl mx-auto px-10 grid grid-cols-1 md:grid-cols-12 gap-20 mb-24">
        <div className="md:col-span-5">
           <div className="flex items-center gap-3 mb-10 group">
              <div className="w-14 h-14 bg-iron-red rounded-sm flex items-center justify-center font-black italic text-4xl skew-x-[-12deg] group-hover:skew-x-0 transition-transform">F</div>
              <span className="text-4xl font-black tracking-tighter italic uppercase">FORGE</span>
            </div>
            <p className="text-white/40 max-w-sm mb-12 uppercase text-xs font-bold tracking-[0.2em] leading-relaxed">
              Experience the highest standard of training in Latin America. Powered by world-class Panatta Sport equipment.
            </p>
            <div className="flex gap-6">
              {[Instagram, Youtube, Phone].map((Icon, i) => (
                <a key={i} href="#" className="w-12 h-12 border border-white/10 flex items-center justify-center hover:bg-iron-red hover:border-transparent transition-all"><Icon size={20} /></a>
              ))}
            </div>
        </div>

        <div className="md:col-span-2">
          <h4 className="text-iron-red font-black uppercase text-[10px] tracking-[0.3em] mb-10 italic">Gym Floor</h4>
          <ul className="space-y-6 text-white/40 text-xs font-black uppercase tracking-widest italic">
            <li><a href="#" className="hover:text-white transition-colors">São Caetano</a></li>
            <li><a href="#" className="hover:text-white transition-colors">São José</a></li>
            <li><a href="#" className="hover:text-white transition-colors">Curitiba</a></li>
            <li><a href="#" className="hover:text-white transition-colors">PRO Shop</a></li>
          </ul>
        </div>

        <div className="md:col-span-2">
          <h4 className="text-iron-red font-black uppercase text-[10px] tracking-[0.3em] mb-10 italic">Performance</h4>
          <ul className="space-y-6 text-white/40 text-xs font-black uppercase tracking-widest italic">
            <li><a href="#" className="hover:text-white transition-colors">Athletes</a></li>
            <li><a href="#" className="hover:text-white transition-colors">Coaching</a></li>
            <li><a href="#" className="hover:text-white transition-colors">Recovery</a></li>
            <li><a href="#" className="hover:text-white transition-colors">Login</a></li>
          </ul>
        </div>

        <div className="md:col-span-3">
          <div className="p-8 bg-white/[0.02] border border-white/10">
              <span className="text-white/40 text-[9px] uppercase tracking-[0.4em] mb-4 block">Institutional</span>
              <p className="text-xs font-black italic uppercase leading-relaxed mb-6">A energia de quem faz acontecer está aqui dentro.</p>
              <button className="w-full py-4 bg-iron-red text-[10px] font-black uppercase tracking-widest italic">Be the Elite</button>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-10 pt-12 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-8 text-[10px] font-mono text-white/20 tracking-[0.5em] uppercase">
        <div>© 2026 FORGE PERFORMANCE EMPIRE. ENCRYPTED.</div>
        <div className="flex gap-12 font-bold italic">
          <a href="#" className="hover:text-white transition-colors">Privacy</a>
          <a href="#" className="hover:text-white transition-colors">Security</a>
          <a href="#" className="hover:text-white transition-colors">Infrastructure</a>
        </div>
      </div>
    </footer>
  );
};

// --- Main App ---

export default function App() {
  return (
    <div className="min-h-screen bg-iron-black selection:bg-iron-red selection:text-white">
      <Navbar />
      <main>
        <Hero />
        <Stats />
        <div id="unidades">
          <Units />
        </div>
        <ModalitiesSection />
        <AboutSection />
        <NewsAndNotificationsSection />
        <NutritionPreviewSection />
        <AICoach />
        <PricingSection />
        <EnrollmentSection />
        <LoginSection />
        <TrialSection />
        
        {/* Call to Action Section */}
        <section className="py-32 bg-iron-red relative overflow-hidden">
          <div className="absolute inset-0 opacity-10">
            <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(#000_1px,transparent_1px)] [background-size:20px_20px]" />
          </div>
          <div className="max-w-5xl mx-auto px-6 text-center relative z-10">
            <h2 className="text-6xl md:text-8xl font-black italic uppercase tracking-tighter text-black mb-12 leading-tight">
              Prepare-se para <br />
              <span className="text-white">mudar de vida</span>
            </h2>
            <button 
              onClick={() => document.getElementById('matricula')?.scrollIntoView({ behavior: 'smooth' })}
              className="bg-black text-white px-12 py-6 rounded-sm font-black text-xl uppercase tracking-[0.4em] italic hover:scale-105 active:scale-95 transition-all shadow-2xl skew-x-[-12deg]"
            >
              <span className="inline-block skew-x-[12deg]">Seja um Gigante</span>
            </button>
          </div>
          <motion.div 
            animate={{ x: [0, -1000] }}
            transition={{ duration: 25, repeat: Infinity, ease: "linear" }}
            className="absolute -bottom-10 whitespace-nowrap text-[200px] font-black italic uppercase text-black/10 select-none pointer-events-none"
          >
            NO PAIN NO GAIN • FORGE • THE ENVIRONMENT TRANSFORMS •
          </motion.div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
