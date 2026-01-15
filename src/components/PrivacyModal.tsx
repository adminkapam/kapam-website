"use strict";
import React from "react";

interface PrivacyModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function PrivacyModal({ isOpen, onClose }: PrivacyModalProps) {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 sm:p-6">
      <div 
        className="fixed inset-0 bg-black/60 backdrop-blur-sm transition-opacity" 
        onClick={onClose}
      />
      <div className="relative w-full max-w-2xl transform overflow-hidden rounded-lg bg-white shadow-2xl transition-all max-h-[90vh] flex flex-col">
        <div className="flex items-center justify-between border-b border-gray-100 px-6 py-4">
          <h3 className="text-xl font-semibold text-kapam">Política de Privacidade</h3>
          <button
            onClick={onClose}
            className="rounded-full p-1 text-gray-400 hover:bg-gray-100 hover:text-gray-600 transition-colors"
          >
            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-6 h-6">
              <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>
        
        <div className="p-6 overflow-y-auto">
          <div className="space-y-4 text-gray-600 text-sm leading-relaxed">
            <p>
              A <strong>KAPAM GESTORA DE RECURSOS LTDA.</strong> ("KAPAM") tem o compromisso de proteger a sua privacidade e os seus dados pessoais.
            </p>
            <p>
              Esta Política de Privacidade descreve como coletamos, usamos e protegemos as informações que você nos fornece ao utilizar nosso site e serviços, em conformidade com a Lei Geral de Proteção de Dados (LGPD - Lei nº 13.709/2018).
            </p>

            <h4 className="font-bold text-gray-900 mt-4">1. Coleta de Dados</h4>
            <p>
              Coletamos informações que você nos fornece diretamente, como nome, e-mail e telefone, ao preencher formulários de contato ou cadastros em nosso site. Também podemos coletar dados automaticamente através de cookies para melhorar sua experiência de navegação.
            </p>

            <h4 className="font-bold text-gray-900 mt-4">2. Uso das Informações</h4>
            <p>
              Utilizamos seus dados para:
              <ul className="list-disc pl-5 mt-2 space-y-1">
                <li>Responder a suas solicitações e dúvidas;</li>
                <li>Enviar informações sobre nossos produtos e serviços, quando autorizado;</li>
                <li>Cumprir obrigações legais e regulatórias (como normas da CVM e ANBIMA).</li>
              </ul>
            </p>

            <h4 className="font-bold text-gray-900 mt-4">3. Compartilhamento</h4>
            <p>
              A KAPAM não vende seus dados pessoais. Podemos compartilhar informações com prestadores de serviços estritamente para a execução de nossas atividades ou quando exigido por lei.
            </p>

            <h4 className="font-bold text-gray-900 mt-4">4. Seus Direitos</h4>
            <p>
              Você tem o direito de solicitar o acesso, correção, anonimização ou exclusão de seus dados pessoais, bem como revogar o consentimento para o tratamento de dados, a qualquer momento, entrando em contato conosco.
            </p>
            
            <h4 className="font-bold text-gray-900 mt-4">5. Contato</h4>
            <p>
              Para dúvidas sobre esta política, entre em contato através do e-mail: <a href="mailto:contato@kapam.com.br" className="text-kapam hover:underline">contato@kapam.com.br</a>.
            </p>
          </div>
        </div>

        <div className="border-t border-gray-100 bg-gray-50 px-6 py-4 flex justify-end">
          <button
            onClick={onClose}
            className="rounded-md bg-kapam px-4 py-2 text-sm font-medium text-white shadow-sm hover:bg-kapam-dark focus:outline-none focus:ring-2 focus:ring-kapam focus:ring-offset-2 transition-colors"
          >
            Entendi
          </button>
        </div>
      </div>
    </div>
  );
}
