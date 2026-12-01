import React, { useState } from 'react';
import {
  Check,
  Sparkles,
  ShieldCheck,
  Globe,
  Headphones,
  Layers,
  Monitor,
  Smartphone,
  ArrowRight,
  Lock,
  Calendar,
  MapPin,
  MessageCircle,
  Star,
} from 'lucide-react';

const baseFeatures = [
  'Site institucional moderno e responsivo (desktop e mobile)',
  'Hospedagem rápida com certificado SSL na Cloudflare',
  'Configuração e gestão completa de domínio profissional',
  'Suporte direto e pequenas atualizações mensais incluídas',
  'Estrutura pronta para Google e botões diretos de contato',
];

const customFeatures = [
  'Opções com fidelidade e condições diferenciadas sob consulta',
  'Integração com WhatsApp, agendamentos online ou CRM',
  'Agentes de Inteligência Artificial e automações de atendimento',
  'Páginas adicionais, portais exclusivos ou sistemas sob medida',
];

const demoNiches = [
  {
    id: 'clinica',
    label: 'Clínica & Saúde',
    domain: 'clinicavidaplena.com.br',
    brand: 'Clínica Vida Plena',
    tag: 'Saúde & Bem-estar',
    headline: 'Cuidado humanizado e agendamento ágil para sua família.',
    subheadline:
      'Atendimento odontológico, clínico e preventivo com equipe especializada, horários flexíveis e confirmação rápida pelo WhatsApp.',
    ctaLabel: 'Agendar Consulta',
    secondaryLabel: 'Conhecer Especialidades',
    accentText: 'text-[#22C55E]',
    accentBg: 'bg-[#22C55E]',
    accentSoft: 'bg-[#22C55E]/15 border-[#22C55E]/30 text-[#22C55E]',
    metrics: [
      { value: '+12 anos', label: 'de atendimento' },
      { value: '4.9 ★', label: 'avaliação pacientes' },
      { value: 'Seg–Sáb', label: 'horário estendido' },
    ],
    cards: [
      { title: 'Clínica Geral & Prevenção', desc: 'Check-up completo com atendimento no horário marcado.' },
      { title: 'Estética & Reabilitação', desc: 'Protocolos modernos com avaliação transparente.' },
      { title: 'Agendamento Online', desc: 'Solicite seu horário em menos de 1 minuto.' },
    ],
    location: 'Centro • Atendimento Particular e Convênios',
  },
  {
    id: 'consultoria',
    label: 'Escritório & Consultoria',
    domain: 'verticeestrategia.com.br',
    brand: 'Vértice Consultoria',
    tag: 'B2B & Assessoria',
    headline: 'Clareza financeira e jurídica para empresas crescerem com segurança.',
    subheadline:
      'Apoiamos empresários na organização contábil, planejamento tributário e estruturação de processos com atendimento direto.',
    ctaLabel: 'Solicitar Diagnóstico',
    secondaryLabel: 'Nossas Áreas',
    accentText: 'text-[#0284C7]',
    accentBg: 'bg-[#0284C7]',
    accentSoft: 'bg-[#0284C7]/15 border-[#0284C7]/30 text-sky-400',
    metrics: [
      { value: '+140', label: 'empresas atendidas' },
      { value: '100% Digital', label: 'relatórios mensais' },
      { value: 'Direto', label: 'sem intermediários' },
    ],
    cards: [
      { title: 'Planejamento Tributário', desc: 'Revisão de regime para reduzir custos com segurança.' },
      { title: 'BPO Financeiro', desc: 'Fluxo de caixa, DRE e previsibilidade em tempo real.' },
      { title: 'Abertura & Regularização', desc: 'Estruturação societária rápida para novos negócios.' },
    ],
    location: 'Atendimento Presencial e Online em Todo o Brasil',
  },
  {
    id: 'local',
    label: 'Negócio Local',
    domain: 'primeautocuidado.com.br',
    brand: 'Prime Auto & Estética',
    tag: 'Serviços Locais',
    headline: 'Seu veículo tratado com padrão de excelência e entrega no prazo.',
    subheadline:
      'Estética automotiva, higienização técnica e proteção de pintura com orçamento transparente direto no celular.',
    ctaLabel: 'Pedir Orçamento',
    secondaryLabel: 'Ver Serviços',
    accentText: 'text-[#84CC16]',
    accentBg: 'bg-[#84CC16]',
    accentSoft: 'bg-[#84CC16]/15 border-[#84CC16]/30 text-[#84CC16]',
    metrics: [
      { value: 'Mesmo dia', label: 'entrega expressa' },
      { value: 'Garantia', label: 'em todos serviços' },
      { value: 'Fácil acesso', label: 'estacionamento' },
    ],
    cards: [
      { title: 'Higienização Completa', desc: 'Limpeza detalhada de estofados, teto e ar-condicionado.' },
      { title: 'Vitrificação & Polimento', desc: 'Brilho duradouro e proteção contra sol e chuva.' },
      { title: 'Orçamento via WhatsApp', desc: 'Envie fotos do veículo e receba valores na hora.' },
    ],
    location: 'Av. Principal, 480 • Orçamento Sem Compromisso',
  },
];

