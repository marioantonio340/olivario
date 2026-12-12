import React from 'react';
import { Mail, MapPin, Globe } from 'lucide-react';
import BrandLogo from './BrandLogo';

export default function Footer({ onOpenContact }) {
  const scrollTo = (id) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <footer className="bg-[#0B0F10] border-t border-mineral pt-16 pb-12 text-slate-mineral text-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 mb-12">
          {/* Brand Info */}
          <div className="md:col-span-5 space-y-4">
            <BrandLogo />
            <p className="text-slate-mineral text-sm leading-relaxed max-w-sm">
              Desenvolvimento de sistemas sob medida, soluções em Inteligência Artificial e automação de processos para empresas que buscam eficiência e escala.
            </p>
            <p className="text-xs text-slate-mineral/80 flex items-center gap-1.5">
              <MapPin className="w-3.5 h-3.5 text-petrol" strokeWidth={1.75} />
              Patos de Minas, MG · Atendimento Brasil &amp; Global
            </p>
          </div>

          {/* Quick Links */}
          <div className="md:col-span-3 space-y-3">
            <h4 className="font-mono text-[11px] font-medium uppercase tracking-[0.08em] text-ice">
              Navegação
            </h4>
            <ul className="space-y-2 text-sm">
              <li>
                <button
                  onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
                  className="hover:text-ice transition-colors"
                >
                  Início
                </button>
              </li>
              <li>
                <button
                  onClick={() => scrollTo('solucoes')}
                  className="hover:text-ice transition-colors"
                >
                  Soluções
                </button>
              </li>
              <li>
                <button
                  onClick={() => scrollTo('dna')}
                  className="hover:text-ice transition-colors"
                >
                  Sobre Nós
                </button>
              </li>
              <li>
                <button
                  onClick={() => scrollTo('planos')}
                  className="hover:text-ice transition-colors"
                >
                  Planos &amp; Demo
                </button>
              </li>
              <li>
                <button
                  onClick={() => scrollTo('metodologia')}
                  className="hover:text-ice transition-colors"
                >
                  Como Trabalhamos
                </button>
              </li>
              <li>
                <button
                  onClick={() => scrollTo('contato')}
                  className="hover:text-ice transition-colors"
                >
                  Contato
                </button>
              </li>
            </ul>
          </div>

          {/* Contact & Channels */}
          <div className="md:col-span-4 space-y-3">
            <h4 className="font-mono text-[11px] font-medium uppercase tracking-[0.08em] text-ice">
              Atendimento Comercial
            </h4>
            <p className="text-xs text-slate-mineral leading-relaxed">
              Agende um diagnóstico gratuito para avaliar como podemos otimizar sua operação e seus resultados.
            </p>
            <div className="space-y-2.5 pt-1">
              <button
                onClick={onOpenContact}
                className="flex items-center gap-2 text-ice hover:text-petrol transition-colors text-sm"
              >
                <Mail className="w-4 h-4 text-petrol" strokeWidth={1.75} />
                contato@olivario.com.br
              </button>
              <div className="flex items-center gap-2 text-sm text-slate-mineral">
                <Globe className="w-4 h-4 text-petrol" strokeWidth={1.75} />
                olivario.com.br
              </div>
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="pt-8 border-t border-mineral flex flex-col sm:flex-row items-center justify-between text-xs text-slate-mineral/80 gap-4">
          <p>© {new Date().getFullYear()} Olivario Software (olivario.com.br). Todos os direitos reservados.</p>
          <p className="font-mono text-[11px]">
            Sistemas Sob Medida · IA Aplicada · Automação
          </p>
        </div>
      </div>
    </footer>
  );
}
