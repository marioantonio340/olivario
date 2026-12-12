import React from 'react';
import { ArrowRight, Laptop, Bot, Layers, Check } from 'lucide-react';

const pillars = [
  {
    code: '01',
    icon: Laptop,
    title: 'Plataformas & Sistemas Sob Medida',
    description:
      'Ferramentas exclusivas, painéis executivos e aplicações web desenhadas para organizar sua operação e sustentar escala.',
  },
  {
    code: '02',
    icon: Bot,
    title: 'Agentes de Inteligência Artificial',
    description:
      'Atendimento 24/7, triagem de clientes, análise automática de documentos e assistentes corporativos treinados nos seus dados.',
  },
  {
    code: '03',
    icon: Layers,
    title: 'Automação & Integração de Processos',
    description:
      'Conecte CRM, WhatsApp, atendimento e financeiro em tempo real, eliminando retrabalho manual e planilhas soltas.',
  },
];

export default function Hero({ onOpenContact }) {
  return (
    <section className="relative pt-32 pb-20 md:pt-40 md:pb-28 border-b border-mineral overflow-hidden hero-grid">
      {/* Subtle top-to-bottom fade over architectural grid */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            'radial-gradient(ellipse 80% 60% at 50% 0%, rgba(14,18,19,0.2) 0%, #0E1213 85%)',
        }}
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-center">
          {/* Main Business Value Proposition */}
          <div className="lg:col-span-7 space-y-6 text-left">
            <div className="exec-badge">
              <span className="w-1.5 h-1.5 rounded-full bg-petrol" />
              <span>Olivario Software · Engenharia &amp; IA Aplicada</span>
            </div>

            <h1 className="font-display text-4xl sm:text-5xl lg:text-[3.35rem] font-bold tracking-[-0.03em] text-ice leading-[1.1]">
              Tecnologia e IA sob medida para operações{' '}
              <span className="text-petrol">exigentes.</span>
            </h1>

            <p className="text-base sm:text-lg text-slate-mineral max-w-2xl leading-relaxed">
              Criamos sistemas sob medida, implementamos agentes de Inteligência Artificial que eliminam trabalho manual e conectamos os processos da sua operação com foco em previsibilidade e retorno real.
            </p>

            <div className="pt-1 flex flex-col sm:flex-row items-stretch sm:items-center gap-3.5">
              <button
                onClick={onOpenContact}
                className="px-6 py-3.5 rounded-md bg-petrol hover:bg-petrol-hover text-[#081312] font-semibold text-sm sm:text-base transition-colors inline-flex items-center justify-center gap-2 group"
              >
                Solicitar Diagnóstico Gratuito
                <ArrowRight
                  className="w-4 h-4 group-hover:translate-x-0.5 transition-transform"
                  strokeWidth={2}
                />
              </button>

              <a
                href="#solucoes"
                className="px-6 py-3.5 rounded-md bg-surface hover:bg-surface-deep text-ice font-medium text-sm sm:text-base transition-colors border border-mineral hover:border-petrol/40 inline-flex items-center justify-center"
              >
                Conhecer Soluções
              </a>
            </div>

            {/* B2B Trust Indicators */}
            <div className="pt-7 grid grid-cols-3 gap-6 border-t border-mineral max-w-xl">
              <div>
                <p className="font-display text-base sm:text-lg font-bold text-ice">
                  Sob Medida
                </p>
                <p className="text-xs text-slate-mineral mt-0.5">
                  Sistemas &amp; Web
                </p>
              </div>
              <div>
                <p className="font-display text-base sm:text-lg font-bold text-ice">
                  IA Aplicada
                </p>
                <p className="text-xs text-slate-mineral mt-0.5">
                  Automação Real
                </p>
              </div>
              <div>
                <p className="font-display text-base sm:text-lg font-bold text-ice">
                  Foco em ROI
                </p>
                <p className="text-xs text-slate-mineral mt-0.5">
                  Atendimento Sênior
                </p>
              </div>
            </div>
          </div>

          {/* Executive Impact Architecture Card */}
          <div className="lg:col-span-5">
            <div className="rounded-[10px] bg-surface border border-mineral p-6 sm:p-7">
              <div className="flex items-center justify-between pb-4 mb-5 border-b border-mineral">
                <div>
                  <p className="font-mono text-[11px] font-medium uppercase tracking-[0.08em] text-petrol">
                    Arquitetura de Impacto
                  </p>
                  <h2 className="font-display text-lg font-bold text-ice mt-1">
                    Como impulsionamos sua empresa
                  </h2>
                </div>
                <span className="font-mono text-[11px] text-slate-mineral bg-surface-deep border border-mineral px-2.5 py-1 rounded">
                  BR &amp; GLOBAL
                </span>
              </div>

              <div className="space-y-3">
                {pillars.map((item) => {
                  const Icon = item.icon;
                  return (
                    <div
                      key={item.code}
                      className="p-4 rounded-[8px] bg-surface-deep border border-mineral hover:border-petrol/40 transition-colors flex items-start gap-3.5"
                    >
                      <div className="w-9 h-9 rounded-md bg-petrol-tint border border-petrol-border flex items-center justify-center shrink-0 mt-0.5">
                        <Icon className="w-4 h-4 text-petrol" strokeWidth={1.75} />
                      </div>
                      <div className="min-w-0">
                        <div className="flex items-center gap-2">
                          <span className="font-mono text-[10.5px] text-petrol">
                            {item.code}
                          </span>
                          <h3 className="font-display font-semibold text-ice text-sm">
                            {item.title}
                          </h3>
                        </div>
                        <p className="text-xs sm:text-[13px] text-slate-mineral mt-1 leading-relaxed">
                          {item.description}
                        </p>
                      </div>
                    </div>
                  );
                })}
              </div>

              <div className="mt-5 pt-4 border-t border-mineral flex items-center justify-between text-xs text-slate-mineral">
                <span className="inline-flex items-center gap-1.5 text-ice/90 font-medium">
                  <Check className="w-3.5 h-3.5 text-petrol" strokeWidth={2} />
                  Atendimento Consultivo Direto
                </span>
                <span className="font-mono text-[11px] text-petrol">
                  olivario.com.br
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
