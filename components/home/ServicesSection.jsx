import React from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Pill, Heart, Sparkles, Leaf, Phone, MessageCircle } from "lucide-react";

const services = [
  {
    icon: Pill,
    title: "Medicamentos Personalizados",
    description: "Fórmulas desenvolvidas especificamente para suas necessidades médicas.",
    color: "from-blue-500 to-blue-600"
  },
  {
    icon: Heart,
    title: "Suplementos Nutricionais",
    description: "Vitaminas e minerais manipulados para potencializar sua saúde.",
    color: "from-red-500 to-pink-600"
  },
  {
    icon: Sparkles,
    title: "Cosméticos Manipulados",
    description: "Produtos de beleza personalizados para seu tipo de pele.",
    color: "from-purple-500 to-pink-600"
  },
  {
    icon: Leaf,
    title: "Fitoterápicos",
    description: "Medicamentos naturais com toda a eficácia da natureza.",
    color: "from-green-500 to-emerald-600"
  }
];

export default function ServicesSection() {
  return (
    <section className="py-20 lg:py-24 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">
            Nossos <span className="gradient-text">Serviços</span>
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Oferecemos uma gama completa de soluções farmacêuticas personalizadas
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 mb-16">
          {services.map((service, index) => (
            <Card key={index} className="group text-center hover:shadow-luxury transition-all duration-300 border-0">
              <CardContent className="p-8">
                <div className={`w-20 h-20 mx-auto mb-6 bg-gradient-to-r ${service.color} rounded-full flex items-center justify-center group-hover:scale-110 transition-transform duration-300 shadow-lg`}>
                  <service.icon className="w-10 h-10 text-white" />
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-4">
                  {service.title}
                </h3>
                <p className="text-gray-600 leading-relaxed">
                  {service.description}
                </p>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="bg-gradient-to-r from-emerald-600 to-blue-600 rounded-3xl p-8 lg:p-12 text-white text-center">
          <h3 className="text-2xl lg:text-3xl font-bold mb-4">
            Precisa de uma consulta personalizada?
          </h3>
          <p className="text-xl text-emerald-100 mb-8 max-w-2xl mx-auto">
            Nossa equipe de farmacêuticos está pronta para desenvolver a solução ideal para você.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button size="lg" className="bg-white text-emerald-600 hover:bg-gray-50 px-8 py-4">
              <Phone className="w-5 h-5 mr-2" />
              Ligar Agora
            </Button>
            <Button size="lg" variant="outline" className="border-white text-white hover:bg-white hover:text-emerald-600 px-8 py-4">
              <MessageCircle className="w-5 h-5 mr-2" />
              WhatsApp
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}