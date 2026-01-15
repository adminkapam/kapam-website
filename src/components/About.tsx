import React from "react";

export default function About() {
  return (
    <section id="about" className="py-20 md:py-28 bg-white">
      <div className="container mx-auto px-6 md:px-12">
        <div className="flex flex-col md:flex-row gap-12 items-center">
          {/* Text Content */}
          <div className="md:w-1/2 space-y-6">
            <h2 className="text-3xl md:text-4xl font-light text-kapam-dark tracking-wide">
              Quem <span className="font-bold">Somos</span>
            </h2>
            <div className="w-16 h-1 bg-kapam rounded-full"></div>
            
            <div className="text-gray-600 leading-relaxed text-lg space-y-4">
              <p>
                A <strong>KAPAM</strong> é uma gestora de recursos independente, fundada em 2023, com o propósito de oferecer soluções de investimento sofisticadas e personalizadas.
              </p>
              <p>
                Nossa atuação é pautada pela excelência técnica, transparência e alinhamento total de interesses com nossos clientes. Acreditamos que a preservação do capital é o primeiro passo para a construção de um patrimônio sólido a longo prazo.
              </p>
              <p>
                Com uma equipe experiente e dedicada, buscamos constantemente as melhores oportunidades no mercado financeiro, sempre respeitando o perfil e os objetivos de cada investidor.
              </p>
            </div>
          </div>

          {/* Minimalist Visual/Image Placeholder */}
          <div className="md:w-1/2 flex justify-center">
            <div className="relative w-full max-w-md aspect-square bg-gray-50 rounded-2xl overflow-hidden shadow-lg border border-gray-100 flex items-center justify-center p-8">
               {/* Abstract pattern or image */}
               <div className="grid grid-cols-2 gap-4 w-full h-full opacity-20">
                  <div className="bg-kapam rounded-tl-3xl"></div>
                  <div className="bg-kapam-dark rounded-tr-3xl"></div>
                  <div className="bg-kapam-dark rounded-bl-3xl"></div>
                  <div className="bg-kapam rounded-br-3xl"></div>
               </div>
               <div className="absolute inset-0 flex items-center justify-center">
                 <span className="text-6xl font-serif text-kapam/30 font-bold italic">K</span>
               </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
