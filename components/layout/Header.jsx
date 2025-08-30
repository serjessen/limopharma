import React, { useState } from "react";
import { Link } from "react-router-dom";
import { createPageUrl } from "@/utils";
import { useCart } from "../cart/CartContext";
import { ShoppingCart, Menu, X } from "lucide-react";
import { Button } from "@/components/ui/button";

const logoUrl = "https://qtrypzzcjebvfcihiynt.supabase.co/storage/v1/object/public/base44-prod/public/db446af42_425744702_7075464542550220_5628280576321234304_n.jpg";

export default function Header() {
  const { cartCount, setIsCartOpen } = useCart();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 bg-white/95 backdrop-blur-md shadow-sm border-b border-gray-200">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex justify-between items-center h-20">
          <Link to={createPageUrl("Home")} className="flex items-center gap-4 group">
            <img src={logoUrl} alt="LimoPharma Logo" className="h-14 w-14 rounded-lg shadow-sm group-hover:shadow-md transition-shadow" />
            <span className="text-2xl font-bold text-zinc-800 tracking-tight group-hover:text-primary-green transition-colors">
              LimoPharma
            </span>
          </Link>

          <nav className="hidden md:flex items-center gap-8">
            <Link 
              to={createPageUrl("Home")} 
              className="text-lg font-medium text-gray-600 hover:text-primary-green transition-colors duration-200 relative group"
            >
              Início
              <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-primary-green transition-all group-hover:w-full"></span>
            </Link>
            <Link 
              to={createPageUrl("Catalog")} 
              className="text-lg font-medium text-gray-600 hover:text-primary-green transition-colors duration-200 relative group"
            >
              Catálogo
              <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-primary-green transition-all group-hover:w-full"></span>
            </Link>
            <a 
              href="#contato" 
              className="text-lg font-medium text-gray-600 hover:text-primary-green transition-colors duration-200 relative group"
            >
              Contato
              <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-primary-green transition-all group-hover:w-full"></span>
            </a>
          </nav>

          <div className="flex items-center gap-4">
            <Button 
              variant="ghost" 
              size="icon" 
              onClick={() => setIsCartOpen(true)} 
              className="relative hover:bg-primary-green/10 w-12 h-12 rounded-full transition-all duration-200"
            >
              <ShoppingCart className="w-6 h-6 text-gray-700" />
              {cartCount > 0 && (
                <span className="absolute -top-1 -right-1 flex h-6 w-6 items-center justify-center rounded-full bg-primary-green text-xs font-bold text-white shadow-lg animate-pulse">
                  {cartCount}
                </span>
              )}
            </Button>
            
            <Button
              variant="ghost"
              size="icon"
              className="md:hidden w-12 h-12 rounded-full"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </Button>
          </div>
        </div>

        {/* Mobile menu */}
        {mobileMenuOpen && (
          <div className="md:hidden border-t bg-white py-6">
            <nav className="flex flex-col space-y-4">
              <Link 
                to={createPageUrl("Home")} 
                className="text-lg font-medium text-gray-600 hover:text-primary-green transition-colors px-2"
                onClick={() => setMobileMenuOpen(false)}
              >
                Início
              </Link>
              <Link 
                to={createPageUrl("Catalog")} 
                className="text-lg font-medium text-gray-600 hover:text-primary-green transition-colors px-2"
                onClick={() => setMobileMenuOpen(false)}
              >
                Catálogo
              </Link>
              <a 
                href="#contato" 
                className="text-lg font-medium text-gray-600 hover:text-primary-green transition-colors px-2"
                onClick={() => setMobileMenuOpen(false)}
              >
                Contato
              </a>
            </nav>
          </div>
        )}
      </div>
    </header>
  );
}