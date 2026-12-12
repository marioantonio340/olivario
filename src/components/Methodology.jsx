import React from 'react';
import { Search, Map, Rocket, HeartHandshake, TrendingUp, Shield, ArrowRight } from 'lucide-react';

const steps = [
  {
    icon: Search,
    step: '01',
    title: 'Diagnóstico de Negócio',
    desc: 'Mapeamos seus gargalos comerciais e operacionais para identificar exatamente onde sistemas, IA ou automações trarão maior impacto.',
  },
  {
    icon: Map,
    step: '02',
    title: 'Plano Claro & Objetivo',
    desc: 'Apresentamos um escopo transparente com prazos definidos, investimentos claros e metas mensuráveis antes de qualquer linha de configuração.',
  },
  {
    icon: Rocket,
    step: '03',
    title: 'Implementação Ágil',
    desc: 'Entregas semanais progressivas. Sua empresa não espera meses para ver valor — os ganhos operacionais já aparecem nas primeiras semanas.',
  },
  {
    icon: Shield,
    step: '04',
    title: 'Segurança & Governança',
    desc: 'Todos os fluxos, integrações e dados da sua empresa operam com proteção de nível corporativo e controle estrito de acessos.',
  },
  {
    icon: HeartHandshake,
    step: '05',
    title: 'Treinamento da Equipe',
    desc: 'Capacitamos seus vendedores e operadores para extrair o máximo das novas ferramentas sem resistência nem perda de tempo.',
  },
  {
    icon: TrendingUp,
    step: '06',
    title: 'Evolução Contínua (ROI)',
    desc: 'Acompanhamos os resultados pós-implantação para ajustar processos e acompanhar a escala do seu faturamento.',
  },
];

export default function Methodology({ onOpenContact }) {
  return (
    <section id="metodologia" className="py-24 border-b border-mineral">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl mb-14">
          <p className="font-mono text-xs font-medium uppercase tracking-[0.08em] text-petrol mb-3">
            03 · Como Trabalhamos
          </p>
          <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-[-0.025em] text-ice">
            Do diagnóstico inicial ao resultado em operação.
          </h2>
          <p className="mt-4 text-slate-mineral text-sm sm:text-base leading-relaxed">
            Um processo estruturado para que sua empresa contrate com segurança, acompanhe cada etapa com previsibilidade e veja retorno real rapidamente.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {steps.map((item) => {
            const Icon = item.icon;
            return (
              <div
                key={item.step}
                className="exec-card p-6 relative group"
              >
                <div className="flex items-center justify-between mb-5">
                  <div className="w-9 h-9 rounded-md bg-surface-deep border border-mineral group-hover:border-petrol/40 transition-colors flex items-center justify-center">
                    <Icon className="w-4 h-4 text-petrol" strokeWidth={1.75} />
                  </div>
                  <span className="font-mono text-[11px] font-medium text-slate-mineral group-hover:text-petrol transition-colors">
                    ETAPA {item.step}
                  </span>
                </div>
                <h3 className="font-display text-base font-bold text-ice mb-2">
                  {item.title}
                </h3>
                <p className="text-sm text-slate-mineral leading-relaxed">
                  {item.desc}
                </p>
              </div>
            );
          })}
        </div>

        {/* Bottom CTA banner */}
        <div className="mt-12 rounded-[10px] bg-surface border border-mineral p-7 sm:p-8 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div className="max-w-2xl">
            <p className="font-mono text-[11px] uppercase tracking-[0.08em] text-petrol mb-1.5">
              Diagnóstico Inicial
            </p>
            <h3 className="font-display text-xl font-bold text-ice">
              Quer entender como aplicar automação, sistemas ou IA na realidade da sua empresa?
            </h3>
            <p className="text-slate-mineral text-sm mt-1.5">
              Agende uma conversa de 30 minutos sem compromisso para mapearmos suas principais oportunidades de ganho operacional.
            </p>
          </div>
          <button
            onClick={onOpenContact}
            className="shrink-0 px-6 py-3 rounded-md bg-petrol hover:bg-petrol-hover text-[#081312] font-semibold text-sm transition-colors inline-flex items-center gap-2 group"
          >
            Agendar Diagnóstico Gratuito
            <ArrowRight
              className="w-4 h-4 group-hover:translate-x-0.5 transition-transform"
              strokeWidth={2}
            />
          </button>
        </div>
      </div>
    </section>
  );
}
