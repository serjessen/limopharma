import React from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Shield, Award, Users, Clock } from "lucide-react";

const features = [
  {
    icon: Shield,
    title: "Qualidade Garantida",
    description: "Todos os produtos seguem rigorosos padrões de qualidade e são certificados pela ANVISA."
  },
  {
    icon: Award,
    title: "Excelência Farmacêutica",
    description: "15 anos de experiência em manipulação de medicamentos personalizados."
  },
  {
    icon: Users,
    title: "Atendimento Personalizado",
    description: "Equipe especializada para orientar sobre o melhor tratamento para você."
  },
  {
    icon: Clock,
    title: "Entrega Rápida",
    description: "Entregamos seus medicamentos com agilidade e segurança em toda a região."
  }
];

export default function AboutSection() {
  return (
    <section className="py-20 lg:py-24 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">
            Por que escolher a 
            <span className="gradient-text"> LimoPharma</span>?
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Comprometidos com sua saúde e bem-estar, oferecemos soluções farmacêuticas 
            personalizadas com a mais alta qualidade e segurança.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {features.map((feature, index) => (
            <Card key={index} className="group hover:shadow-luxury transition-all duration-300 border-0 bg-gradient-to-br from-white to-gray-50/50">
              <CardContent className="p-8 text-center">
                <div className="w-16 h-16 mx-auto mb-6 bg-gradient-to-br from-emerald-100 to-blue-100 rounded-2xl flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                  <feature.icon className="w-8 h-8 text-emerald-600" />
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-4">
                  {feature.title}
                </h3>
                <p className="text-gray-600 leading-relaxed">
                  {feature.description}
                </p>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="mt-20 bg-gradient-to-r from-emerald-50 to-blue-50 rounded-3xl p-8 lg:p-12">
          <div className="grid lg:grid-cols-2 gap-8 items-center">
            <div>
              <h3 className="text-2xl lg:text-3xl font-bold text-gray-900 mb-4">
                Farmácia de Manipulação Especializada
              </h3>
              <p className="text-gray-600 text-lg leading-relaxed mb-6">
                Com mais de 15 anos no mercado farmacêutico, a LimoPharma se especializou 
                em criar fórmulas personalizadas que atendem às necessidades específicas 
                de cada paciente, sempre com os mais altos padrões de qualidade.
              </p>
              <div className="flex flex-wrap gap-4">
                <div className="bg-white px-4 py-2 rounded-full shadow-sm">
                  <span className="text-emerald-600 font-semibold">✓ Certificação ANVISA</span>
                </div>
                <div className="bg-white px-4 py-2 rounded-full shadow-sm">
                  <span className="text-emerald-600 font-semibold">✓ Farmacêuticos Especializados</span>
                </div>
                <div className="bg-white px-4 py-2 rounded-full shadow-sm">
                  <span className="text-emerald-600 font-semibold">✓ Entrega 24h</span>
                </div>
              </div>
            </div>
            <div className="relative">
              <img 
                src="https://images.unsplash.com/photo-1582750433449-648ed127bb54?w=600&h=400&fit=crop&crop=center" 
                alt="Farmacêutico preparando medicação"
                className="w-full h-72 object-cover rounded-2xl shadow-luxury"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}