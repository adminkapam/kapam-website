"use client";
import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import PrivacyModal from "./PrivacyModal";

export default function Footer() {
  const [privacyOpen, setPrivacyOpen] = useState(false);

  return (
    <footer id="footer" className="bg-kapam-dark text-white pt-16 pb-8 border-t border-white/10">
      <div className="container mx-auto px-6 md:px-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mb-12">
          
          {/* Brand & Address */}
          <div className="space-y-6">
            <div className="flex items-center gap-2">
              <span className="text-2xl font-bold tracking-widest text-white">KAPAM</span>
            </div>
            <p className="text-gray-300 text-sm leading-relaxed max-w-xs">
              Gestão de recursos com independência, ética e foco no longo prazo.
            </p>
            <div className="text-gray-300 text-sm space-y-1">
              <p>Florianópolis - SC</p>
              <p>Brasil</p>
            </div>
          </div>

          {/* Contact */}
          <div className="space-y-6">
             <h4 className="text-lg font-semibold tracking-wide border-b border-white/10 pb-2 inline-block">Contato</h4>
             <ul className="space-y-3 text-sm text-gray-300">
               <li className="flex items-center gap-3">
                 <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-5 h-5 opacity-70">
                   <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 6.75c0 8.284 6.716 15 15 15h2.25a2.25 2.25 0 002.25-2.25v-1.372c0-.516-.351-.966-.852-1.091l-4.423-1.106c-.44-.11-.902.055-1.173.417l-.97 1.293c-.282.376-.769.542-1.21.38a12.035 12.035 0 01-7.143-7.143c-.162-.441.004-.928.38-1.21l1.293-.97c.363-.271.527-.734.417-1.173L6.963 3.102a1.125 1.125 0 00-1.091-.852H4.5A2.25 2.25 0 002.25 4.5v2.25z" />
                 </svg>
                 <span>(48) 3037-4440</span>
               </li>
               <li className="flex items-center gap-3">
                 <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-5 h-5 opacity-70">
                   <path strokeLinecap="round" strokeLinejoin="round" d="M21.75 6.75v10.5a2.25 2.25 0 01-2.25 2.25h-15a2.25 2.25 0 01-2.25-2.25V6.75m19.5 0A2.25 2.25 0 0019.5 4.5h-15a2.25 2.25 0 00-2.25 2.25m19.5 0v.243a2.25 2.25 0 01-1.07 1.916l-7.5 4.615a2.25 2.25 0 01-2.36 0L3.32 8.91a2.25 2.25 0 01-1.07-1.916V6.75" />
                 </svg>
                 <a href="mailto:contato@kapam.com.br" className="hover:text-white transition-colors">contato@kapam.com.br</a>
               </li>
             </ul>
          </div>
          
          {/* Seals */}
          <div className="flex flex-col items-start justify-start md:items-end">
            <h4 className="text-lg font-semibold tracking-wide border-b border-white/10 pb-2 inline-block mb-6">Regulação</h4>
            <div className="bg-white/5 p-4 rounded-lg backdrop-blur-sm">
              <Image 
                src="/images/anbima-seal.png" 
                alt="Selo Autorregulação ANBIMA Gestão de Recursos" 
                width={120} 
                height={120}
                className="opacity-90 grayscale hover:grayscale-0 transition-all duration-500"
              />
            </div>
          </div>
        </div>
        
        {/* Disclaimer & Bottom Bar */}
        <div className="border-t border-white/10 pt-8 mt-8 text-xs text-gray-500 text-justify space-y-4 font-light">
          <p>
            O conteúdo deste website não constitui oferta de venda de cotas de fundos de investimento ou de qualquer valor mobiliário, nem recomendação de investimento.
            A rentabilidade passada não representa garantia de rentabilidade futura. Investimentos em fundos não são garantidos pelo administrador, pelo gestor, por qualquer mecanismo de seguro ou, ainda, pelo Fundo Garantidor de Créditos - FGC.
          </p>
          <div className="flex flex-col md:flex-row justify-between items-center gap-4 pt-4 text-center">
            <p>&copy; {new Date().getFullYear()} KAPAM Gestora de Recursos Ltda. Todos os direitos reservados.</p>
            <button 
              onClick={() => setPrivacyOpen(true)}
              className="text-gray-400 hover:text-white transition-colors underline decoration-dotted underline-offset-4"
            >
              Política de Privacidade
            </button>
          </div>
        </div>
      </div>

      <PrivacyModal isOpen={privacyOpen} onClose={() => setPrivacyOpen(false)} />
    </footer>
  );
}
