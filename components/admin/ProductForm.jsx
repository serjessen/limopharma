
import React, { useState } from "react";
import { UploadFile } from "@/integrations/Core";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Switch } from "@/components/ui/switch";
import { Upload, Save, X, Loader2, ImageIcon, Plus } from "lucide-react";

const categories = [
  { value: "suplementos", label: "Suplementos" },
  { value: "cosmeticos", label: "Cosméticos" },
  { value: "medicamentos", label: "Medicamentos" },
  { value: "fitoterapicos", label: "Fitoterápicos" },
  { value: "outros", label: "Outros" }
];

export default function ProductForm({ product, onSubmit, onCancel }) {
  const [formData, setFormData] = useState(product || {
    name: "",
    description: "",
    price: "",
    category: "outros",
    ingredients: "",
    benefits: "",
    image_url: "",
    is_featured: false
  });
  
  const [loading, setLoading] = useState(false);
  const [uploading, setUploading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!formData.name || !formData.description || !formData.price) {
      alert('Por favor, preencha todos os campos obrigatórios.');
      return;
    }
    
    setLoading(true);
    
    try {
      const submitData = {
        ...formData,
        price: parseFloat(formData.price) || 0
      };
      
      await onSubmit(submitData);
    } catch (error) {
      console.error("Erro ao salvar produto:", error);
      alert('Erro ao salvar produto. Tente novamente.');
    } finally {
      setLoading(false);
    }
  };

  const handleImageUpload = async (e) => {
    const file = e.target.files[0];
    if (!file) return;
    
    setUploading(true);
    try {
      const { file_url } = await UploadFile({ file });
      setFormData(prev => ({ ...prev, image_url: file_url }));
    } catch (error) {
      console.error("Erro ao fazer upload:", error);
      alert('Erro ao fazer upload da imagem. Tente novamente.');
    } finally {
      setUploading(false);
    }
  };

  return (
    <Card className="shadow-xl border-0 bg-white">
      <CardHeader className="bg-gradient-to-r from-primary-green to-primary-green-dark text-white rounded-t-lg">
        <CardTitle className="text-2xl font-bold flex items-center gap-3">
          <div className="w-8 h-8 bg-white/20 rounded-lg flex items-center justify-center">
            {product ? <Save className="w-4 h-4" /> : <Plus className="w-4 h-4" />}
          </div>
          {product ? 'Editar Produto' : 'Novo Produto'}
        </CardTitle>
      </CardHeader>
      
      <CardContent className="p-6">
        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="grid md:grid-cols-2 gap-6">
            <div className="space-y-4">
              <div>
                <Label htmlFor="name" className="text-sm font-semibold text-gray-700">Nome do Produto *</Label>
                <Input
                  id="name"
                  value={formData.name}
                  onChange={(e) => setFormData(prev => ({ ...prev, name: e.target.value }))}
                  placeholder="Ex: Vitamina C 1000mg"
                  className="mt-1"
                  required
                />
              </div>

              <div>
                <Label htmlFor="price" className="text-sm font-semibold text-gray-700">Preço (R$) *</Label>
                <Input
                  id="price"
                  type="number"
                  step="0.01"
                  min="0"
                  value={formData.price}
                  onChange={(e) => setFormData(prev => ({ ...prev, price: e.target.value }))}
                  placeholder="Ex: 59.90"
                  className="mt-1"
                  required
                />
              </div>

              <div>
                <Label htmlFor="category" className="text-sm font-semibold text-gray-700">Categoria</Label>
                <Select
                  value={formData.category}
                  onValueChange={(value) => setFormData(prev => ({ ...prev, category: value }))}
                >
                  <SelectTrigger className="mt-1">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    {categories.map(cat => (
                      <SelectItem key={cat.value} value={cat.value}>
                        {cat.label}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              <div className="flex items-center justify-between p-4 bg-gray-50 rounded-lg border">
                <Label htmlFor="featured" className="font-medium text-gray-700">
                  Produto em Destaque
                </Label>
                <Switch
                  id="featured"
                  checked={formData.is_featured}
                  onCheckedChange={(checked) => setFormData(prev => ({ ...prev, is_featured: checked }))}
                />
              </div>
            </div>

            <div className="space-y-4">
              <div>
                <Label htmlFor="image" className="text-sm font-semibold text-gray-700">Imagem do Produto</Label>
                {formData.image_url ? (
                  <div className="mt-2 relative">
                    <img 
                      src={formData.image_url} 
                      alt="Preview"
                      className="w-full h-48 object-cover rounded-lg border shadow-sm"
                    />
                    <Button
                      type="button"
                      variant="outline"
                      size="sm"
                      className="absolute top-2 right-2 bg-white/90"
                      onClick={() => setFormData(prev => ({ ...prev, image_url: '' }))}
                    >
                      <X className="w-3 h-3" />
                    </Button>
                  </div>
                ) : (
                  <div className="mt-2 border-2 border-dashed border-gray-300 rounded-lg p-8 text-center bg-gray-50">
                    <ImageIcon className="w-12 h-12 text-gray-400 mx-auto mb-4" />
                    <p className="text-sm text-gray-500 mb-4">Nenhuma imagem selecionada</p>
                  </div>
                )}
                
                <input
                  type="file"
                  accept="image/*"
                  onChange={handleImageUpload}
                  className="hidden"
                  id="image-upload"
                />
                <Button
                  type="button"
                  variant="outline"
                  onClick={() => document.getElementById('image-upload').click()}
                  disabled={uploading}
                  className="w-full mt-2"
                >
                  {uploading ? <Loader2 className="w-4 h-4 mr-2 animate-spin" /> : <Upload className="w-4 h-4 mr-2" />}
                  {uploading ? 'Enviando...' : (formData.image_url ? 'Trocar Imagem' : 'Carregar Imagem')}
                </Button>
              </div>
            </div>
          </div>

          <div>
            <Label htmlFor="description" className="text-sm font-semibold text-gray-700">Descrição Detalhada *</Label>
            <Textarea
              id="description"
              value={formData.description}
              onChange={(e) => setFormData(prev => ({ ...prev, description: e.target.value }))}
              placeholder="Descreva os benefícios, composição e indicações do produto"
              rows={4}
              className="mt-1"
              required
            />
          </div>

          <div className="grid md:grid-cols-2 gap-6">
            <div>
              <Label htmlFor="ingredients" className="text-sm font-semibold text-gray-700">Ingredientes Principais</Label>
              <Textarea
                id="ingredients"
                value={formData.ingredients}
                onChange={(e) => setFormData(prev => ({ ...prev, ingredients: e.target.value }))}
                placeholder="Liste os principais ingredientes"
                rows={3}
                className="mt-1"
              />
            </div>

            <div>
              <Label htmlFor="benefits" className="text-sm font-semibold text-gray-700">Benefícios</Label>
              <Textarea
                id="benefits"
                value={formData.benefits}
                onChange={(e) => setFormData(prev => ({ ...prev, benefits: e.target.value }))}
                placeholder="Principais benefícios do produto"
                rows={3}
                className="mt-1"
              />
            </div>
          </div>

          <div className="flex gap-4 pt-4">
            <Button
              type="button"
              variant="outline"
              onClick={onCancel}
              className="flex-1 h-12"
              disabled={loading}
            >
              <X className="w-4 h-4 mr-2" />
              Cancelar
            </Button>
            <Button
              type="submit"
              className="flex-1 h-12 bg-primary-green hover:bg-primary-green-dark"
              disabled={loading}
            >
              {loading ? <Loader2 className="w-4 h-4 mr-2 animate-spin" /> : <Save className="w-4 h-4 mr-2" />}
              {loading ? 'Salvando...' : (product ? 'Atualizar' : 'Criar Produto')}
            </Button>
          </div>
        </form>
      </CardContent>
    </Card>
  );
}
