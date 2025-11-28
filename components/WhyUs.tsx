import React from 'react';
import { MapPin, AlertTriangle, Headphones } from 'lucide-react';

const WhyUs: React.FC = () => {
  const features = [
    {
      icon: <MapPin className="w-12 h-12 text-blue-600" />,
      title: "Ubicación Precisa 24/7",
      description: "Margen de error menor a 5 metros y visualización en tiempo real. Sepa exactamente dónde está su activo.",
    },
    {
      icon: <AlertTriangle className="w-12 h-12 text-red-500" />,
      title: "Alertas Inteligentes",
      description: "Notificaciones instantáneas por exceso de velocidad y salida de geocercas configurables.",
    },
    {
      icon: <Headphones className="w-12 h-12 text-purple-600" />,
      title: "Soporte Dedicado",
      description: "Soporte personalizado con respuesta garantizada en menos de 15 minutos vía WhatsApp.",
    }
  ];

  return (
    <section id="beneficios" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl font-bold text-gray-900 sm:text-4xl uppercase">Beneficios Clave</h2>
          <div className="w-24 h-1 bg-blue-600 mx-auto mt-4 rounded-full"></div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
          {features.map((feature, index) => (
            <div key={index} className="flex flex-col items-center text-center p-6 rounded-xl hover:shadow-xl transition-shadow duration-300 bg-gray-50 border border-gray-100">
              <div className="mb-6 p-4 bg-white rounded-full shadow-sm">
                {feature.icon}
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">{feature.title}</h3>
              <p className="text-gray-600 leading-relaxed">
                {feature.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default WhyUs;