import React from "react";
import { Link } from "react-router-dom";
import { createPageUrl } from "@/utils";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { ShoppingCart, ArrowRight } from "lucide-react";
import { Skeleton } from "@/components/ui/skeleton";
import { useCart } from '../cart/CartContext';

const categoryColors = {
  suplementos: "bg-green-100 text-green-700",
  cosmeticos: "bg-pink-100 text-pink-700", 
  medicamentos: "bg-blue-100 text-blue-700",
  fitoterapicos: "bg-purple-100 text-purple-700",
  outros: "bg-gray-100 text-gray-700"
};

export default function FeaturedProducts({ products, loading }) {
  const { addToCart } = useCart();
  
  return (
    <section id="produtos" className="py-20 lg:py-24 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-3xl lg:text-4xl font-bold text-gray-800 mb-4">
            Nossos Produtos em <span className="text-primary-green">Destaque</span>
          </h2>
          <p className="text-lg text-gray-600 max-w-3xl mx-auto">
            Conheça nossa seleção especial de produtos manipulados para seu bem-estar.
          </p>
        </div>

        {loading ? (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {Array(6).fill(0).map((_, i) => (
              <Card key={i} className="overflow-hidden">
                <Skeleton className="h-48 w-full" />
                <CardContent className="p-6">
                  <Skeleton className="h-4 w-20 mb-2" />
                  <Skeleton className="h-6 w-full mb-2" />
                  <Skeleton className="h-4 w-3/4 mb-4" />
                  <div className="flex justify-between items-center">
                    <Skeleton className="h-6 w-16" />
                    <Skeleton className="h-10 w-36" />
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        ) : products.length === 0 ? (
          <div className="text-center py-12">
            <div className="w-24 h-24 mx-auto mb-6 bg-gray-100 rounded-full flex items-center justify-center">
              <ShoppingCart className="w-12 h-12 text-gray-400" />
            </div>
            <h3 className="text-xl font-semibold text-gray-600 mb-2">
              Nenhum produto em destaque
            </h3>
            <p className="text-gray-500">
              Os produtos em destaque aparecerão aqui em breve.
            </p>
          </div>
        ) : (
          <>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              {products.slice(0, 6).map((product) => (
                <Card key={product.id} className="group overflow-hidden hover:shadow-xl transition-all duration-300 border-gray-200 bg-white">
                  <div className="relative overflow-hidden">
                    <img 
                      src={product.image_url || 'https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?w=400&h=300&fit=crop'}
                      alt={product.name}
                      className="w-full h-48 object-cover group-hover:scale-110 transition-transform duration-300"
                    />
                    <div className="absolute top-4 right-4">
                      <Badge className={`${categoryColors[product.category]} border-0 shadow-sm`}>
                        {product.category}
                      </Badge>
                    </div>
                  </div>
                  
                  <CardContent className="p-6">
                    <h3 className="text-lg font-bold text-gray-800 mb-2 h-14 group-hover:text-primary-green transition-colors">
                      {product.name}
                    </h3>
                    
                    <p className="text-gray-600 text-sm mb-4 line-clamp-2 h-10">
                      {product.description}
                    </p>
                    
                    <div className="flex justify-between items-center mt-4">
                      <div>
                        <span className="text-2xl font-bold text-gray-800">
                          R$ {product.price?.toFixed(2)}
                        </span>
                      </div>
                      
                      <Button size="sm" onClick={() => addToCart(product)} className="bg-primary-green hover:bg-primary-green-dark">
                        <ShoppingCart className="w-4 h-4 mr-2" />
                        Adicionar
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
            
            {/* Ver mais produtos */}
            <div className="text-center mt-12">
              <Link to={createPageUrl("Catalog")}>
                <Button size="lg" variant="outline" className="border-primary-green text-primary-green hover:bg-primary-green hover:text-white px-8 py-4">
                  Ver Todos os Produtos
                  <ArrowRight className="w-5 h-5 ml-2" />
                </Button>
              </Link>
            </div>
          </>
        )}
      </div>
    </section>
  );
}