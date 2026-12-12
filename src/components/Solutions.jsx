import React from 'react';
import { Bot, LayoutDashboard, Workflow, Compass, ArrowUpRight, Check } from 'lucide-react';

const solutions = [
  {
    code: '01',
    icon: Bot,
    badge: 'Alta Produtividade',
    title: 'Soluções de Inteligência Artificial',
    description:
      'Aplicamos Inteligência Artificial prática no dia a dia do seu negócio para atender clientes instantaneamente, qualificar oportunidades e acelerar a operação da sua equipe.',
    features: [
      'Agentes de IA para atendimento e pré-vendas 24/7',
      'Assistentes corporativos treinados com os dados da empresa',
      'Leitura e análise automática de documentos e contratos',
    ],
  },
  {
    code: '02',
    icon: LayoutDashboard,
    badge: 'Sob Medida',
    title: 'Sistemas & Plataformas Exclusivas',
    description:
      'Quando ferramentas prontas não atendem à realidade da sua operação, criamos sistemas exclusivos, rápidos e projetados exatamente para a rotina do seu negócio.',
    features: [
      'Portais exclusivos para clientes, fornecedores e equipe',
      'Painéis de gestão e indicadores estratégicos em tempo real',
      'Aplicações web seguras e preparadas para sustentar crescimento',
    ],
  },
  {
    code: '03',
    icon: Workflow,
    badge: 'Eficiência Operacional',
    title: 'Automação & Integração de Processos',
    description:
      'Acabe com o retrabalho e as planilhas desconectadas. Conectamos suas ferramentas de vendas, WhatsApp, atendimento e financeiro para que tudo opere em sintonia.',
    features: [
      'Integração completa entre sistemas internos, WhatsApp e financeiro',
      'Eliminação de tarefas manuais repetitivas entre setores',
      'Relatórios, alertas e fluxos de aprovação automatizados',
    ],
  },
  {
    code: '04',
    icon: Compass,
    badge: 'Visão Estratégica',
    title: 'Consultoria & Modernização Digital',
    description:
      'Ajudamos sua empresa a tomar decisões tecnológicas com clareza, substituindo processos lentos por arquiteturas modernas que trazem retorno financeiro mensurável.',
    features: [
      'Mapeamento de gargalos comerciais e operacionais',
      'Estruturação de ferramentas e fluxos digitais escaláveis',
      'Suporte próximo e evolução contínua junto ao seu negócio',
    ],
  },
];

export default function Solutions({ onOpenContact }) {
  return (
    <section id="solucoes" className="py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-14 gap-6">
          <div className="max-w-2xl">
            <p className="font-mono text-xs font-medium uppercase tracking-[0.08em] text-petrol mb-3">
              01 · Nossas Soluções
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-[-0.025em] text-ice">
              O que construímos para impulsionar a sua operação.
            </h2>
          </div>
          <p className="text-slate-mineral max-w-md text-sm sm:text-base leading-relaxed">
            Soluções digitais pensadas para gerar retorno financeiro, economizar horas da equipe e estruturar o crescimento do negócio.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {solutions.map((item) => {
            const Icon = item.icon;
            return (
              <div
                key={item.code}
                className="exec-card p-7 flex flex-col justify-between group"
              >
                <div>
                  <div className="flex items-center justify-between mb-6">
                    <div className="w-10 h-10 rounded-md bg-surface-deep border border-mineral group-hover:border-petrol/40 transition-colors flex items-center justify-center">
                      <Icon className="w-5 h-5 text-petrol" strokeWidth={1.75} />
                    </div>
                    <span className="font-mono text-[11px] font-medium px-2.5 py-1 rounded bg-surface-deep border border-mineral text-slate-mineral">
                      {item.code} · {item.badge}
                    </span>
                  </div>

                  <h3 className="font-display text-xl font-bold text-ice mb-2.5 tracking-[-0.015em]">
                    {item.title}
                  </h3>
                  <p className="text-slate-mineral text-sm sm:text-[15px] leading-relaxed mb-6">
                    {item.description}
                  </p>
                </div>

                <div>
                  <div className="border-t border-mineral pt-5 mb-5">
                    <ul className="space-y-2.5">
                      {item.features.map((feat, fIdx) => (
                        <li
                          key={fIdx}
                          className="text-sm text-ice/85 flex items-start gap-2.5"
                        >
                          <Check
                            className="w-4 h-4 text-petrol shrink-0 mt-0.5"
                            strokeWidth={1.75}
                          />
                          <span>{feat}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <button
                    onClick={onOpenContact}
                    className="inline-flex items-center gap-1.5 text-sm font-semibold text-petrol hover:text-ice transition-colors"
                  >
                    Falar sobre esta solução
                    <ArrowUpRight className="w-4 h-4" strokeWidth={1.75} />
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
