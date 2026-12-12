import React from 'react';
import { Sprout, UserCheck, Target, Compass, ShieldCheck } from 'lucide-react';

export default function BrandDNA() {
  return (
    <section id="dna" className="py-24 bg-surface/40 border-y border-mineral">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mb-14">
          <p className="font-mono text-xs font-medium uppercase tracking-[0.08em] text-petrol mb-3">
            02 · Sobre a Olivario Software
          </p>
          <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-[-0.025em] text-ice">
            Parceria estratégica com foco no crescimento real do seu negócio.
          </h2>
          <p className="mt-4 text-slate-mineral text-base sm:text-lg leading-relaxed">
            Mais do que entregar tecnologia, assumimos o compromisso de construir soluções duradouras, fáceis de operar e que geram impacto direto no faturamento e na produtividade da sua empresa.
          </p>
        </div>

        {/* Two Pillars */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5 mb-6">
          <div className="exec-card p-7">
            <div className="w-10 h-10 rounded-md bg-petrol-tint border border-petrol-border flex items-center justify-center mb-5">
              <Sprout className="w-5 h-5 text-petrol" strokeWidth={1.75} />
            </div>
            <h3 className="font-display text-xl font-bold text-ice mb-2.5">
              Soluções Feitas para Durar
            </h3>
            <p className="text-slate-mineral text-sm sm:text-[15px] leading-relaxed">
              Inspirada na oliveira, nossa filosofia prioriza bases sólidas e confiáveis. Evitamos soluções improvisadas: estruturamos seus processos, suas automações e seus sistemas para sustentar a expansão da sua empresa por anos.
            </p>
          </div>

          <div className="exec-card p-7">
            <div className="w-10 h-10 rounded-md bg-petrol-tint border border-petrol-border flex items-center justify-center mb-5">
              <UserCheck className="w-5 h-5 text-petrol" strokeWidth={1.75} />
            </div>
            <h3 className="font-display text-xl font-bold text-ice mb-2.5">
              Atendimento Direto e Transparente
            </h3>
            <p className="text-slate-mineral text-sm sm:text-[15px] leading-relaxed">
              Aqui você não fala com atendentes genéricos nem enfrenta burocracia de grandes agências. Cada projeto conta com acompanhamento consultivo próximo e equipe especializada, falando a língua do seu negócio com total clareza.
            </p>
          </div>
        </div>

        {/* Missão, Visão, Pilares */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          <div className="bg-carbon border border-mineral rounded-[10px] p-6">
            <div className="flex items-center gap-2.5 mb-3">
              <Target className="w-4 h-4 text-petrol" strokeWidth={1.75} />
              <h4 className="font-display font-bold text-ice text-base">
                Nossa Missão
              </h4>
            </div>
            <p className="text-slate-mineral text-sm leading-relaxed">
              Transformar processos complexos em rotinas simples, seguras e altamente eficientes através de automação, IA e sistemas sob medida.
            </p>
          </div>

          <div className="bg-carbon border border-mineral rounded-[10px] p-6">
            <div className="flex items-center gap-2.5 mb-3">
              <Compass className="w-4 h-4 text-petrol" strokeWidth={1.75} />
              <h4 className="font-display font-bold text-ice text-base">
                Nossa Visão
              </h4>
            </div>
            <p className="text-slate-mineral text-sm leading-relaxed">
              Ser a parceira de confiança de empresas que buscam modernizar vendas e operações com pragmatismo e resultados comprovados.
            </p>
          </div>

          <div className="bg-carbon border border-mineral rounded-[10px] p-6">
            <div className="flex items-center gap-2.5 mb-3">
              <ShieldCheck className="w-4 h-4 text-petrol" strokeWidth={1.75} />
              <h4 className="font-display font-bold text-ice text-base">
                Nossos Pilares
              </h4>
            </div>
            <ul className="text-slate-mineral text-sm space-y-1.5">
              <li className="flex items-center gap-2">
                <span className="w-1.5 h-1.5 rounded-sm bg-petrol shrink-0" />
                Clareza e transparência total
              </li>
              <li className="flex items-center gap-2">
                <span className="w-1.5 h-1.5 rounded-sm bg-petrol shrink-0" />
                Inovação com foco em retorno
              </li>
              <li className="flex items-center gap-2">
                <span className="w-1.5 h-1.5 rounded-sm bg-petrol shrink-0" />
                Solidez e confiabilidade
              </li>
              <li className="flex items-center gap-2">
                <span className="w-1.5 h-1.5 rounded-sm bg-petrol shrink-0" />
                Comprometimento de longo prazo
              </li>
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
