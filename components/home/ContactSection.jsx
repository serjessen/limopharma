import React from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Phone, Mail, MapPin } from "lucide-react";

export default function ContactSection() {
  return (
    <section id="contato" className="py-20 lg:py-24 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-3xl lg:text-4xl font-bold text-gray-800 mb-4">
            Entre em <span className="text-primary-green">Contato</span>
          </h2>
          <p className="text-lg text-gray-600 max-w-3xl mx-auto">
            Tem alguma dúvida ou precisa de uma fórmula específica? Fale com nossa equipe.
          </p>
        </div>

        <div className="grid lg:grid-cols-5 gap-12 bg-gray-50 p-8 rounded-2xl">
          <div className="lg:col-span-2 space-y-8">
            <h3 className="text-2xl font-bold text-gray-800">
              Informações de Contato
            </h3>
            <div className="space-y-6">
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 bg-primary-green/10 rounded-lg flex items-center justify-center">
                    <Phone className="w-5 h-5 text-primary-green" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-gray-800">Telefone & WhatsApp</h4>
                    <p className="text-gray-600">(11) 99999-9999</p>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 bg-primary-green/10 rounded-lg flex items-center justify-center">
                    <Mail className="w-5 h-5 text-primary-green" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-gray-800">Email</h4>
                    <p className="text-gray-600">contato@limopharma.com</p>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 bg-primary-green/10 rounded-lg flex items-center justify-center">
                    <MapPin className="w-5 h-5 text-primary-green" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-gray-800">Endereço</h4>
                    <p className="text-gray-600">Rua das Flores, 123, São Paulo - SP</p>
                  </div>
                </div>
            </div>
          </div>
          <div className="lg:col-span-3">
             <form className="space-y-4">
                <div className="grid md:grid-cols-2 gap-4">
                  <Input placeholder="Seu nome" className="bg-white"/>
                  <Input type="email" placeholder="Seu email" className="bg-white"/>
                </div>
                <Textarea placeholder="Sua mensagem..." rows={5} className="bg-white"/>
                <Button className="w-full bg-primary-green hover:bg-primary-green-dark py-3">
                  Enviar Mensagem
                </Button>
              </form>
          </div>
        </div>
      </div>
    </section>
  );
}