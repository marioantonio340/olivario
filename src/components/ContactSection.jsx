import React from 'react';
import { MapPin, Mail, Briefcase, ArrowRight, Globe } from 'lucide-react';
import { BrandSymbol } from './BrandLogo';

export default function ContactSection({ onOpenContact }) {
  return (
    <section id="contato" className="py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="rounded-xl bg-surface border border-mineral p-7 sm:p-11 lg:p-14">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-7 space-y-5">
              <div className="exec-badge">
                <span className="w-1.5 h-1.5 rounded-full bg-petrol" />
                <span>05 · Atendimento Corporativo</span>
              </div>

              <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-[-0.025em] text-ice">
                Pronto para elevar a eficiência da sua empresa?
              </h2>

              <p className="text-slate-mineral text-base leading-relaxed max-w-xl">
                A equipe da <strong className="text-ice font-semibold">Olivario Software</strong> atua lado a lado com o seu negócio, unindo visão estratégica, Inteligência Artificial e engenharia de software sob medida para entregar soluções seguras, no prazo e com foco em resultados reais.
              </p>

              <div className="flex flex-wrap items-center gap-4 pt-2">
                <button
                  onClick={onOpenContact}
                  className="px-6 py-3.5 rounded-md bg-petrol hover:bg-petrol-hover text-[#081312] font-semibold text-sm sm:text-base transition-colors inline-flex items-center gap-2 group"
                >
                  <Mail className="w-4 h-4" strokeWidth={1.75} />
                  Solicitar Proposta ou Reunião
                  <ArrowRight
                    className="w-4 h-4 group-hover:translate-x-0.5 transition-transform"
                    strokeWidth={2}
                  />
                </button>
              </div>
            </div>

            {/* Institutional Corporate Card */}
            <div className="lg:col-span-5">
              <div className="rounded-[10px] bg-carbon border border-mineral p-6 sm:p-7">
                <div className="flex items-start gap-4 mb-6">
                  <div className="w-14 h-14 rounded-lg bg-surface border border-mineral flex items-center justify-center p-2.5 shrink-0">
                    <BrandSymbol className="w-full h-full" />
                  </div>
                  <div>
                    <h3 className="font-display text-lg font-bold text-ice">
                      Olivario Software
                    </h3>
                    <p className="text-sm font-medium text-petrol">
                      Soluções Digitais &amp; Inteligência Artificial
                    </p>
                    <p className="font-mono text-xs text-slate-mineral mt-1">
                      olivario.com.br
                    </p>
                  </div>
                </div>

                <div className="space-y-3.5 pt-5 border-t border-mineral text-sm text-slate-mineral">
                  <div className="flex items-center gap-3">
                    <Briefcase className="w-4 h-4 text-petrol shrink-0" strokeWidth={1.75} />
                    <span>Sistemas Sob Medida · Soluções em IA · Automação</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <Mail className="w-4 h-4 text-petrol shrink-0" strokeWidth={1.75} />
                    <a
                      href="mailto:contato@olivario.com.br"
                      className="text-ice hover:text-petrol transition-colors"
                    >
                      contato@olivario.com.br
                    </a>
                  </div>
                  <div className="flex items-center gap-3">
                    <MapPin className="w-4 h-4 text-petrol shrink-0" strokeWidth={1.75} />
                    <span>Patos de Minas, MG · Brasil</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <Globe className="w-4 h-4 text-petrol shrink-0" strokeWidth={1.75} />
                    <span>Atendimento Remoto Nacional e Internacional</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