export default function PlansDemo({ onOpenContact }) {
  const [selectedNicheId, setSelectedNicheId] = useState(demoNiches[0].id);
  const [viewportMode, setViewportMode] = useState('desktop');

  const currentNiche =
    demoNiches.find((niche) => niche.id === selectedNicheId) || demoNiches[0];

  const handlePlanContact = (planName, summary) => {
    onOpenContact({
      subject: planName,
      summary,
    });
  };

  const scrollToContact = () => {
    const el = document.getElementById('contato');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section id="planos" className="py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-20">
        {/* Plans Header & Cards */}
        <div>
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
            <div className="max-w-2xl">
              <p className="text-sm font-semibold uppercase tracking-wider text-[#22C55E] mb-2">
                Planos & Presença Digital
              </p>
              <h2 className="text-3xl sm:text-4xl font-extrabold text-white">
                Seu site profissional no ar, sem dor de cabeça técnica.
              </h2>
            </div>
            <p className="text-slate-400 max-w-md text-sm sm:text-base">
              Modelo transparente para empresas que querem presença digital rápida, segura e gerenciada — com espaço para evoluir conforme o negócio cresce.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
            {/* Primary Plan: Site Institucional Gerenciado */}
            <div className="lg:col-span-7 rounded-3xl bg-gradient-to-br from-[#0F172A] to-[#0B132B] border border-[#22C55E]/40 p-7 sm:p-9 shadow-2xl shadow-[#22C55E]/10 flex flex-col justify-between relative overflow-hidden">
              <div className="absolute -right-20 -top-20 w-56 h-56 bg-[#22C55E]/10 rounded-full blur-3xl pointer-events-none" />

              <div className="relative z-10">
                <div className="flex flex-wrap items-center justify-between gap-3 mb-6">
                  <span className="inline-flex items-center gap-1.5 text-xs font-semibold px-3 py-1 rounded-full bg-[#22C55E]/15 border border-[#22C55E]/30 text-[#22C55E]">
                    <Sparkles className="w-3.5 h-3.5" />
                    Site Institucional Gerenciado
                  </span>
                  <span className="inline-flex items-center gap-1.5 text-xs font-medium px-3 py-1 rounded-full bg-slate-900 border border-slate-700 text-slate-300">
                    <ShieldCheck className="w-3.5 h-3.5 text-[#22C55E]" />
                    SSL Cloudflare Incluso
                  </span>
                </div>

                <h3 className="text-2xl sm:text-3xl font-extrabold text-white mb-3">
                  Pacote Base Gerenciado
                </h3>

                <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1 mb-4 pb-6 border-b border-slate-800/90">
                  <span className="text-xs uppercase tracking-wider font-semibold text-slate-400">
                    A partir de
                  </span>
                  <span className="text-3xl sm:text-4xl font-extrabold text-white">
                    R$ 490
                  </span>
                  <span className="text-sm text-slate-300 font-medium">
                    de implantação
                  </span>
                  <span className="text-xl sm:text-2xl font-bold text-[#22C55E]">
                    + R$ 149/mês
                  </span>
                </div>

                <p className="text-slate-300 text-sm sm:text-base leading-relaxed mb-6">
                  Tudo o que sua empresa precisa para publicar um site institucional rápido, confiável e com manutenção contínua sem precisar contratar equipe técnica.
                </p>

                <p className="text-xs font-semibold uppercase tracking-wider text-slate-400 mb-3">
                  O que costuma entrar no pacote base:
                </p>

                <ul className="space-y-3 mb-7">
                  {baseFeatures.map((item, idx) => (
                    <li key={idx} className="flex items-start gap-2.5 text-sm text-slate-200">
                      <Check className="w-4 h-4 text-[#22C55E] shrink-0 mt-0.5" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>

                <div className="grid grid-cols-3 gap-3 mb-7">
                  <div className="rounded-xl bg-[#0B132B]/90 border border-slate-800 p-3 text-center">
                    <Globe className="w-4 h-4 text-[#22C55E] mx-auto mb-1" />
                    <p className="text-xs font-semibold text-white">Domínio</p>
                    <p className="text-[11px] text-slate-400">Gestão DNS</p>
                  </div>
                  <div className="rounded-xl bg-[#0B132B]/90 border border-slate-800 p-3 text-center">
                    <ShieldCheck className="w-4 h-4 text-[#0284C7] mx-auto mb-1" />
                    <p className="text-xs font-semibold text-white">Cloudflare</p>
                    <p className="text-[11px] text-slate-400">SSL & Velocidade</p>
                  </div>
                  <div className="rounded-xl bg-[#0B132B]/90 border border-slate-800 p-3 text-center">
                    <Headphones className="w-4 h-4 text-[#84CC16] mx-auto mb-1" />
                    <p className="text-xs font-semibold text-white">Suporte</p>
                    <p className="text-[11px] text-slate-400">Ajustes Mensais</p>
                  </div>
                </div>
              </div>

              <div className="relative z-10 flex flex-col sm:flex-row sm:items-center gap-3 pt-2">
                <button
                  onClick={() =>
                    handlePlanContact(
                      'Site Institucional Gerenciado (a partir de R$ 490 + R$ 149/mês)',
                      'Tenho interesse no pacote Site Institucional Gerenciado (a partir de R$ 490 de implantação + R$ 149/mês).'
                    )
                  }
                  className="px-6 py-3.5 rounded-xl bg-[#22C55E] hover:bg-[#16A34A] text-[#0B132B] font-bold text-sm sm:text-base transition-all shadow-lg shadow-[#22C55E]/20 inline-flex items-center justify-center gap-2 group"
                >
                  Solicitar Site Gerenciado
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </button>
                <a
                  href="#demo"
                  className="px-5 py-3.5 rounded-xl bg-[#0B132B] hover:bg-slate-800 border border-slate-700 text-slate-200 font-semibold text-sm text-center transition-colors"
                >
                  Ver Demo Interativa
                </a>
              </div>
            </div>

            {/* Secondary Plan: Sob Medida / Pacotes Futuros */}
            <div className="lg:col-span-5 tech-card rounded-3xl p-7 sm:p-9 flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between gap-3 mb-6">
                  <span className="inline-flex items-center gap-1.5 text-xs font-semibold px-3 py-1 rounded-full bg-[#0284C7]/15 border border-[#0284C7]/30 text-sky-400">
                    <Layers className="w-3.5 h-3.5" />
                    Sob Medida & Escala
                  </span>
                  <span className="text-xs font-medium text-slate-400">
                    Sob consulta
                  </span>
                </div>

                <h3 className="text-2xl font-bold text-white mb-3">
                  Planos Sob Medida & Integrações
                </h3>

                <div className="pb-6 mb-5 border-b border-slate-800/80">
                  <p className="text-2xl sm:text-3xl font-extrabold text-white">
                    Sob consulta
                  </p>
                  <p className="text-xs text-slate-400 mt-1">
                    Condições personalizadas conforme escopo, fidelidade ou automações
                  </p>
                </div>

                <p className="text-slate-300 text-sm sm:text-base leading-relaxed mb-6">
                  Precisa de páginas extras, condições especiais com fidelidade ou conectar seu site a fluxos de WhatsApp, CRM e Inteligência Artificial? Montamos a evolução ideal para sua operação.
                </p>

                <ul className="space-y-3 mb-8">
                  {customFeatures.map((item, idx) => (
                    <li key={idx} className="flex items-start gap-2.5 text-sm text-slate-300">
                      <Check className="w-4 h-4 text-[#0284C7] shrink-0 mt-0.5" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="space-y-3">
                <button
                  onClick={() =>
                    handlePlanContact(
                      'Plano Sob Medida & Integrações - Olivario Software',
                      'Gostaria de consultar condições para um plano sob medida (fidelidade, integrações ou automações adicionais).'
                    )
                  }
                  className="w-full px-6 py-3.5 rounded-xl bg-[#0B132B] hover:bg-slate-800 border border-slate-700 hover:border-[#22C55E]/50 text-white font-bold text-sm transition-all inline-flex items-center justify-center gap-2"
                >
                  Consultar Plano Sob Medida
                  <ArrowRight className="w-4 h-4 text-[#22C55E]" />
                </button>
                <p className="text-xs text-center text-slate-400">
                  Sem compromisso • Escopo transparente antes de iniciar
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Interactive Demo Section */}
        <div id="demo" className="pt-4 scroll-mt-24">
          <div className="rounded-3xl bg-[#0F172A]/80 border border-slate-800 p-6 sm:p-10 shadow-2xl">
            <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-8">
              <div className="max-w-2xl">
                <p className="text-sm font-semibold uppercase tracking-wider text-[#22C55E] mb-2">
                  Prévia Interativa
                </p>
                <h3 className="text-2xl sm:text-3xl font-extrabold text-white">
                  Visualize exemplos reais do que sua empresa recebe.
                </h3>
                <p className="text-slate-400 text-sm sm:text-base mt-2">
                  Selecione um segmento abaixo e alterne entre Desktop e Mobile para testar a estrutura do site institucional gerenciado.
                </p>
              </div>

              {/* Niche & Device Controls */}
              <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
                {/* Device Toggle */}
                <div
                  className="inline-flex rounded-xl bg-[#0B132B] border border-slate-800 p-1 self-start sm:self-auto"
                  role="group"
                  aria-label="Alternar visualização"
                >
                  <button
                    type="button"
                    onClick={() => setViewportMode('desktop')}
                    aria-pressed={viewportMode === 'desktop'}
                    className={`px-3.5 py-2 rounded-lg text-xs font-semibold inline-flex items-center gap-1.5 transition-colors ${
                      viewportMode === 'desktop'
                        ? 'bg-[#22C55E] text-[#0B132B]'
                        : 'text-slate-300 hover:text-white'
                    }`}
                  >
                    <Monitor className="w-3.5 h-3.5" />
                    Desktop
                  </button>
                  <button
                    type="button"
                    onClick={() => setViewportMode('mobile')}
                    aria-pressed={viewportMode === 'mobile'}
                    className={`px-3.5 py-2 rounded-lg text-xs font-semibold inline-flex items-center gap-1.5 transition-colors ${
                      viewportMode === 'mobile'
                        ? 'bg-[#22C55E] text-[#0B132B]'
                        : 'text-slate-300 hover:text-white'
                    }`}
                  >
                    <Smartphone className="w-3.5 h-3.5" />
                    Mobile
                  </button>
                </div>
              </div>
            </div>

            {/* Niche Selector Tabs */}
            <div className="flex flex-wrap gap-2.5 mb-6" role="tablist" aria-label="Exemplos por segmento">
              {demoNiches.map((niche) => {
                const isActive = niche.id === currentNiche.id;
                return (
                  <button
                    key={niche.id}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => setSelectedNicheId(niche.id)}
                    className={`px-4 py-2.5 rounded-xl text-xs sm:text-sm font-semibold border transition-all ${
                      isActive
                        ? 'bg-[#22C55E]/15 border-[#22C55E] text-white shadow-md shadow-[#22C55E]/10'
                        : 'bg-[#0B132B] border-slate-800 text-slate-300 hover:border-slate-700 hover:text-white'
                    }`}
                  >
                    {niche.label}
                  </button>
                );
              })}
            </div>

            {/* Preview Frame */}
            <div className="rounded-2xl bg-[#080E20] border border-slate-800 p-4 sm:p-6">
              <div
                className={`mx-auto transition-all duration-300 overflow-hidden bg-[#0B132B] border border-slate-700/80 shadow-2xl ${
                  viewportMode === 'mobile'
                    ? 'max-w-[360px] rounded-[2rem] border-4 border-slate-700'
                    : 'w-full rounded-2xl'
                }`}
              >
                {/* Simulated Browser Chrome */}
                <div className="bg-[#0F172A] border-b border-slate-800 px-4 py-2.5 flex items-center justify-between gap-3">
                  <div className="flex items-center gap-1.5">
                    <span className="w-2.5 h-2.5 rounded-full bg-slate-600" />
                    <span className="w-2.5 h-2.5 rounded-full bg-slate-600" />
                    <span className="w-2.5 h-2.5 rounded-full bg-slate-600" />
                  </div>
                  <div className="flex items-center gap-1.5 px-3 py-1 rounded-lg bg-[#0B132B] border border-slate-800 text-[11px] font-mono text-slate-300 truncate">
                    <Lock className="w-3 h-3 text-[#22C55E] shrink-0" />
                    <span className="truncate">https://{currentNiche.domain}</span>
                  </div>
                  <span className="hidden sm:inline-flex items-center gap-1 text-[10px] font-semibold text-[#22C55E] shrink-0">
                    SSL Ativo
                  </span>
                </div>

                {/* Simulated Site Content */}
                <div className={viewportMode === 'mobile' ? 'p-4 space-y-5' : 'p-6 sm:p-8 space-y-6'}>
                  {/* Mock Navbar */}
                  <div className="flex items-center justify-between gap-2 pb-4 border-b border-slate-800/80">
                    <div className="flex items-center gap-2 min-w-0">
                      <span className={`w-2.5 h-2.5 rounded-full shrink-0 ${currentNiche.accentBg}`} />
                      <span className="font-bold text-white text-sm truncate">
                        {currentNiche.brand}
                      </span>
                    </div>
                    {viewportMode === 'desktop' && (
                      <div className="hidden md:flex items-center gap-5 text-xs text-slate-400">
                        <span>Início</span>
                        <span>Serviços</span>
                        <span>Sobre</span>
                        <span>Contato</span>
                      </div>
                    )}
                    <button
                      type="button"
                      onClick={() =>
                        handlePlanContact(
                          `Modelo ${currentNiche.label} - Site Institucional Gerenciado`,
                          `Gostaria de solicitar um site institucional no estilo "${currentNiche.label}" (${currentNiche.brand}) no pacote a partir de R$ 490 + R$ 149/mês.`
                        )
                      }
                      className={`px-3 py-1.5 rounded-lg text-[11px] font-bold text-[#0B132B] shrink-0 transition-opacity hover:opacity-90 ${currentNiche.accentBg}`}
                    >
                      {currentNiche.ctaLabel}
                    </button>
                  </div>

                  {/* Mock Hero */}
                  <div
                    className={`grid gap-6 items-center ${
                      viewportMode === 'desktop' ? 'grid-cols-1 md:grid-cols-12' : 'grid-cols-1'
                    }`}
                  >
                    <div className={viewportMode === 'desktop' ? 'md:col-span-7 space-y-3' : 'space-y-3'}>
                      <span
                        className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full border text-[11px] font-semibold ${currentNiche.accentSoft}`}
                      >
                        <Star className="w-3 h-3" />
                        {currentNiche.tag}
                      </span>
                      <h4
                        className={`font-extrabold text-white leading-tight ${
                          viewportMode === 'mobile' ? 'text-xl' : 'text-2xl sm:text-3xl'
                        }`}
                      >
                        {currentNiche.headline}
                      </h4>
                      <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                        {currentNiche.subheadline}
                      </p>
                      <div className="flex flex-wrap items-center gap-2.5 pt-1">
                        <button
                          type="button"
                          onClick={() =>
                            handlePlanContact(
                              `Modelo ${currentNiche.label} - Site Institucional Gerenciado`,
                              `Gostaria de solicitar um site institucional no estilo "${currentNiche.label}" no pacote a partir de R$ 490 + R$ 149/mês.`
                            )
                          }
                          className={`px-4 py-2 rounded-lg text-xs font-bold text-[#0B132B] inline-flex items-center gap-1.5 transition-opacity hover:opacity-90 ${currentNiche.accentBg}`}
                        >
                          <MessageCircle className="w-3.5 h-3.5" />
                          {currentNiche.ctaLabel}
                        </button>
                        <span className="px-3.5 py-2 rounded-lg bg-[#0F172A] border border-slate-700 text-xs font-medium text-slate-300">
                          {currentNiche.secondaryLabel}
                        </span>
                      </div>
                    </div>

                    {/* Mock Metrics Card */}
                    <div className={viewportMode === 'desktop' ? 'md:col-span-5' : ''}>
                      <div className="rounded-xl bg-[#0F172A] border border-slate-800 p-4 space-y-3">
                        <div className="flex items-center justify-between text-xs text-slate-400">
                          <span className="font-semibold text-white">Destaques do Atendimento</span>
                          <Calendar className={`w-4 h-4 ${currentNiche.accentText}`} />
                        </div>
                        <div className="grid grid-cols-3 gap-2">
                          {currentNiche.metrics.map((metric, idx) => (
                            <div
                              key={idx}
                              className="rounded-lg bg-[#0B132B] border border-slate-800 p-2.5 text-center"
                            >
                              <p className={`text-xs sm:text-sm font-bold ${currentNiche.accentText}`}>
                                {metric.value}
                              </p>
                              <p className="text-[10px] text-slate-400 mt-0.5 leading-tight">
                                {metric.label}
                              </p>
                            </div>
                          ))}
                        </div>
                        <div className="flex items-center gap-1.5 text-[11px] text-slate-400 pt-1 border-t border-slate-800">
                          <MapPin className={`w-3.5 h-3.5 shrink-0 ${currentNiche.accentText}`} />
                          <span>{currentNiche.location}</span>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Mock Services Cards */}
                  <div
                    className={`grid gap-3 ${
                      viewportMode === 'desktop' ? 'grid-cols-1 sm:grid-cols-3' : 'grid-cols-1'
                    }`}
                  >
                    {currentNiche.cards.map((card, idx) => (
                      <div
                        key={idx}
                        className="rounded-xl bg-[#0F172A]/90 border border-slate-800 p-4"
                      >
                        <p className="text-xs font-bold text-white mb-1">{card.title}</p>
                        <p className="text-[11px] text-slate-400 leading-relaxed">{card.desc}</p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {/* Action Bar Beneath Preview */}
            <div className="mt-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-4 border-t border-slate-800/80">
              <div className="text-xs sm:text-sm text-slate-300">
                Visualizando: <strong className="text-white">{currentNiche.label}</strong> •{' '}
                <span className="text-[#22C55E] font-medium">
                  {viewportMode === 'desktop' ? 'Modo Desktop' : 'Modo Mobile'}
                </span>
              </div>

              <div className="flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={scrollToContact}
                  className="px-4 py-2.5 rounded-xl bg-[#0B132B] hover:bg-slate-800 border border-slate-700 text-slate-200 text-xs sm:text-sm font-semibold transition-colors"
                >
                  Ir para Contato
                </button>
                <button
                  type="button"
                  onClick={() =>
                    handlePlanContact(
                      `Solicitação de Site - Modelo ${currentNiche.label}`,
                      `Olá! Vi a demo de "${currentNiche.label}" e quero solicitar um site institucional no modelo gerenciado (a partir de R$ 490 + R$ 149/mês).`
                    )
                  }
                  className="px-5 py-2.5 rounded-xl bg-[#22C55E] hover:bg-[#16A34A] text-[#0B132B] font-bold text-xs sm:text-sm transition-all shadow-lg shadow-[#22C55E]/20 inline-flex items-center gap-2 group"
                >
                  Solicitar um igual a este
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
