import React, { useState, useEffect } from "react";
import { jsPDF } from "jspdf";
import { 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  Tooltip, 
  ResponsiveContainer, 
  Cell 
} from "recharts";
import { 
  Instagram, 
  TrendingUp, 
  Eye, 
  Heart, 
  Tv, 
  Check, 
  Download, 
  Sparkles, 
  User, 
  Briefcase, 
  Calendar, 
  RefreshCw,
  Clock,
  Info,
  ChevronRight,
  MessageSquare,
  Bookmark,
  Share2
} from "lucide-react";

export default function App() {
  // -----------------------------------------
  // 1. STATE MANAGEMENT
  // -----------------------------------------
  
  // Client Info & Visual Configs
  const [cliente, setCliente] = useState("Patrícia Gavazza");
  const [gestor, setGestor] = useState("MAGE Comunicação - Lana");
  const [tipoPeriodo, setTipoPeriodo] = useState<"Mensal" | "Trimestral">("Mensal");
  const [periodoSeleccionado, setPeriodoSeleccionado] = useState("Junho");
  const [activeTab, setActiveTab] = useState<"vis" | "eng" | "stories" | "reels">("vis");
  const [logoMockup, setLogoMockup] = useState("magenta_gradient"); // Logo style presets

  // Tab 1: Visibilidade & Crescimento
  const [seguidores, setSeguidores] = useState<number | "">(10000);
  const [alcance, setAlcance] = useState<number | "">(50000);
  const [impressoes, setImpressoes] = useState<number | "">(85000);
  const [visitasPerfil, setVisitasPerfil] = useState<number | "">(1200);
  const [cliquesLink, setCliquesLink] = useState<number | "">(150);
  const [novosSeguidores, setNovosSeguidores] = useState<number | "">(500);
  const [deixaramSeguir, setDeixaramSeguir] = useState<number | "">(100);

  // Tab 2: Engajamento & Feed
  const [likes, setLikes] = useState<number | "">(2500);
  const [comentarios, setComentarios] = useState<number | "">(300);
  const [compartilhamentos, setCompartilhamentos] = useState<number | "">(450);
  const [salvamentos, setSalvamentos] = useState<number | "">(800);

  // Tab 3: Performance Stories
  const [storiesAvancar, setStoriesAvancar] = useState<number | "">(15000);
  const [storiesVoltar, setStoriesVoltar] = useState<number | "">(800);
  const [storiesSaidas, setStoriesSaidas] = useState<number | "">(2500);
  const [storiesRespostas, setStoriesRespostas] = useState<number | "">(85);

  // Tab 4: Performance Reels
  const [reelsPlays, setReelsPlays] = useState<number | "">(120000);
  const [reelsTempoMedio, setReelsTempoMedio] = useState<number | "">(8.5);
  const [reelsRetencao, setReelsRetencao] = useState<number | "">(35.5);

  // Helper safely parsing to number to prevent visual calculations breaking on empty input
  const safeNum = (val: any): number => {
    if (val === "" || val === undefined || val === null || isNaN(Number(val))) return 0;
    return Number(val);
  };

  // -----------------------------------------
  // 2. DYNAMIC BUSINESS LOGIC CALCULATIONS
  // -----------------------------------------
  const totalInteracoes = safeNum(likes) + safeNum(comentarios) + safeNum(salvamentos) + safeNum(compartilhamentos);
  const taxaEngajamento = safeNum(alcance) === 0 ? 0 : (totalInteracoes / safeNum(alcance)) * 100;
  const saldoLiquido = safeNum(novosSeguidores) - safeNum(deixaramSeguir);
  const seguidoresIniciais = safeNum(seguidores) - saldoLiquido;
  const crescimento = seguidoresIniciais <= 0 ? 0 : (saldoLiquido / seguidoresIniciais) * 100;
  const statusCrescimento = saldoLiquido >= 0 ? "Crescimento" : "Retração";

  // Recharts Data source (Sophisticated Dark Platinum tones)
  const chartData = [
    { name: "Curtidas", valor: safeNum(likes), color: "#F4F4F5" },
    { name: "Coment.", valor: safeNum(comentarios), color: "#D4D4D8" },
    { name: "Compartilh.", valor: safeNum(compartilhamentos), color: "#A1A1AA" },
    { name: "Salvam.", valor: safeNum(salvamentos), color: "#52525B" }
  ];

  // Sync reference period lists when switching report types
  useEffect(() => {
    if (tipoPeriodo === "Mensal") {
      setPeriodoSeleccionado("Junho");
    } else {
      setPeriodoSeleccionado("2º Trimestre (Abr-Jun)");
    }
  }, [tipoPeriodo]);

  // -----------------------------------------
  // 4. CLIENT-SIDE PDF GENERATOR (jspdf)
  // -----------------------------------------
  const handleDownloadPDF = () => {
    const doc = new jsPDF("p", "mm", "a4");
    const dataHoje = new Date().toLocaleDateString("pt-BR");

    // Helper method to write text safely mimicking standard latin-1
    const safeText = (txt: string) => {
      // Basic replace for typical characters to avoid FPDF-like symbol issues
      return txt;
    };

    // PAGE 1: HEADER & HERO BANNER (Sophisticated Dark)
    doc.setFillColor(9, 9, 11); // #09090B (Sophisticated Charcoal Black)
    doc.rect(0, 0, 210, 297, "F");
 
    // Geometric accent lines (Metallic Silver style)
    doc.setDrawColor(228, 228, 231); // #E4E4E7 (Platinum Silver)
    doc.setLineWidth(0.5);
    doc.line(15, 15, 195, 15);
    doc.line(15, 282, 195, 282);
 
    // Decorative branding corner accents
    doc.setDrawColor(161, 161, 170); // #A1A1AA (Zinc 400 - Silver Satin)
    doc.line(15, 15, 30, 15);
    doc.line(15, 15, 15, 30);
    doc.line(195, 282, 180, 282);
    doc.line(195, 282, 195, 267);
 
    // Header Meta
    doc.setTextColor(161, 161, 170); // Silver zinc grey
    doc.setFont("Helvetica", "normal");
    doc.setFontSize(10);
    doc.text(safeText(gestor.toUpperCase()), 15, 30);
 
    // Title Block
    doc.setTextColor(255, 255, 255);
    doc.setFont("Helvetica", "bold");
    doc.setFontSize(26);
    doc.text(safeText("INSTAGRAM PERFORMANCE"), 15, 55);
    doc.text(safeText("RELATÓRIO DE METRICAS"), 15, 67);
 
    doc.setTextColor(228, 228, 231); // Platinum silver text
    doc.setFontSize(14);
    doc.setFont("Helvetica", "bold");
    doc.text(safeText(`CLIENTE: ${cliente.toUpperCase()}`), 15, 85);
    doc.text(safeText(`PERÍODO: ${periodoSeleccionado.toUpperCase()} (${tipoPeriodo.toUpperCase()})`), 15, 93);
 
    // Big Circular glassmorphic Badge representation for Engagement Rate
    doc.setFillColor(24, 24, 27); // #18181B (Zinc 900)
    doc.setDrawColor(161, 161, 170); // Silver Satin
    doc.circle(105, 165, 35, "FD");
 
    doc.setTextColor(255, 255, 255);
    doc.setFontSize(11);
    doc.setFont("Helvetica", "normal");
    doc.text(safeText("TAXA DE ENGAJAMENTO"), 105, 153, { align: "center" });
 
    doc.setTextColor(228, 228, 231); // Silver Satin value
    doc.setFontSize(28);
    doc.setFont("Helvetica", "bold");
    doc.text(safeText(`${taxaEngajamento.toFixed(2)}%`), 105, 167, { align: "center" });
 
    doc.setTextColor(161, 161, 170);
    doc.setFontSize(10);
    doc.setFont("Helvetica", "italic");
    doc.text(safeText(`sobre ${alcance.toLocaleString("pt-BR")} contas alcançadas`), 105, 178, { align: "center" });
 
    // Key stats summary at bottom of page 1
    doc.setFillColor(24, 24, 27); // #18181B
    doc.rect(20, 215, 170, 45, "F");
    
    doc.setTextColor(255, 255, 255);
    doc.setFont("Helvetica", "bold");
    doc.setFontSize(12);
    doc.text(safeText("KPIs PRINCIPAIS DO PERÍODO"), 25, 225);
 
    doc.setFont("Helvetica", "normal");
    doc.setFontSize(10);
    doc.text(safeText(`- Total de Seguidores Final: ${seguidores.toLocaleString("pt-BR")}`), 25, 233);
    doc.text(safeText(`- Saldo Líquido de Seguidores: ${saldoLiquido >= 0 ? "+" : ""}${saldoLiquido} (${crescimento.toFixed(2)}% de ${statusCrescimento.toLowerCase()})`), 25, 239);
    doc.text(safeText(`- Alcance Total do Perfil: ${alcance.toLocaleString("pt-BR")} contas`), 25, 245);
    doc.text(safeText(`- Total de Interações (Geral): ${totalInteracoes.toLocaleString("pt-BR")}`), 25, 251);
 
    doc.setFontSize(8);
    doc.setTextColor(113, 113, 122); // Zinc 500
    doc.text(safeText(`Gerado automaticamente via Social Media Pro - ${dataHoje}`), 105, 290, { align: "center" });


    // PAGE 2: METRICS DETAILS & VECTOR CHARTS (White Canvas style for easy printing)
    doc.addPage();
    doc.setFillColor(255, 255, 255);
    doc.rect(0, 0, 210, 297, "F");

    // Header line
    doc.setDrawColor(11, 19, 43);
    doc.setLineWidth(1);
    doc.line(15, 20, 195, 20);

    doc.setTextColor(11, 19, 43);
    doc.setFont("Helvetica", "bold");
    doc.setFontSize(16);
    doc.text(safeText("Detalhamento de Performance do Perfil"), 15, 15);

    // Section 1: Visibilidade & Crescimento
    doc.setFillColor(241, 245, 249); // light background panel
    doc.rect(15, 28, 180, 52, "F");
    
    doc.setTextColor(11, 19, 43);
    doc.setFont("Helvetica", "bold");
    doc.setFontSize(12);
    doc.text(safeText("1. Visibilidade e Crescimento da Base"), 20, 35);

    doc.setFont("Helvetica", "normal");
    doc.setFontSize(10);
    doc.text(safeText(`* Base Inicial: ${seguidoresIniciais.toLocaleString("pt-BR")} seguidores`), 20, 42);
    doc.text(safeText(`* Novos Seguidores: +${novosSeguidores.toLocaleString("pt-BR")} | Deixaram de Seguir: -${deixaramSeguir.toLocaleString("pt-BR")}`), 20, 48);
    doc.text(safeText(`* Variação Líquida: ${saldoLiquido >= 0 ? "+" : ""}${saldoLiquido} seguidores (${statusCrescimento}: ${crescimento.toFixed(2)}%)`), 20, 54);
    doc.text(safeText(`* Métricas de Descoberta: ${impressoes.toLocaleString("pt-BR")} impressões | ${visitasPerfil.toLocaleString("pt-BR")} visitas ao perfil`), 20, 60);
    doc.text(safeText(`* Cliques no link da Bio: ${cliquesLink.toLocaleString("pt-BR")} cliques direcionados`), 20, 66);
    doc.text(safeText(`* Seguidores Finais Atualizados: ${seguidores.toLocaleString("pt-BR")} seguidores ativos`), 20, 72);

    // Section 2: Engajamento
    doc.setFont("Helvetica", "bold");
    doc.setFontSize(12);
    doc.text(safeText("2. Engajamento & Interações (Feed)"), 15, 92);

    doc.setFont("Helvetica", "normal");
    doc.setFontSize(10);
    doc.text(safeText(`O conteúdo publicado gerou um volume acumulado de ${totalInteracoes.toLocaleString("pt-BR")} interações no feed.`), 15, 98);
    doc.text(safeText(`Isso se traduz em uma taxa de engajamento ativa de ${taxaEngajamento.toFixed(2)}% em relação ao alcance único.`), 15, 104);

    // --- Vector Custom Bar Chart inside PDF ---
    // Background card for chart
    doc.setFillColor(248, 250, 252);
    doc.rect(15, 110, 180, 58, "F");
    doc.setDrawColor(226, 232, 240);
    doc.setLineWidth(0.3);
    doc.rect(15, 110, 180, 58, "D");

    const barMetrics = [
      { name: "Curtidas", value: likes },
      { name: "Comentários", value: comentarios },
      { name: "Compartilhamentos", value: compartilhamentos },
      { name: "Salvamentos", value: salvamentos }
    ];

    const maxVal = Math.max(...barMetrics.map(b => b.value)) || 1;
    const chartYStart = 118;

    barMetrics.forEach((m, idx) => {
      const currentY = chartYStart + (idx * 11);
      
      // Label
      doc.setTextColor(51, 65, 85);
      doc.setFont("Helvetica", "bold");
      doc.setFontSize(9);
      doc.text(safeText(m.name), 20, currentY + 5);

      // Bar calculation
      const maxBarWidth = 100;
      const calculatedWidth = (m.value / maxVal) * maxBarWidth;

      // Draw gray shadow bar
      doc.setFillColor(226, 232, 240);
      doc.rect(65, currentY + 1, maxBarWidth, 5, "F");

      // Draw sophisticated charcoal fill bar
      doc.setFillColor(39, 39, 42);
      doc.rect(65, currentY + 1, Math.max(calculatedWidth, 1.5), 5, "F");

      // Value label
      doc.setTextColor(11, 19, 43);
      doc.setFont("Helvetica", "bold");
      doc.text(safeText(m.value.toLocaleString("pt-BR")), 170, currentY + 5);
    });

    // Section 3: Stories & Reels
    doc.setFont("Helvetica", "bold");
    doc.setFontSize(12);
    doc.text(safeText("3. Formatos Dinâmicos (Stories & Reels)"), 15, 182);

    // Stories Block
    doc.setFillColor(241, 245, 249);
    doc.rect(15, 188, 86, 75, "F");
    doc.setTextColor(11, 19, 43);
    doc.setFont("Helvetica", "bold");
    doc.setFontSize(11);
    doc.text(safeText("Desempenho nos Stories"), 20, 196);
    
    doc.setFont("Helvetica", "normal");
    doc.setFontSize(9.5);
    doc.text(safeText(`* Toques para Avançar: ${storiesAvancar.toLocaleString("pt-BR")}`), 20, 205);
    doc.text(safeText(`* Toques para Voltar: ${storiesVoltar.toLocaleString("pt-BR")}`), 20, 214);
    doc.text(safeText(`  (Retenção/Interesse Alto)`), 20, 220);
    doc.text(safeText(`* Saídas de Stories: ${storiesSaidas.toLocaleString("pt-BR")}`), 20, 229);
    doc.text(safeText(`* Respostas via DM: ${storiesRespostas.toLocaleString("pt-BR")} msgs`), 20, 238);
    doc.text(safeText(`  (Conversas de proximidade)`), 20, 244);

    // Reels Block
    doc.setFillColor(241, 245, 249);
    doc.rect(109, 188, 86, 75, "F");
    doc.setTextColor(11, 19, 43);
    doc.setFont("Helvetica", "bold");
    doc.setFontSize(11);
    doc.text(safeText("Desempenho no Reels"), 114, 196);
    
    doc.setFont("Helvetica", "normal");
    doc.setFontSize(9.5);
    doc.text(safeText(`* Visualizações (Plays):`), 114, 205);
    doc.setFont("Helvetica", "bold");
    doc.text(safeText(`  ${reelsPlays.toLocaleString("pt-BR")} visualizações`), 114, 211);
    doc.setFont("Helvetica", "normal");
    doc.text(safeText(`* Tempo Médio Assistido:`), 114, 220);
    doc.setFont("Helvetica", "bold");
    doc.text(safeText(`  ${reelsTempoMedio.toFixed(1)} segundos`), 114, 226);
    doc.setFont("Helvetica", "normal");
    doc.text(safeText(`* Retenção Média de Público:`), 114, 235);
    doc.setFont("Helvetica", "bold");
    doc.text(safeText(`  ${reelsRetencao.toFixed(1)}% de retenção`), 114, 241);

    // Summary Notes
    doc.setDrawColor(226, 232, 240);
    doc.line(15, 271, 195, 271);
    doc.setTextColor(100, 116, 139);
    doc.setFont("Helvetica", "italic");
    doc.setFontSize(8.5);
    doc.text(safeText(`Relatório de uso de marca sob responsabilidade técnica de ${gestor}. Todos os direitos reservados.`), 105, 278, { align: "center" });
    doc.text(safeText(`Gerado por Social Media Pro em ${dataHoje}`), 105, 284, { align: "center" });

    // Save PDF
    doc.save(`Relatorio_Instagram_${cliente.replace(/\s+/g, "_")}.pdf`);
  };



  return (
    <div className="min-h-screen bg-[#09090B] text-[#F4F4F5] font-sans antialiased selection:bg-zinc-800 selection:text-white pb-12" id="app_root">
      
      {/* -----------------------------------------
          HEADER BAR
         ----------------------------------------- */}
      <header className="border-b border-zinc-800 bg-[#09090B]/80 backdrop-blur-md sticky top-0 z-50 transition-all px-4 lg:px-8 py-4" id="main_header">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
          
          <div className="flex items-center gap-3">
            <div className="p-2 bg-gradient-to-br from-zinc-700 to-zinc-900 rounded-xl shadow-lg border border-white/10 flex items-center justify-center">
              <Instagram className="w-6 h-6 text-white" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h1 className="font-display font-bold text-xl tracking-tight text-white">Social Media Pro</h1>
                <span className="text-[10px] uppercase font-mono px-2 py-0.5 rounded-full bg-zinc-800 text-zinc-300 border border-zinc-700">Streamlit UI-Kit</span>
              </div>
              <p className="text-xs text-zinc-400">Estética de Alto Padrão • Sophisticated Dark & Platinado</p>
            </div>
          </div>

          <div className="flex items-center gap-3 w-full sm:w-auto justify-end">
            <button 
              onClick={handleDownloadPDF}
              className="flex items-center justify-center gap-2 bg-gradient-to-r from-zinc-900 to-zinc-800 hover:from-white hover:to-white hover:text-black text-white font-semibold text-xs sm:text-sm px-5 py-2.5 rounded-xl border border-zinc-700 hover:border-white shadow-md hover:shadow-white/5 hover:-translate-y-0.5 transition-all cursor-pointer duration-300"
              id="export_pdf_top"
            >
              <Download className="w-4 h-4" />
              <span>Baixar Relatório PDF</span>
            </button>
          </div>

        </div>
      </header>

      {/* -----------------------------------------
          MAIN CONTAINER
         ----------------------------------------- */}
      <main className="max-w-7xl mx-auto px-4 lg:px-8 pt-6 sm:pt-8" id="main_content">
        
        {/* Welcome Section */}
        <div className="mb-6 sm:mb-8" id="welcome_section">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 bg-gradient-to-r from-[#121214] to-[#18181B]/40 p-6 rounded-2xl border border-zinc-800">
            <div>
              <span className="text-xs font-semibold text-zinc-400 uppercase tracking-wider block mb-1">Métricas Prontas & Estruturadas</span>
              <h2 className="text-2xl sm:text-3xl font-display font-extrabold text-white tracking-tight">Gerador de Insights Premium</h2>
              <p className="text-sm text-zinc-400 mt-1 max-w-2xl">
                Preencha os dados abaixo organizados sob uma menor carga cognitiva. Veja as alterações em tempo real no dashboard e copie o código Streamlit pronto para o seu arquivo local!
              </p>
            </div>
            
            <div className="flex items-center gap-3 shrink-0 bg-zinc-950/80 px-4 py-3 rounded-xl border border-zinc-800">
              <Clock className="w-4 h-4 text-zinc-400" />
              <div className="text-xs">
                <span className="text-zinc-500 block text-[9px] uppercase tracking-widest">PERÍODO SELECIONADO</span>
                <span className="font-bold text-white text-sm">{periodoSeleccionado}</span>
              </div>
            </div>
          </div>
        </div>

        {/* Responsive Layout Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-8 items-start" id="app_grid">
          
          {/* =========================================
              SIDEBAR CONTROLS (Col-span 4)
             ========================================= */}
          <section className="lg:col-span-4 flex flex-col gap-6" id="sidebar_controls">
            
            <div className="bg-[#121214] rounded-2xl p-6 border border-zinc-800 shadow-xl relative overflow-hidden">
              {/* Silver Metallic Sheen Accent */}
              <div className="absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-transparent via-zinc-600 to-transparent opacity-65"></div>
              
              <div className="flex items-center gap-2 pb-4 mb-6 border-b border-zinc-800">
                <Briefcase className="w-5 h-5 text-zinc-400" />
                <h3 className="font-display font-bold text-base text-white">Configurações do Cliente</h3>
              </div>

              {/* Form Controls */}
              <div className="space-y-4">
                
                {/* 1. Logo Select Mockup */}
                <div>
                  <label className="block text-xs font-semibold text-zinc-400 uppercase tracking-wider mb-2">
                    1. Identidade Visual (Logo)
                  </label>
                  <div className="grid grid-cols-4 gap-2">
                    {[
                      { id: "magenta_gradient", label: "Mage", style: "bg-gradient-to-tr from-pink-500 to-violet-600" },
                      { id: "silver_gradient", label: "Silver", style: "bg-gradient-to-tr from-slate-400 to-slate-200 border border-slate-300" },
                      { id: "emerald_gradient", label: "Lux", style: "bg-gradient-to-tr from-emerald-500 to-teal-700" },
                      { id: "social_agency", label: "Social", style: "bg-gradient-to-tr from-cyan-500 to-blue-600" }
                    ].map((logo) => (
                      <button
                        key={logo.id}
                        onClick={() => setLogoMockup(logo.id)}
                        className={`p-2 rounded-xl text-[10px] font-semibold transition-all duration-300 text-center flex flex-col items-center gap-1.5 cursor-pointer ${
                          logoMockup === logo.id 
                            ? "bg-zinc-800 text-white border-2 border-white ring-2 ring-zinc-500/40 shadow-md" 
                            : "bg-zinc-900/80 text-zinc-400 border border-zinc-800 hover:border-zinc-700"
                        }`}
                      >
                        <div className={`w-6 h-6 rounded-full ${logo.style}`} />
                        <span>{logo.label}</span>
                      </button>
                    ))}
                  </div>
                </div>

                {/* 2. Client Input */}
                <div>
                  <label className="block text-xs font-semibold text-zinc-400 uppercase tracking-wider mb-1.5">
                    Nome do Cliente / Marca
                  </label>
                  <div className="relative">
                    <User className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-zinc-500" />
                    <input
                      type="text"
                      value={cliente}
                      onChange={(e) => setCliente(e.target.value)}
                      className="w-full bg-[#18181B] border border-zinc-800 focus:border-zinc-500 focus:ring-1 focus:ring-zinc-500 rounded-xl py-2.5 pl-10 pr-4 text-sm text-white font-medium outline-none transition-all"
                      placeholder="Ex: Patrícia Gavazza"
                    />
                  </div>
                </div>

                {/* 3. Social Media/Agency Input */}
                <div>
                  <label className="block text-xs font-semibold text-zinc-400 uppercase tracking-wider mb-1.5">
                    Agência ou Social Media
                  </label>
                  <div className="relative">
                    <Briefcase className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-zinc-500" />
                    <input
                      type="text"
                      value={gestor}
                      onChange={(e) => setGestor(e.target.value)}
                      className="w-full bg-[#18181B] border border-zinc-800 focus:border-zinc-500 focus:ring-1 focus:ring-zinc-500 rounded-xl py-2.5 pl-10 pr-4 text-sm text-white font-medium outline-none transition-all"
                      placeholder="Ex: MAGE Comunicação"
                    />
                  </div>
                </div>

                {/* 4. Report Type (Mensal / Trimestral) */}
                <div>
                  <label className="block text-xs font-semibold text-zinc-400 uppercase tracking-wider mb-2">
                    Tipo de Período
                  </label>
                  <div className="grid grid-cols-2 gap-2 p-1 bg-[#09090B] rounded-xl border border-zinc-800">
                    {[
                      { id: "Mensal", label: "Mês" },
                      { id: "Trimestral", label: "Trimestre" }
                    ].map((p) => (
                      <button
                        key={p.id}
                        onClick={() => setTipoPeriodo(p.id as "Mensal" | "Trimestral")}
                        className={`py-2 rounded-lg text-xs font-bold transition-all duration-300 cursor-pointer ${
                          tipoPeriodo === p.id 
                            ? "bg-zinc-800 text-white shadow-md border border-zinc-700" 
                            : "text-zinc-400 hover:text-white"
                        }`}
                      >
                        {p.label}
                      </button>
                    ))}
                  </div>
                </div>

                {/* 5. Period Select */}
                <div>
                  <label className="block text-xs font-semibold text-zinc-400 uppercase tracking-wider mb-1.5">
                    Referência de Tempo
                  </label>
                  <div className="relative">
                    <Calendar className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-zinc-500" />
                    <select
                      value={periodoSeleccionado}
                      onChange={(e) => setPeriodoSeleccionado(e.target.value)}
                      className="w-full bg-[#18181B] border border-zinc-800 focus:border-zinc-500 focus:ring-1 focus:ring-zinc-500 rounded-xl py-2.5 pl-10 pr-4 text-sm text-white font-medium outline-none transition-all appearance-none cursor-pointer"
                    >
                      {tipoPeriodo === "Mensal" ? (
                        ["Janeiro", "Fevereiro", "Março", "Abril", "Maio", "Junho", "Julho", "Agosto", "Setembro", "Outubro", "Novembro", "Dezembro"].map(m => (
                          <option key={m} value={m} className="bg-[#18181B] text-white">{m}</option>
                        ))
                      ) : (
                        ["1º Trimestre (Jan-Mar)", "2º Trimestre (Abr-Jun)", "3º Trimestre (Jul-Set)", "4º Trimestre (Out-Dez)"].map(q => (
                          <option key={q} value={q} className="bg-[#18181B] text-white">{q}</option>
                        ))
                      )}
                    </select>
                  </div>
                </div>

              </div>
            </div>

            {/* Simulated Live PDF Preview Card */}
            <div className="bg-gradient-to-br from-[#18181B] to-[#09090B] rounded-2xl p-6 border border-zinc-800 shadow-lg relative overflow-hidden hidden lg:block">
              <div className="flex items-center gap-2 mb-3">
                <Sparkles className="w-4 h-4 text-zinc-400" />
                <h4 className="text-xs font-bold uppercase tracking-widest text-zinc-400">Template do PDF Ativo</h4>
              </div>
              <div className="border border-zinc-800 rounded-lg p-4 bg-zinc-900/50 relative">
                <div className="flex items-center justify-between mb-4 pb-2 border-b border-zinc-800 text-[10px] text-zinc-500">
                  <span className="font-mono">{gestor.substring(0, 15)}...</span>
                  <span>PDF A4 • 2 Págs</span>
                </div>
                <div className="space-y-2 text-[10px] text-zinc-300">
                  <div className="font-bold text-white text-xs mb-1">Relatório Completo de Performance</div>
                  <div>Cliente: {cliente}</div>
                  <div>Base Atualizada: <span className="font-mono text-white font-semibold">{seguidores.toLocaleString("pt-BR")}</span></div>
                  <div>Engajamento: <span className="font-mono text-zinc-300 font-semibold">{taxaEngajamento.toFixed(2)}%</span></div>
                  <div>Variação Base: <span className="font-mono text-white font-semibold">{saldoLiquido >= 0 ? "+" : ""}{saldoLiquido}</span></div>
                </div>
                
                {/* Visual Accent bar chart mimic inside preview */}
                <div className="mt-4 flex items-end gap-1 h-12 pt-2 border-t border-zinc-800 justify-around">
                  <div className="w-5 bg-zinc-700 rounded-t-sm" style={{ height: "70%" }}></div>
                  <div className="w-5 bg-zinc-500 rounded-t-sm" style={{ height: "45%" }}></div>
                  <div className="w-5 bg-zinc-400 rounded-t-sm" style={{ height: "55%" }}></div>
                  <div className="w-5 bg-zinc-300 rounded-t-sm" style={{ height: "80%" }}></div>
                </div>
              </div>
              
              <button 
                onClick={handleDownloadPDF}
                className="w-full mt-4 flex items-center justify-center gap-2 py-3 bg-zinc-800/40 hover:bg-white hover:text-black border border-zinc-700 hover:border-white text-zinc-300 font-bold text-xs uppercase tracking-wider rounded-xl cursor-pointer transition-all duration-300 shadow-md"
              >
                <Download className="w-4 h-4" />
                <span>Testar Download Real</span>
              </button>
            </div>

          </section>

          {/* =========================================
              MAIN INTERACTIVE AREA & FORM (Col-span 8)
             ========================================= */}
          <section className="lg:col-span-8 flex flex-col gap-6" id="main_controls_section">
            
            {/* -----------------------------------------
                TABS BAR (Premium Custom Styling)
               ----------------------------------------- */}
            <nav className="flex flex-wrap gap-2 p-1.5 bg-[#121214]/90 backdrop-blur rounded-2xl border border-zinc-800 shadow-md overflow-x-auto" id="dashboard_tabs">
              {[
                { id: "vis", label: "👁️ Base & Descoberta" },
                { id: "eng", label: "❤️ Engajamento (Feed)" },
                { id: "stories", label: "📱 Stories" },
                { id: "reels", label: "🎬 Reels" }
              ].map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id as any)}
                  className={`px-4 py-3 rounded-xl text-xs sm:text-sm font-bold transition-all duration-300 whitespace-nowrap cursor-pointer flex-1 text-center ${
                    activeTab === tab.id
                      ? "bg-zinc-800 text-white shadow-md border border-zinc-700"
                      : "text-zinc-400 hover:text-white hover:bg-zinc-800/40"
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </nav>
 
            {/* -----------------------------------------
                TAB CONTENT PANELS
               ----------------------------------------- */}
            <div className="bg-zinc-900/40 rounded-2xl p-6 border border-zinc-800 backdrop-blur-sm shadow-xl" id="tab_panel_content">
              
              {/* TAB 1: VISIBILIDADE */}
              {activeTab === "vis" && (
                <div className="space-y-5 animate-fadeIn">
                  <div className="flex items-center justify-between">
                    <div>
                      <h3 className="font-display font-bold text-lg text-white">Métricas de Descoberta e Base</h3>
                      <p className="text-xs text-zinc-400">Totalizadores de seguidores, visualizações e tráfego direcionado</p>
                    </div>
                    <Eye className="w-5 h-5 text-zinc-400" />
                  </div>
 
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    
                    <div className="bg-zinc-950/60 p-4 rounded-xl border border-zinc-900">
                      <label className="block text-xs font-bold text-zinc-300 uppercase tracking-wide mb-2">Total de Seguidores (Final)</label>
                      <input 
                        type="number" 
                        value={seguidores} 
                        onChange={(e) => setSeguidores(e.target.value === "" ? "" : Number(e.target.value))}
                        className="w-full bg-zinc-900 border border-zinc-800 focus:border-zinc-500 rounded-lg p-2 text-sm text-white font-mono outline-none transition-all"
                      />
                      <span className="text-[10px] text-slate-400 block mt-1">Sua base ativa atual ao término do período.</span>
                    </div>

                    <div className="bg-zinc-950/60 p-4 rounded-xl border border-zinc-900">
                      <label className="block text-xs font-bold text-zinc-300 uppercase tracking-wide mb-2">Contas Alcançadas (Alcance)</label>
                      <input 
                        type="number" 
                        value={alcance} 
                        onChange={(e) => setAlcance(e.target.value === "" ? "" : Number(e.target.value))}
                        className="w-full bg-zinc-900 border border-zinc-800 focus:border-zinc-500 rounded-lg p-2 text-sm text-white font-mono outline-none transition-all"
                      />
                      <span className="text-[10px] text-slate-400 block mt-1">Contas únicas que visualizaram qualquer postagem.</span>
                    </div>

                    <div className="bg-zinc-950/60 p-4 rounded-xl border border-zinc-900">
                      <label className="block text-xs font-bold text-zinc-300 uppercase tracking-wide mb-2">Impressões Totais</label>
                      <input 
                        type="number" 
                        value={impressoes} 
                        onChange={(e) => setImpressoes(e.target.value === "" ? "" : Number(e.target.value))}
                        className="w-full bg-zinc-900 border border-zinc-800 focus:border-zinc-500 rounded-lg p-2 text-sm text-white font-mono outline-none transition-all"
                      />
                      <span className="text-[10px] text-slate-400 block mt-1">Número de vezes que as publicações foram exibidas na tela.</span>
                    </div>

                    <div className="bg-zinc-950/60 p-4 rounded-xl border border-zinc-900">
                      <label className="block text-xs font-bold text-zinc-300 uppercase tracking-wide mb-2">Visitas ao Perfil</label>
                      <input 
                        type="number" 
                        value={visitasPerfil} 
                        onChange={(e) => setVisitasPerfil(e.target.value === "" ? "" : Number(e.target.value))}
                        className="w-full bg-zinc-900 border border-zinc-800 focus:border-zinc-500 rounded-lg p-2 text-sm text-white font-mono outline-none transition-all"
                      />
                      <span className="text-[10px] text-slate-400 block mt-1">Acessos à página principal do seu Instagram.</span>
                    </div>

                    <div className="bg-zinc-950/60 p-4 rounded-xl border border-zinc-900 md:col-span-2">
                      <label className="block text-xs font-bold text-zinc-300 uppercase tracking-wide mb-2">Cliques no Link da Bio</label>
                      <input 
                        type="number" 
                        value={cliquesLink} 
                        onChange={(e) => setCliquesLink(e.target.value === "" ? "" : Number(e.target.value))}
                        className="w-full bg-zinc-900 border border-zinc-800 focus:border-zinc-500 rounded-lg p-2 text-sm text-white font-mono outline-none transition-all"
                      />
                      <span className="text-[10px] text-slate-400 block mt-1">Cliques no seu Linktree, Website ou WhatsApp da Bio.</span>
                    </div>

                  </div>

                  {/* Segment: Seguidores Flow in Expander styled box */}
                  <div className="border border-zinc-800 rounded-xl overflow-hidden bg-zinc-950/30">
                    <div className="bg-zinc-900 px-4 py-3 border-b border-zinc-800 flex justify-between items-center text-xs font-bold">
                      <span className="text-zinc-200">📊 FLUXO DETALHADO DE SEGUIDORES (Saldos & Taxas)</span>
                    </div>
                    <div className="p-4 grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-xs font-medium text-zinc-400 mb-1">Novos Seguidores (+)</label>
                        <input 
                          type="number" 
                          value={novosSeguidores} 
                          onChange={(e) => setNovosSeguidores(e.target.value === "" ? "" : Number(e.target.value))}
                          className="w-full bg-zinc-900 border border-zinc-800 focus:border-zinc-500 rounded-lg p-2 text-sm text-white font-mono outline-none transition-all"
                        />
                      </div>
                      <div>
                        <label className="block text-xs font-medium text-zinc-400 mb-1">Deixaram de Seguir (-)</label>
                        <input 
                          type="number" 
                          value={deixaramSeguir} 
                          onChange={(e) => setDeixaramSeguir(e.target.value === "" ? "" : Number(e.target.value))}
                          className="w-full bg-zinc-900 border border-zinc-800 focus:border-zinc-500 rounded-lg p-2 text-sm text-white font-mono outline-none transition-all"
                        />
                      </div>
                    </div>
                  </div>

                </div>
              )}

               {/* TAB 2: ENGAJAMENTO */}
              {activeTab === "eng" && (
                <div className="space-y-5 animate-fadeIn">
                  <div className="flex items-center justify-between">
                    <div>
                      <h3 className="font-display font-bold text-lg text-white">Métricas de Engajamento e Reatividade</h3>
                      <p className="text-xs text-slate-400">Dados quantitativos das interações diretas no Feed</p>
                    </div>
                    <Heart className="w-5 h-5 text-red-500" />
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    
                    <div className="bg-zinc-950/60 p-4 rounded-xl border border-zinc-900">
                      <div className="flex items-center gap-2 mb-2">
                        <Heart className="w-3.5 h-3.5 text-zinc-400" />
                        <label className="block text-xs font-bold text-zinc-300 uppercase tracking-wide">Curtidas Totais</label>
                      </div>
                      <input 
                        type="number" 
                        value={likes} 
                        onChange={(e) => setLikes(e.target.value === "" ? "" : Number(e.target.value))}
                        className="w-full bg-zinc-900 border border-zinc-800 focus:border-zinc-500 rounded-lg p-2 text-sm text-white font-mono outline-none transition-all"
                      />
                    </div>

                    <div className="bg-zinc-950/60 p-4 rounded-xl border border-zinc-900">
                      <div className="flex items-center gap-2 mb-2">
                        <MessageSquare className="w-3.5 h-3.5 text-zinc-400" />
                        <label className="block text-xs font-bold text-zinc-300 uppercase tracking-wide">Comentários Totais</label>
                      </div>
                      <input 
                        type="number" 
                        value={comentarios} 
                        onChange={(e) => setComentarios(e.target.value === "" ? "" : Number(e.target.value))}
                        className="w-full bg-zinc-900 border border-zinc-800 focus:border-zinc-500 rounded-lg p-2 text-sm text-white font-mono outline-none transition-all"
                      />
                    </div>

                    <div className="bg-zinc-950/60 p-4 rounded-xl border border-zinc-900">
                      <div className="flex items-center gap-2 mb-2">
                        <Share2 className="w-3.5 h-3.5 text-zinc-400" />
                        <label className="block text-xs font-bold text-zinc-300 uppercase tracking-wide">Compartilhamentos</label>
                      </div>
                      <input 
                        type="number" 
                        value={compartilhamentos} 
                        onChange={(e) => setCompartilhamentos(e.target.value === "" ? "" : Number(e.target.value))}
                        className="w-full bg-zinc-900 border border-zinc-800 focus:border-zinc-500 rounded-lg p-2 text-sm text-white font-mono outline-none transition-all"
                      />
                    </div>

                    <div className="bg-zinc-950/60 p-4 rounded-xl border border-zinc-900">
                      <div className="flex items-center gap-2 mb-2">
                        <Bookmark className="w-3.5 h-3.5 text-zinc-400" />
                        <label className="block text-xs font-bold text-zinc-300 uppercase tracking-wide">Salvamentos Totais</label>
                      </div>
                      <input 
                        type="number" 
                        value={salvamentos} 
                        onChange={(e) => setSalvamentos(e.target.value === "" ? "" : Number(e.target.value))}
                        className="w-full bg-zinc-900 border border-zinc-800 focus:border-zinc-500 rounded-lg p-2 text-sm text-white font-mono outline-none transition-all"
                      />
                    </div>

                  </div>

                  <div className="p-4 bg-zinc-800/10 border border-zinc-800 rounded-xl text-xs text-slate-300 flex items-start gap-2.5">
                    <Info className="w-4 h-4 text-zinc-400 shrink-0 mt-0.5" />
                    <div>
                      <span className="font-bold text-white block mb-0.5">Fórmula de Engajamento por Alcance:</span>
                      Taxa de Engajamento = (Curtidas + Comentários + Compartilhamentos + Salvamentos) / Alcance Único. Este cálculo é considerado o mais fidedigno para avaliar relevância real perante o público conquistado.
                    </div>
                  </div>

                </div>
              )}

              {/* TAB 3: STORIES */}
              {activeTab === "stories" && (
                <div className="space-y-5 animate-fadeIn">
                  <div className="flex items-center justify-between">
                    <div>
                      <h3 className="font-display font-bold text-lg text-white">Métricas de Histórias e Proximidade</h3>
                      <p className="text-xs text-zinc-400">Sinais de retenção de público, abandono e conversão de DMs</p>
                    </div>
                    <Instagram className="w-5 h-5 text-zinc-400" />
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    
                    <div className="bg-zinc-950/60 p-4 rounded-xl border border-zinc-900">
                      <label className="block text-xs font-bold text-zinc-300 uppercase tracking-wide mb-2">Toques para Avançar (Acelerações)</label>
                      <input 
                        type="number" 
                        value={storiesAvancar} 
                        onChange={(e) => setStoriesAvancar(e.target.value === "" ? "" : Number(e.target.value))}
                        className="w-full bg-zinc-900 border border-zinc-800 focus:border-zinc-500 rounded-lg p-2 text-sm text-white font-mono outline-none transition-all"
                      />
                    </div>

                    <div className="bg-zinc-950/60 p-4 rounded-xl border border-zinc-900">
                      <label className="block text-xs font-bold text-zinc-300 uppercase tracking-wide mb-2">Toques para Voltar (Interesse)</label>
                      <input 
                        type="number" 
                        value={storiesVoltar} 
                        onChange={(e) => setStoriesVoltar(e.target.value === "" ? "" : Number(e.target.value))}
                        className="w-full bg-zinc-900 border border-zinc-800 focus:border-zinc-500 rounded-lg p-2 text-sm text-white font-mono outline-none transition-all"
                      />
                    </div>

                    <div className="bg-zinc-950/60 p-4 rounded-xl border border-zinc-900">
                      <label className="block text-xs font-bold text-zinc-300 uppercase tracking-wide mb-2">Saídas de Stories (Abandonos)</label>
                      <input 
                        type="number" 
                        value={storiesSaidas} 
                        onChange={(e) => setStoriesSaidas(e.target.value === "" ? "" : Number(e.target.value))}
                        className="w-full bg-zinc-900 border border-zinc-800 focus:border-zinc-500 rounded-lg p-2 text-sm text-white font-mono outline-none transition-all"
                      />
                    </div>

                    <div className="bg-zinc-950/60 p-4 rounded-xl border border-zinc-900">
                      <label className="block text-xs font-bold text-zinc-300 uppercase tracking-wide mb-2">Respostas via DM</label>
                      <input 
                        type="number" 
                        value={storiesRespostas} 
                        onChange={(e) => setStoriesRespostas(e.target.value === "" ? "" : Number(e.target.value))}
                        className="w-full bg-zinc-900 border border-zinc-800 focus:border-zinc-500 rounded-lg p-2 text-sm text-white font-mono outline-none transition-all"
                      />
                    </div>

                  </div>
                </div>
              )}

              {/* TAB 4: REELS */}
              {activeTab === "reels" && (
                <div className="space-y-5 animate-fadeIn">
                  <div className="flex items-center justify-between">
                    <div>
                      <h3 className="font-display font-bold text-lg text-white">Métricas de Alcance do Reels</h3>
                      <p className="text-xs text-zinc-400">Totalizadores de visualizações e retenção média de público</p>
                    </div>
                    <Tv className="w-5 h-5 text-zinc-400" />
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    
                    <div className="bg-zinc-950/60 p-4 rounded-xl border border-zinc-900 md:col-span-1">
                      <label className="block text-xs font-bold text-zinc-300 uppercase tracking-wide mb-2">Total de Plays (Views)</label>
                      <input 
                        type="number" 
                        value={reelsPlays} 
                        onChange={(e) => setReelsPlays(e.target.value === "" ? "" : Number(e.target.value))}
                        className="w-full bg-zinc-900 border border-zinc-800 focus:border-zinc-500 rounded-lg p-2 text-sm text-white font-mono outline-none transition-all"
                      />
                    </div>

                    <div className="bg-zinc-950/60 p-4 rounded-xl border border-zinc-900">
                      <label className="block text-xs font-bold text-zinc-300 uppercase tracking-wide mb-2">Tempo Médio Assistido (Segs)</label>
                      <input 
                        type="number" 
                        step="0.1"
                        value={reelsTempoMedio} 
                        onChange={(e) => setReelsTempoMedio(e.target.value === "" ? "" : Number(e.target.value))}
                        className="w-full bg-zinc-900 border border-zinc-800 focus:border-zinc-500 rounded-lg p-2 text-sm text-white font-mono outline-none transition-all"
                      />
                    </div>

                    <div className="bg-zinc-950/60 p-4 rounded-xl border border-zinc-900">
                      <label className="block text-xs font-bold text-zinc-300 uppercase tracking-wide mb-2">Retenção Média (%)</label>
                      <input 
                        type="number" 
                        step="0.1"
                        value={reelsRetencao} 
                        onChange={(e) => setReelsRetencao(e.target.value === "" ? "" : Number(e.target.value))}
                        className="w-full bg-zinc-900 border border-zinc-800 focus:border-zinc-500 rounded-lg p-2 text-sm text-white font-mono outline-none transition-all"
                      />
                    </div>

                  </div>
                </div>
              )}



            </div>

            {/* -----------------------------------------
                KPI METRIC CARDS FLUTUANTES (Real-time calculation results)
               ----------------------------------------- */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4" id="kpi_cards_summary">
              
              {/* Card 1: Total Interações */}
              <div className="bg-gradient-to-br from-zinc-900 to-zinc-950 p-5 rounded-2xl border border-zinc-800 hover:border-zinc-700 shadow-lg hover:-translate-y-1 hover:shadow-2xl transition-all duration-300 relative group">
                <div className="absolute top-3 right-3 text-zinc-500 group-hover:text-zinc-300 transition-colors">
                  <Heart className="w-3.5 h-3.5" />
                </div>
                <span className="text-[10px] text-zinc-400 font-semibold uppercase tracking-wider block mb-1">Interações Feed</span>
                <span className="text-2xl sm:text-3xl font-display font-extrabold text-white block tracking-tight font-mono">
                  {totalInteracoes.toLocaleString("pt-BR")}
                </span>
                <span className="text-[9px] text-zinc-500 block mt-1.5">Volume total de cliques de reatividade</span>
              </div>

              {/* Card 2: Taxa de Engajamento */}
              <div className="bg-gradient-to-br from-zinc-900 to-zinc-950 p-5 rounded-2xl border border-zinc-800 hover:border-zinc-700 shadow-lg hover:-translate-y-1 hover:shadow-2xl transition-all duration-300 relative group">
                <div className="absolute top-3 right-3 text-zinc-400">
                  <TrendingUp className="w-3.5 h-3.5" />
                </div>
                <span className="text-[10px] text-zinc-400 font-semibold uppercase tracking-wider block mb-1">Engajamento</span>
                <span className="text-2xl sm:text-3xl font-display font-extrabold text-white block tracking-tight font-mono">
                  {taxaEngajamento.toFixed(2)}%
                </span>
                <span className="text-[9px] text-zinc-500 block mt-1.5">Engajamento real sobre o Alcance</span>
              </div>

              {/* Card 3: Alcance Único */}
              <div className="bg-gradient-to-br from-zinc-900 to-zinc-950 p-5 rounded-2xl border border-zinc-800 hover:border-zinc-700 shadow-lg hover:-translate-y-1 hover:shadow-2xl transition-all duration-300 relative group">
                <div className="absolute top-3 right-3 text-zinc-500 group-hover:text-zinc-300 transition-colors">
                  <Eye className="w-3.5 h-3.5" />
                </div>
                <span className="text-[10px] text-zinc-400 font-semibold uppercase tracking-wider block mb-1">Contas Alcançadas</span>
                <span className="text-2xl sm:text-3xl font-display font-extrabold text-white block tracking-tight font-mono">
                  {alcance.toLocaleString("pt-BR")}
                </span>
                <span className="text-[9px] text-zinc-500 block mt-1.5">Alcance único de descobertas</span>
              </div>

              {/* Card 4: Saldo Seguidores */}
              <div className="bg-gradient-to-br from-zinc-900 to-zinc-950 p-5 rounded-2xl border border-zinc-800 hover:border-zinc-700 shadow-lg hover:-translate-y-1 hover:shadow-2xl transition-all duration-300 relative group">
                <div className={`absolute top-3 right-3 font-mono font-bold text-[10px] px-1.5 py-0.5 rounded bg-zinc-800 text-zinc-300`}>
                  {crescimento.toFixed(1)}%
                </div>
                <span className="text-[10px] text-zinc-400 font-semibold uppercase tracking-wider block mb-1">Saldo ({statusCrescimento})</span>
                <span className={`text-2xl sm:text-3xl font-display font-extrabold block tracking-tight font-mono ${
                  saldoLiquido >= 0 ? "text-zinc-200" : "text-zinc-400"
                }`}>
                  {saldoLiquido >= 0 ? `+${saldoLiquido}` : saldoLiquido}
                </span>
                <span className="text-[9px] text-zinc-500 block mt-1.5">Diferença novos x saídas</span>
              </div>

            </div>

            {/* -----------------------------------------
                LOWER BLOCK: INTERACTIONS BAR CHART & EXECUTIVE SUMMARY
               ----------------------------------------- */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-stretch" id="lower_summary_block">
              
              {/* Recharts interaction detail display */}
              <div className="bg-zinc-900/30 p-5 rounded-2xl border border-zinc-800 flex flex-col justify-between">
                <div>
                  <h4 className="font-display font-bold text-sm text-white mb-1.5">Detalhamento Gráfico de Interações</h4>
                  <p className="text-xs text-zinc-400 mb-4">Divisão visual das interações no feed</p>
                </div>

                <div className="h-44 w-full">
                  <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={chartData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                      <XAxis 
                        dataKey="name" 
                        stroke="#71717A" 
                        fontSize={9} 
                        tickLine={false} 
                        axisLine={false}
                      />
                      <YAxis 
                        stroke="#71717A" 
                        fontSize={9} 
                        tickLine={false} 
                        axisLine={false}
                      />
                      <Tooltip 
                        contentStyle={{ 
                          backgroundColor: "#09090B", 
                          borderColor: "rgba(255, 255, 255, 0.08)",
                          borderRadius: "10px",
                          color: "#fff",
                          fontSize: "11px"
                        }}
                      />
                      <Bar dataKey="valor" radius={[6, 6, 0, 0]}>
                        {chartData.map((entry, index) => (
                          <Cell key={`cell-${index}`} fill={entry.color} />
                        ))}
                      </Bar>
                    </BarChart>
                  </ResponsiveContainer>
                </div>
              </div>

              {/* Dynamic Executive Summary Box */}
              <div className="bg-gradient-to-br from-zinc-900/50 to-zinc-950/30 p-5 rounded-2xl border border-zinc-800 flex flex-col justify-between">
                <div>
                  <div className="flex items-center gap-2 mb-2">
                    <span className="w-2.5 h-2.5 rounded-full bg-zinc-400" />
                    <h4 className="font-display font-bold text-sm text-white">Resumo Executivo Dinâmico</h4>
                  </div>
                  <div className="text-xs text-zinc-300 space-y-2 leading-relaxed">
                    <p>
                      O perfil do cliente <strong className="text-white">{cliente}</strong> encerrou o período referencial de <strong className="text-white">{periodoSeleccionado}</strong> com uma base atualizada de <strong className="text-white">{seguidores.toLocaleString("pt-BR")} seguidores</strong>.
                    </p>
                    <p>
                      Com <strong className="text-white">{alcance.toLocaleString("pt-BR")} contas alcançadas</strong>, geramos um volume qualificado de <strong className="text-white">{totalInteracoes.toLocaleString("pt-BR")} interações</strong> directas no feed, refletindo uma Taxa de Engajamento consolidada de <strong className="text-white">{taxaEngajamento.toFixed(2)}%</strong>.
                    </p>
                    <p>
                      Nos Stories, registramos <strong className="text-white">{storiesRespostas} respostas diretas via Direct Message</strong>, e os conteúdos em Reels alcançaram <strong className="text-white">{reelsPlays.toLocaleString("pt-BR")} visualizações totais</strong>.
                    </p>
                  </div>
                </div>

                <div className="pt-4 border-t border-zinc-800 flex items-center justify-between text-[10px] text-zinc-500">
                  <span>Responsável: <strong className="text-zinc-400">{gestor}</strong></span>
                  <span>Calculado instantaneamente</span>
                </div>
              </div>

            </div>

          </section>

        </div>

      </main>

      {/* Footer credits */}
      <footer className="max-w-7xl mx-auto px-4 lg:px-8 mt-12 pt-6 border-t border-zinc-800 text-center text-xs text-zinc-500 flex flex-col sm:flex-row items-center justify-between gap-4">
        <p>© 2026 Social Media Pro • Design Minimalista & Premium para Agências.</p>
        <p className="flex items-center gap-1.5">
          <Sparkles className="w-3.5 h-3.5 text-zinc-500" />
          <span>Focado em Baixa Carga Cognitiva e Alta Conversão Visual</span>
        </p>
      </footer>

    </div>
  );
}
