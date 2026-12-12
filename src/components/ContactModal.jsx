import React, { useState } from 'react';
import { X, Mail, Copy, Check } from 'lucide-react';

export default function ContactModal({ isOpen, onClose }) {
  const [copied, setCopied] = useState(false);

  if (!isOpen) return null;

  const email = 'contato@olivario.com.br';

  const handleCopy = () => {
    navigator.clipboard.writeText(email);
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/75 backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        className="bg-surface border border-mineral rounded-xl max-w-md w-full p-6 sm:p-7 relative"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          onClick={onClose}
          className="absolute top-5 right-5 text-slate-mineral hover:text-ice p-1 rounded-md transition-colors"
          aria-label="Fechar"
        >
          <X className="w-5 h-5" strokeWidth={1.75} />
        </button>

        <div className="flex items-center gap-3 mb-4">
          <div className="w-10 h-10 rounded-md bg-petrol-tint border border-petrol-border flex items-center justify-center">
            <Mail className="w-5 h-5 text-petrol" strokeWidth={1.75} />
          </div>
          <div>
            <h3 className="font-display text-lg font-bold text-ice">
              Agendar Diagnóstico
            </h3>
            <p className="font-mono text-[11px] text-slate-mineral">
              Olivario Software · Atendimento Corporativo
            </p>
          </div>
        </div>

        <p className="text-sm text-slate-mineral leading-relaxed mb-6">
          Quer desenvolver um sistema sob medida, implementar agentes de Inteligência Artificial ou automatizar processos internos? Entre em contato direto com nossa equipe.
        </p>

        <div className="space-y-3">
          <div className="flex items-center justify-between p-3.5 rounded-md bg-carbon border border-mineral">
            <div>
              <p className="font-mono text-[10.5px] uppercase tracking-wider text-slate-mineral">
                E-mail Comercial
              </p>
              <p className="text-sm font-semibold text-ice mt-0.5">{email}</p>
            </div>
            <button
              onClick={handleCopy}
              className="px-3 py-1.5 rounded-md bg-surface hover:bg-surface-deep border border-mineral text-xs text-ice inline-flex items-center gap-1.5 transition-colors"
            >
              {copied ? (
                <>
                  <Check className="w-3.5 h-3.5 text-petrol" strokeWidth={2} />
                  Copiado
                </>
              ) : (
                <>
                  <Copy className="w-3.5 h-3.5 text-slate-mineral" strokeWidth={1.75} />
                  Copiar
                </>
              )}
            </button>
          </div>

          <a
            href={`mailto:${email}?subject=Diagnostico%20Empresarial%20-%20Olivario%20Software`}
            className="w-full py-3 rounded-md bg-petrol hover:bg-petrol-hover text-[#081312] font-semibold text-sm flex items-center justify-center gap-2 transition-colors"
          >
            <Mail className="w-4 h-4" strokeWidth={1.75} />
            Enviar E-mail Agora
          </a>
        </div>
      </div>
    </div>
  );
}
