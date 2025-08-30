
import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { Product } from "@/entities/Product";
import { createPageUrl } from "@/utils";
import { Button } from "@/components/ui/button";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { Plus, Package, Eye, Loader2, LogOut, Home } from "lucide-react";

import ProductForm from "../components/admin/ProductForm";
import ProductsList from "../components/admin/ProductsList";

const logoUrl = "https://qtrypzzcjebvfcihiynt.supabase.co/storage/v1/object/public/base44-prod/public/db446af42_425744702_7075464542550220_5628280576321234304_n.jpg";

export default function Admin() {
  const navigate = useNavigate();
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [editingProduct, setEditingProduct] = useState(null);
  const [message, setMessage] = useState(null);
  const [isAuthorized, setIsAuthorized] = useState(false);

  useEffect(() => {
    const checkAuth = () => {
      const isAuthenticated = localStorage.getItem('adminAuthenticated') === 'true';
      if (isAuthenticated) {
        setIsAuthorized(true);
        loadProducts();
      } else {
        navigate(createPageUrl("AdminAuth"));
      }
    };
    checkAuth();
  }, [navigate]);

  const loadProducts = async () => {
    setLoading(true);
    try {
      const data = await Product.list('-created_date');
      setProducts(data);
    } catch (error) {
      setMessage({ type: 'error', text: 'Erro ao carregar produtos' });
    } finally {
      setLoading(false);
    }
  };
  
  const handleLogout = () => {
    localStorage.removeItem('adminAuthenticated');
    navigate(createPageUrl('Home'));
  };

  const handleSubmit = async (productData) => {
    try {
      if (editingProduct) {
        await Product.update(editingProduct.id, productData);
        setMessage({ type: 'success', text: 'Produto atualizado com sucesso!' });
      } else {
        await Product.create(productData);
        setMessage({ type: 'success', text: 'Produto criado com sucesso!' });
      }
      
      setShowForm(false);
      setEditingProduct(null);
      await loadProducts(); // Await para garantir que recarregue
      
      setTimeout(() => setMessage(null), 3000);
    } catch (error) {
      console.error("Erro ao salvar produto:", error);
      setMessage({ type: 'error', text: 'Erro ao salvar produto. Verifique os dados e tente novamente.' });
    }
  };

  const handleEdit = (product) => {
    setEditingProduct(product);
    setShowForm(true);
    window.scrollTo(0, 0);
  };

  const handleDelete = async (productId) => {
    if (window.confirm('Tem certeza que deseja excluir este produto?')) {
      try {
        await Product.delete(productId);
        setMessage({ type: 'success', text: 'Produto excluído com sucesso!' });
        loadProducts();
        setTimeout(() => setMessage(null), 3000);
      } catch (error) {
        setMessage({ type: 'error', text: 'Erro ao excluir produto' });
      }
    }
  };

  const stats = {
    total: products.length,
    featured: products.filter(p => p.is_featured).length,
    categories: new Set(products.map(p => p.category)).size
  };
  
  if (loading) {
      return (
          <div className="flex h-screen items-center justify-center">
              <Loader2 className="h-12 w-12 animate-spin text-primary-green" />
          </div>
      );
  }

  if (!isAuthorized) {
    return null; // Will redirect
  }

  return (
    <div className="p-6 lg:p-8 bg-gradient-to-br from-gray-50 to-gray-100 min-h-screen">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col lg:flex-row justify-between items-start lg:items-center mb-8 gap-4 bg-white p-8 rounded-xl shadow-sm border">
          <div className="flex items-center gap-6">
            <img src={logoUrl} alt="LimoPharma Logo" className="w-16 h-16 rounded-lg shadow-sm" />
            <div>
              <h1 className="text-4xl font-bold text-gray-800">
                Painel <span className="text-primary-green">Administrativo</span>
              </h1>
              <p className="text-gray-600 text-lg mt-2">
                Gerencie produtos e conteúdo da LimoPharma
              </p>
            </div>
          </div>
          <div className="flex items-center gap-4">
            <Button variant="outline" onClick={() => navigate(createPageUrl('Home'))}>
                <Home className="w-4 h-4 mr-2"/> 
                Ver Site
            </Button>
            <Button variant="outline" onClick={handleLogout} className="text-red-600 border-red-200 hover:bg-red-50">
                <LogOut className="w-4 h-4 mr-2"/> 
                Sair
            </Button>
          </div>
        </div>

        {message && (
          <Alert className={`mb-6 ${message.type === 'success' ? 'border-green-200 bg-green-50' : 'border-red-200 bg-red-50'}`}>
            <AlertDescription className={message.type === 'success' ? 'text-green-800' : 'text-red-800'}>
              {message.text}
            </AlertDescription>
          </Alert>
        )}
        
        <div className="mb-8 p-8 bg-white rounded-xl shadow-sm border">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
                <div className="p-6 rounded-xl bg-gradient-to-br from-blue-50 to-blue-100 border border-blue-200">
                    <Package className="w-10 h-10 text-blue-600 mb-3"/>
                    <p className="text-3xl font-bold text-blue-800">{stats.total}</p>
                    <p className="text-sm text-blue-600 font-medium">Produtos Totais</p>
                </div>
                <div className="p-6 rounded-xl bg-gradient-to-br from-yellow-50 to-yellow-100 border border-yellow-200">
                    <Eye className="w-10 h-10 text-yellow-600 mb-3"/>
                    <p className="text-3xl font-bold text-yellow-800">{stats.featured}</p>
                    <p className="text-sm text-yellow-600 font-medium">Em Destaque</p>
                </div>
                <div className="p-6 rounded-xl bg-gradient-to-br from-purple-50 to-purple-100 border border-purple-200">
                    <p className="text-3xl font-bold text-purple-800">{stats.categories}</p>
                    <p className="text-sm text-purple-600 font-medium">Categorias</p>
                </div>
                <Button 
                    onClick={() => {
                        setEditingProduct(null);
                        setShowForm(true);
                        window.scrollTo({ top: 0, behavior: 'smooth' });
                    }}
                    className="h-full bg-gradient-to-r from-primary-green to-primary-green-dark hover:from-primary-green-dark hover:to-primary-green text-lg font-semibold shadow-lg"
                >
                    <Plus className="w-6 h-6 mr-2" />
                    Novo Produto
                </Button>
            </div>
        </div>
        
        {showForm && (
            <div className="mb-8">
                <ProductForm
                    product={editingProduct}
                    onSubmit={handleSubmit}
                    onCancel={() => {
                        setShowForm(false);
                        setEditingProduct(null);
                    }}
                />
            </div>
        )}

        <ProductsList 
            products={products}
            loading={loading}
            onEdit={handleEdit}
            onDelete={handleDelete}
        />
      </div>
    </div>
  );
}
