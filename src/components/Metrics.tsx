import React from "react";

export default function Metrics() {
  const metrics = [
    { value: "2023", label: "Ano de Fundação" },
    { value: "+230M", label: "Recursos sob Gestão" },
    { value: "+40", label: "Clientes" },
  ];

  return (
    <section className="bg-kapam text-white py-16">
      <div className="container mx-auto px-6 md:px-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center divide-y md:divide-y-0 md:divide-x divide-white/20">
          {metrics.map((metric, index) => (
            <div key={index} className="pt-8 md:pt-0 px-4">
              <div className="text-4xl md:text-5xl font-bold tracking-tight mb-2">
                {metric.value}
              </div>
              <div className="text-sm md:text-base font-light tracking-wider uppercase text-white/80">
                {metric.label}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
