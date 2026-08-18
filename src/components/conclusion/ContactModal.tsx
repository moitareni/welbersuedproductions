import React, { useState } from 'react';

interface ContactModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const ContactModal: React.FC<ContactModalProps> = ({ isOpen, onClose }) => {
  const [formData, setFormData] = useState({
    name: '',
    artistName: '',
    email: '',
    phone: '',
    message: '',
    serviceType: 'Produção Completa',
  });

  const [submitted, setSubmitted] = useState(false);

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => {
      setSubmitted(false);
      onClose();
    }, 2000);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md animate-fadeIn">
      <div className="relative w-full max-w-xl glass-panel p-6 sm:p-10 border border-brand-red/30 bg-onyx-300">
        {/* Close Button */}
        <button
          onClick={onClose}
          aria-label="Fechar"
          className="absolute top-6 right-6 w-9 h-9 bg-white/5 hover:bg-brand-red text-platinum hover:text-white flex items-center justify-center transition-all"
        >
          ✕
        </button>

        {submitted ? (
          <div className="text-center py-12 space-y-4">
            <div className="w-14 h-14 bg-brand-red/20 text-brand-red flex items-center justify-center mx-auto text-2xl border border-brand-red/50">
              ✓
            </div>
            <h3 className="font-brand-title text-2xl text-platinum uppercase">
              MENSAGEM ENVIADA!
            </h3>
            <p className="text-xs sm:text-sm text-platinum/70 uppercase font-normal">
              WELBER SUED ENTRARÁ EM CONTATO EM BREVE PARA CONVERSAR SOBRE SEU PROJETO.
            </p>
          </div>
        ) : (
          <div className="space-y-6">
            <div className="space-y-2">
              <span className="text-[11px] uppercase tracking-[0.25em] text-brand-red font-normal">
                VAMOS PRODUZIR JUNTOS
              </span>
              <h3 className="font-brand-title text-2xl sm:text-3xl text-platinum uppercase">
                INICIAR PRODUÇÃO
              </h3>
              <p className="text-xs sm:text-sm text-platinum/70 uppercase font-normal">
                CONTE SOBRE A SUA MÚSICA, REFERÊNCIAS OU ENVIE O LINK DA SUA DEMO.
              </p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-[11px] uppercase tracking-wider text-platinum/70 mb-1.5 font-normal">
                    SEU NOME *
                  </label>
                  <input
                    type="text"
                    required
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    className="w-full px-4 py-2.5 bg-onyx-500 border border-white/10 text-platinum text-xs sm:text-sm uppercase focus:border-brand-red focus:outline-none transition-colors"
                    placeholder="EX: JOÃO SILVA"
                  />
                </div>
                <div>
                  <label className="block text-[11px] uppercase tracking-wider text-platinum/70 mb-1.5 font-normal">
                    NOME ARTÍSTICO / BANDA
                  </label>
                  <input
                    type="text"
                    value={formData.artistName}
                    onChange={(e) => setFormData({ ...formData, artistName: e.target.value })}
                    className="w-full px-4 py-2.5 bg-onyx-500 border border-white/10 text-platinum text-xs sm:text-sm uppercase focus:border-brand-red focus:outline-none transition-colors"
                    placeholder="EX: DETRITO ESPACIAL"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-[11px] uppercase tracking-wider text-platinum/70 mb-1.5 font-normal">
                    E-MAIL *
                  </label>
                  <input
                    type="email"
                    required
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    className="w-full px-4 py-2.5 bg-onyx-500 border border-white/10 text-platinum text-xs sm:text-sm focus:border-brand-red focus:outline-none transition-colors"
                    placeholder="contato@artista.com"
                  />
                </div>
                <div>
                  <label className="block text-[11px] uppercase tracking-wider text-platinum/70 mb-1.5 font-normal">
                    WHATSAPP *
                  </label>
                  <input
                    type="tel"
                    required
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    className="w-full px-4 py-2.5 bg-onyx-500 border border-white/10 text-platinum text-xs sm:text-sm focus:border-brand-red focus:outline-none transition-colors"
                    placeholder="(11) 99999-9999"
                  />
                </div>
              </div>

              <div>
                <label className="block text-[11px] uppercase tracking-wider text-platinum/70 mb-1.5 font-normal">
                  TIPO DE SERVIÇO
                </label>
                <select
                  value={formData.serviceType}
                  onChange={(e) => setFormData({ ...formData, serviceType: e.target.value })}
                  className="w-full px-4 py-2.5 bg-onyx-500 border border-white/10 text-platinum text-xs sm:text-sm uppercase focus:border-brand-red focus:outline-none transition-colors"
                >
                  <option value="Produção Completa">PRODUÇÃO MUSICAL COMPLETA</option>
                  <option value="Gravação">GRAVAÇÃO EM ESTÚDIO</option>
                  <option value="Mixagem e Masterização">MIXAGEM & MASTERIZAÇÃO</option>
                  <option value="Arranjo e Direção">ARRANJO & DIREÇÃO MUSICAL</option>
                </select>
              </div>

              <div>
                <label className="block text-[11px] uppercase tracking-wider text-platinum/70 mb-1.5 font-normal">
                  MENSAGEM / LINK DA DEMO
                </label>
                <textarea
                  rows={3}
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  className="w-full px-4 py-2.5 bg-onyx-500 border border-white/10 text-platinum text-xs sm:text-sm uppercase focus:border-brand-red focus:outline-none transition-colors resize-none"
                  placeholder="CONTE UM POUCO SOBRE SUA IDEIA, PRAZO OU COMPARTILHE UM LINK..."
                />
              </div>

              <button
                type="submit"
                className="w-full py-3.5 bg-brand-red hover:bg-brand-red-bright text-white font-normal text-[11px] uppercase tracking-[0.25em] transition-all duration-300 active:scale-[0.98]"
              >
                ENVIAR MENSAGEM PARA WELBER SUED
              </button>
            </form>
          </div>
        )}
      </div>
    </div>
  );
};
