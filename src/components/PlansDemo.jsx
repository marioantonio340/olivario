import React, { useState } from 'react';
import {
  Check,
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
    accentText: 'text-petrol',
    accentBg: 'bg-petrol',
    accentSoft: 'bg-petrol-tint border-petrol-border text-petrol',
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
    location: 'Centro · Atendimento Particular e Convênios',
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
    accentText: 'text-[#5B9BD5]',
    accentBg: 'bg-[#5B9BD5]',
    accentSoft: 'bg-[#132233] border-[#223D59] text-[#5B9BD5]',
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
    accentText: 'text-[#C8A96E]',
    accentBg: 'bg-[#C8A96E]',
    accentSoft: 'bg-[#211E17] border-[#3B3424] text-[#C8A96E]',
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
    location: 'Av. Principal, 480 · Orçamento Sem Compromisso',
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
    <section id="planos" className="py-24 border-b border-mineral">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-20">
        {/* Plans Header & Cards */}
        <div>
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
            <div className="max-w-2xl">
              <p className="font-mono text-xs font-medium uppercase tracking-[0.08em] text-petrol mb-3">
                03 · Planos &amp; Presença Digital
              </p>
              <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-[-0.025em] text-ice">
                Seu site profissional no ar, sem dor de cabeça técnica.
              </h2>
            </div>
            <p className="text-slate-mineral max-w-md text-sm sm:text-base leading-relaxed">
              Modelo transparente para empresas que querem presença digital rápida, segura e gerenciada — com espaço para evoluir conforme o negócio cresce.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch">
            {/* Primary Plan: Site Institucional Gerenciado */}
            <div className="lg:col-span-7 rounded-[10px] bg-surface border border-petrol/45 p-7 sm:p-8 flex flex-col justify-between">
              <div>
                <div className="flex flex-wrap items-center justify-between gap-3 mb-6">
                  <span className="exec-badge">
                    <span className="w-1.5 h-1.5 rounded-full bg-petrol" />
                    Site Institucional Gerenciado
                  </span>
                  <span className="inline-flex items-center gap-1.5 font-mono text-[11px] font-medium px-2.5 py-1 rounded bg-surface-deep border border-mineral text-slate-mineral">
                    <ShieldCheck className="w-3.5 h-3.5 text-petrol" strokeWidth={1.75} />
                    SSL Cloudflare Incluso
                  </span>
                </div>

                <h3 className="font-display text-2xl font-bold text-ice mb-3">
                  Pacote Base Gerenciado
                </h3>

                <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1 mb-5 pb-6 border-b border-mineral">
                  <span className="font-mono text-[11px] uppercase tracking-wider text-slate-mineral">
                    A partir de
                  </span>
                  <span className="font-display text-3xl sm:text-4xl font-bold text-ice">
                    R$ 490
                  </span>
                  <span className="text-sm text-slate-mineral font-medium">
                    de implantação
                  </span>
                  <span className="font-display text-xl sm:text-2xl font-bold text-petrol">
                    + R$ 149/mês
                  </span>
                </div>

                <p className="text-slate-mineral text-sm sm:text-[15px] leading-relaxed mb-6">
                  Tudo o que sua empresa precisa para publicar um site institucional rápido, confiável e com manutenção contínua sem precisar contratar equipe técnica.
                </p>

                <p className="font-mono text-[11px] uppercase tracking-[0.06em] text-slate-mineral mb-3">
                  O que costuma entrar no pacote base:
                </p>

                <ul className="space-y-2.5 mb-7">
                  {baseFeatures.map((item, idx) => (
                    <li key={idx} className="flex items-start gap-2.5 text-sm text-ice/90">
                      <Check className="w-4 h-4 text-petrol shrink-0 mt-0.5" strokeWidth={1.75} />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>

                <div className="grid grid-cols-3 gap-3 mb-7">
                  <div className="rounded-md bg-surface-deep border border-mineral p-3 text-center">
                    <Globe className="w-4 h-4 text-petrol mx-auto mb-1" strokeWidth={1.75} />
                    <p className="text-xs font-semibold text-ice">Domínio</p>
                    <p className="text-[11px] text-slate-mineral">Gestão DNS</p>
                  </div>
                  <div className="rounded-md bg-surface-deep border border-mineral p-3 text-center">
                    <ShieldCheck className="w-4 h-4 text-petrol mx-auto mb-1" strokeWidth={1.75} />
                    <p className="text-xs font-semibold text-ice">Cloudflare</p>
                    <p className="text-[11px] text-slate-mineral">SSL &amp; Velocidade</p>
                  </div>
                  <div className="rounded-md bg-surface-deep border border-mineral p-3 text-center">
                    <Headphones className="w-4 h-4 text-petrol mx-auto mb-1" strokeWidth={1.75} />
                    <p className="text-xs font-semibold text-ice">Suporte</p>
                    <p className="text-[11px] text-slate-mineral">Ajustes Mensais</p>
                  </div>
                </div>
              </div>

              <div className="flex flex-col sm:flex-row sm:items-center gap-3 pt-2">
                <button
                  onClick={() =>
                    handlePlanContact(
                      'Site Institucional Gerenciado (a partir de R$ 490 + R$ 149/mês)',
                      'Tenho interesse no pacote Site Institucional Gerenciado (a partir de R$ 490 de implantação + R$ 149/mês).'
                    )
                  }
                  className="px-6 py-3 rounded-md bg-petrol hover:bg-petrol-hover text-[#081312] font-semibold text-sm sm:text-base transition-colors inline-flex items-center justify-center gap-2 group"
                >
                  Solicitar Site Gerenciado
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" strokeWidth={2} />
                </button>
                <a
                  href="#demo"
                  className="px-5 py-3 rounded-md bg-surface-deep hover:bg-carbon border border-mineral hover:border-petrol/40 text-ice font-medium text-sm text-center transition-colors"
                >
                  Ver Demo Interativa
                </a>
              </div>
            </div>

            {/* Secondary Plan: Sob Medida */}
            <div className="lg:col-span-5 exec-card p-7 sm:p-8 flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between gap-3 mb-6">
                  <span className="inline-flex items-center gap-1.5 font-mono text-[11px] font-medium px-2.5 py-1 rounded bg-surface-deep border border-mineral text-ice">
                    <Layers className="w-3.5 h-3.5 text-petrol" strokeWidth={1.75} />
                    Sob Medida &amp; Escala
                  </span>
                  <span className="font-mono text-[11px] text-slate-mineral">
                    SOB CONSULTA
                  </span>
                </div>

                <h3 className="font-display text-2xl font-bold text-ice mb-3">
                  Planos Sob Medida &amp; Integrações
                </h3>

                <div className="pb-6 mb-5 border-b border-mineral">
                  <p className="font-display text-2xl sm:text-3xl font-bold text-ice">
                    Sob consulta
                  </p>
                  <p className="text-xs text-slate-mineral mt-1">
                    Condições personalizadas conforme escopo, fidelidade ou automações
                  </p>
                </div>

                <p className="text-slate-mineral text-sm sm:text-[15px] leading-relaxed mb-6">
                  Precisa de páginas extras, condições especiais com fidelidade ou conectar seu site a fluxos de WhatsApp, CRM e Inteligência Artificial? Montamos a evolução ideal para sua operação.
                </p>

                <ul className="space-y-2.5 mb-8">
                  {customFeatures.map((item, idx) => (
                    <li key={idx} className="flex items-start gap-2.5 text-sm text-ice/85">
                      <Check className="w-4 h-4 text-petrol shrink-0 mt-0.5" strokeWidth={1.75} />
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
                  className="w-full px-6 py-3 rounded-md bg-surface-deep hover:bg-carbon border border-mineral hover:border-petrol/45 text-ice font-semibold text-sm transition-colors inline-flex items-center justify-center gap-2"
                >
                  Consultar Plano Sob Medida
                  <ArrowRight className="w-4 h-4 text-petrol" strokeWidth={1.75} />
                </button>
                <p className="font-mono text-[11px] text-center text-slate-mineral">
                  Sem compromisso · Escopo transparente antes de iniciar
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Interactive Demo Section */}
        <div id="demo" className="pt-2 scroll-mt-24">
          <div className="rounded-xl bg-surface border border-mineral p-6 sm:p-9">
            <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-7">
              <div className="max-w-2xl">
                <p className="font-mono text-xs font-medium uppercase tracking-[0.08em] text-petrol mb-2">
                  Prévia Interativa
                </p>
                <h3 className="font-display text-2xl sm:text-3xl font-bold tracking-[-0.02em] text-ice">
                  Visualize exemplos reais do que sua empresa recebe.
                </h3>
                <p className="text-slate-mineral text-sm sm:text-base mt-2 leading-relaxed">
                  Selecione um segmento abaixo e alterne entre Desktop e Mobile para testar a estrutura do site institucional gerenciado.
                </p>
              </div>

              {/* Device Toggle */}
              <div
                className="inline-flex rounded-md bg-carbon border border-mineral p-1 self-start lg:self-auto"
                role="group"
                aria-label="Alternar visualização"
              >
                <button
                  type="button"
                  onClick={() => setViewportMode('desktop')}
                  aria-pressed={viewportMode === 'desktop'}
                  className={`px-3.5 py-2 rounded text-xs font-semibold inline-flex items-center gap-1.5 transition-colors ${
                    viewportMode === 'desktop'
                      ? 'bg-petrol text-[#081312]'
                      : 'text-slate-mineral hover:text-ice'
                  }`}
                >
                  <Monitor className="w-3.5 h-3.5" strokeWidth={1.75} />
                  Desktop
                </button>
                <button
                  type="button"
                  onClick={() => setViewportMode('mobile')}
                  aria-pressed={viewportMode === 'mobile'}
                  className={`px-3.5 py-2 rounded text-xs font-semibold inline-flex items-center gap-1.5 transition-colors ${
                    viewportMode === 'mobile'
                      ? 'bg-petrol text-[#081312]'
                      : 'text-slate-mineral hover:text-ice'
                  }`}
                >
                  <Smartphone className="w-3.5 h-3.5" strokeWidth={1.75} />
                  Mobile
                </button>
              </div>
            </div>

            {/* Niche Selector Tabs */}
            <div className="flex flex-wrap gap-2 mb-6" role="tablist" aria-label="Exemplos por segmento">
              {demoNiches.map((niche) => {
                const isActive = niche.id === currentNiche.id;
                return (
                  <button
                    key={niche.id}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => setSelectedNicheId(niche.id)}
                    className={`px-4 py-2 rounded-md text-xs sm:text-sm font-medium border transition-colors ${
                      isActive
                        ? 'bg-petrol-tint border-petrol text-ice'
                        : 'bg-carbon border-mineral text-slate-mineral hover:border-petrol/40 hover:text-ice'
                    }`}
                  >
                    {niche.label}
                  </button>
                );
              })}
            </div>

            {/* Preview Frame */}
            <div className="rounded-[10px] bg-[#0B0F10] border border-mineral p-4 sm:p-6">
              <div
                className={`mx-auto transition-all duration-300 overflow-hidden bg-carbon border border-mineral ${
                  viewportMode === 'mobile'
                    ? 'max-w-[360px] rounded-xl border-2 border-mineral'
                    : 'w-full rounded-[10px]'
                }`}
              >
                {/* Simulated Browser Chrome */}
                <div className="bg-surface border-b border-mineral px-4 py-2.5 flex items-center justify-between gap-3">
                  <div className="flex items-center gap-1.5">
                    <span className="w-2.5 h-2.5 rounded-full bg-mineral" />
                    <span className="w-2.5 h-2.5 rounded-full bg-mineral" />
                    <span className="w-2.5 h-2.5 rounded-full bg-mineral" />
                  </div>
                  <div className="flex items-center gap-1.5 px-3 py-1 rounded bg-carbon border border-mineral text-[11px] font-mono text-slate-mineral truncate">
                    <Lock className="w-3 h-3 text-petrol shrink-0" strokeWidth={1.75} />
                    <span className="truncate">https://{currentNiche.domain}</span>
                  </div>
                  <span className="hidden sm:inline-flex items-center gap-1 font-mono text-[10px] font-medium text-petrol shrink-0">
                    SSL ATIVO
                  </span>
                </div>

                {/* Simulated Site Content */}
                <div className={viewportMode === 'mobile' ? 'p-4 space-y-5' : 'p-6 sm:p-8 space-y-6'}>
                  {/* Mock Navbar */}
                  <div className="flex items-center justify-between gap-2 pb-4 border-b border-mineral">
                    <div className="flex items-center gap-2 min-w-0">
                      <span className={`w-2.5 h-2.5 rounded-sm shrink-0 ${currentNiche.accentBg}`} />
                      <span className="font-display font-bold text-ice text-sm truncate">
                        {currentNiche.brand}
                      </span>
                    </div>
                    {viewportMode === 'desktop' && (
                      <div className="hidden md:flex items-center gap-5 text-xs text-slate-mineral">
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
                      className={`px-3 py-1.5 rounded text-[11px] font-semibold text-[#081312] shrink-0 transition-opacity hover:opacity-90 ${currentNiche.accentBg}`}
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
                        className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded border font-mono text-[10.5px] font-medium uppercase tracking-wider ${currentNiche.accentSoft}`}
                      >
                        <Star className="w-3 h-3" strokeWidth={1.75} />
                        {currentNiche.tag}
                      </span>
                      <h4
                        className={`font-display font-bold text-ice leading-tight tracking-[-0.02em] ${
                          viewportMode === 'mobile' ? 'text-xl' : 'text-2xl sm:text-3xl'
                        }`}
                      >
                        {currentNiche.headline}
                      </h4>
                      <p className="text-xs sm:text-sm text-slate-mineral leading-relaxed">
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
                          className={`px-4 py-2 rounded-md text-xs font-semibold text-[#081312] inline-flex items-center gap-1.5 transition-opacity hover:opacity-90 ${currentNiche.accentBg}`}
                        >
                          <MessageCircle className="w-3.5 h-3.5" strokeWidth={1.75} />
                          {currentNiche.ctaLabel}
                        </button>
                        <span className="px-3.5 py-2 rounded-md bg-surface border border-mineral text-xs font-medium text-ice/85">
                          {currentNiche.secondaryLabel}
                        </span>
                      </div>
                    </div>

                    {/* Mock Metrics Card */}
                    <div className={viewportMode === 'desktop' ? 'md:col-span-5' : ''}>
                      <div className="rounded-[8px] bg-surface border border-mineral p-4 space-y-3">
                        <div className="flex items-center justify-between text-xs text-slate-mineral">
                          <span className="font-display font-semibold text-ice">Destaques do Atendimento</span>
                          <Calendar className={`w-4 h-4 ${currentNiche.accentText}`} strokeWidth={1.75} />
                        </div>
                        <div className="grid grid-cols-3 gap-2">
                          {currentNiche.metrics.map((metric, idx) => (
                            <div
                              key={idx}
                              className="rounded-md bg-surface-deep border border-mineral p-2.5 text-center"
                            >
                              <p className={`text-xs sm:text-sm font-bold ${currentNiche.accentText}`}>
                                {metric.value}
                              </p>
                              <p className="text-[10px] text-slate-mineral mt-0.5 leading-tight">
                                {metric.label}
                              </p>
                            </div>
                          ))}
                        </div>
                        <div className="flex items-center gap-1.5 text-[11px] text-slate-mineral pt-2 border-t border-mineral">
                          <MapPin className={`w-3.5 h-3.5 shrink-0 ${currentNiche.accentText}`} strokeWidth={1.75} />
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
                        className="rounded-[8px] bg-surface border border-mineral p-4"
                      >
                        <p className="font-display text-xs font-bold text-ice mb-1">{card.title}</p>
                        <p className="text-[11px] text-slate-mineral leading-relaxed">{card.desc}</p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {/* Action Bar Beneath Preview */}
            <div className="mt-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-5 border-t border-mineral">
              <div className="text-xs sm:text-sm text-slate-mineral">
                Visualizando: <strong className="text-ice">{currentNiche.label}</strong> ·{' '}
                <span className="font-mono text-xs text-petrol font-medium">
                  {viewportMode === 'desktop' ? 'Modo Desktop' : 'Modo Mobile'}
                </span>
              </div>

              <div className="flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={scrollToContact}
                  className="px-4 py-2.5 rounded-md bg-carbon hover:bg-surface-deep border border-mineral text-ice text-xs sm:text-sm font-medium transition-colors"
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
                  className="px-5 py-2.5 rounded-md bg-petrol hover:bg-petrol-hover text-[#081312] font-semibold text-xs sm:text-sm transition-colors inline-flex items-center gap-2 group"
                >
                  Solicitar um igual a este
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" strokeWidth={2} />
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
