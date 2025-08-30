import React from 'react';
import { Link } from 'react-router-dom';
import { createPageUrl } from '@/utils';
import { Shield } from 'lucide-react';

const logoUrl = "https://qtrypzzcjebvfcihiynt.supabase.co/storage/v1/object/public/base44-prod/public/db446af42_425744702_7075464542550220_5628280576321234304_n.jpg";

export default function Footer() {
    return (
        <footer className="bg-white border-t border-border-color mt-16">
            <div className="max-w-7xl mx-auto px-6 py-12">
                <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
                    <div className="space-y-4">
                        <Link to={createPageUrl("Home")} className="flex items-center gap-3">
                            <img src={logoUrl} alt="LimoPharma Logo" className="h-12 w-12" />
                            <span className="text-xl font-bold text-zinc-800">LimoPharma</span>
                        </Link>
                        <p className="text-text-light">
                            Sua saúde em boas mãos. Farmácia de manipulação com qualidade e confiança.
                        </p>
                    </div>

                    <div>
                        <h3 className="font-semibold text-text-dark mb-4">Navegação</h3>
                        <ul className="space-y-2">
                            <li><Link to={createPageUrl("Home")} className="text-text-light hover:text-primary-green">Início</Link></li>
                            <li><a href="#produtos" className="text-text-light hover:text-primary-green">Produtos</a></li>
                            <li><a href="#contato" className="text-text-light hover:text-primary-green">Contato</a></li>
                        </ul>
                    </div>
                    
                    <div>
                        <h3 className="font-semibold text-text-dark mb-4">Contato</h3>
                        <ul className="space-y-2 text-text-light">
                            <li>contato@limopharma.com</li>
                            <li>(11) 99999-9999</li>
                            <li>Rua das Flores, 123, São Paulo - SP</li>
                        </ul>
                    </div>

                    <div>
                         <h3 className="font-semibold text-text-dark mb-4">Acesso Restrito</h3>
                        <Link to={createPageUrl("AdminAuth")} className="text-text-light hover:text-primary-green flex items-center gap-2">
                            <Shield className="w-4 h-4" />
                            Área do Administrador
                        </Link>
                    </div>
                </div>

                <div className="mt-12 border-t border-border-color pt-8 text-center text-sm text-gray-500">
                    <p>&copy; {new Date().getFullYear()} LimoPharma. Todos os direitos reservados.</p>
                </div>
            </div>
        </footer>
    );
}