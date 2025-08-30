import React from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Skeleton } from "@/components/ui/skeleton";
import { Edit, Trash2, Eye, Star } from "lucide-react";

const categoryColors = {
  suplementos: "bg-green-100 text-green-700 border-green-200",
  cosmeticos: "bg-pink-100 text-pink-700 border-pink-200", 
  medicamentos: "bg-blue-100 text-blue-700 border-blue-200",
  fitoterapicos: "bg-purple-100 text-purple-700 border-purple-200",
  outros: "bg-gray-100 text-gray-700 border-gray-200"
};

const categoryLabels = {
  suplementos: "Suplementos",
  cosmeticos: "Cosméticos",
  medicamentos: "Medicamentos",
  fitoterapicos: "Fitoterápicos",
  outros: "Outros"
};

export default function ProductsList({ products, loading, onEdit, onDelete }) {
  if (loading) {
    return <Skeleton className="h-64 w-full" />;
  }

  return (
    <Card className="shadow-lg border-0 bg-white">
      <CardHeader>
        <CardTitle className="text-primary-green">
          Lista de Produtos ({products.length})
        </CardTitle>
      </CardHeader>
      
      <CardContent>
        {products.length === 0 ? (
          <div className="text-center py-12">
            <p className="text-gray-500">Nenhum produto cadastrado.</p>
          </div>
        ) : (
          <div className="space-y-3">
            {products.map((product) => (
              <div 
                key={product.id}
                className="flex gap-4 p-3 border rounded-lg hover:bg-gray-50 transition-colors"
              >
                <img 
                  src={product.image_url || 'https://via.placeholder.com/80'}
                  alt={product.name}
                  className="w-20 h-20 object-cover rounded-md"
                />
                
                <div className="flex-1 min-w-0">
                  <h3 className="font-semibold text-gray-800 truncate">
                    {product.name}
                  </h3>
                  <p className="text-sm text-gray-500 mb-2 line-clamp-1">
                    {product.description}
                  </p>
                  <div className="flex items-center gap-2">
                    <Badge className={`${categoryColors[product.category]} text-xs`}>
                      {categoryLabels[product.category]}
                    </Badge>
                    {product.is_featured && (
                      <Badge variant="secondary" className="bg-yellow-100 text-yellow-800 text-xs">
                        <Star className="w-3 h-3 mr-1"/> Destaque
                      </Badge>
                    )}
                  </div>
                </div>
                
                <div className="flex items-center gap-2">
                    <span className="text-lg font-bold text-gray-800 w-24 text-right">
                      R$ {product.price?.toFixed(2)}
                    </span>
                    <Button
                        size="icon"
                        variant="ghost"
                        onClick={() => onEdit(product)}
                        className="text-blue-600 hover:text-blue-800"
                    >
                        <Edit className="w-4 h-4" />
                    </Button>
                    <Button
                        size="icon"
                        variant="ghost"
                        onClick={() => onDelete(product.id)}
                        className="text-red-600 hover:text-red-800"
                    >
                        <Trash2 className="w-4 h-4" />
                    </Button>
                </div>
              </div>
            ))}
          </div>
        )}
      </CardContent>
    </Card>
  );
}