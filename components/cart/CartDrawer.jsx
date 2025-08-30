import React, { useState } from 'react';
import { useCart } from './CartContext';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetFooter } from '@/components/ui/sheet';
import { X, ShoppingCart, Trash2, Plus, Minus } from 'lucide-react';
import { ScrollArea } from '@/components/ui/scroll-area';

export default function CartDrawer() {
    const { cartItems, removeFromCart, updateQuantity, clearCart, cartTotal, cartCount, isCartOpen, setIsCartOpen } = useCart();
    const [customerData, setCustomerData] = useState({ name: '', address: '', phone: '' });
    const [showCheckout, setShowCheckout] = useState(false);

    const handleCheckout = () => {
        let message = `*Pedido LimoPharma*\n\n`;
        message += `Olá! Gostaria de fazer o seguinte pedido:\n\n`;
        
        cartItems.forEach(item => {
            message += `*${item.name}*\n`;
            message += `Quantidade: ${item.quantity}\n`;
            message += `Preço Unit.: R$ ${item.price.toFixed(2)}\n`;
            message += `Subtotal: R$ ${(item.price * item.quantity).toFixed(2)}\n\n`;
        });
        
        message += `*Valor Total: R$ ${cartTotal.toFixed(2)}*\n\n`;
        message += `*Dados para Entrega:*\n`;
        message += `Nome: ${customerData.name}\n`;
        message += `Telefone: ${customerData.phone}\n`;
        message += `Endereço: ${customerData.address}\n\n`;
        message += `Aguardando confirmação do pedido e informações de pagamento.`;
        
        const whatsappUrl = `https://wa.me/5581966166673?text=${encodeURIComponent(message)}`;
        
        window.open(whatsappUrl, '_blank');
        
        clearCart();
        setIsCartOpen(false);
        setShowCheckout(false);
        setCustomerData({ name: '', address: '', phone: '' });
    };

    return (
        <Sheet open={isCartOpen} onOpenChange={setIsCartOpen}>
            <SheetContent className="w-[400px] sm:w-[540px] flex flex-col bg-white">
                <SheetHeader className="border-b pb-4">
                    <SheetTitle className="text-2xl font-bold text-gray-800 flex items-center gap-3">
                        <div className="w-8 h-8 bg-primary-green rounded-full flex items-center justify-center">
                            <ShoppingCart className="w-4 h-4 text-white" />
                        </div>
                        Carrinho ({cartCount} {cartCount === 1 ? 'item' : 'itens'})
                    </SheetTitle>
                </SheetHeader>
                
                {cartItems.length === 0 ? (
                    <div className="flex flex-col items-center justify-center h-full py-16">
                        <div className="w-20 h-20 bg-gray-100 rounded-full flex items-center justify-center mb-6">
                            <ShoppingCart className="w-10 h-10 text-gray-400" />
                        </div>
                        <h3 className="text-xl font-semibold text-gray-600 mb-2">Carrinho vazio</h3>
                        <p className="text-gray-500 text-center mb-6">
                            Adicione produtos do nosso catálogo para começar sua compra.
                        </p>
                        <Button 
                            className="bg-primary-green hover:bg-primary-green-dark px-8"
                            onClick={() => setIsCartOpen(false)}
                        >
                            Continuar Comprando
                        </Button>
                    </div>
                ) : (
                    <>
                        <ScrollArea className="flex-grow py-4">
                            <div className="space-y-4 pr-4">
                                {cartItems.map(item => (
                                    <div key={item.id} className="flex gap-4 items-start p-4 bg-gray-50 rounded-xl border border-gray-100">
                                        <img 
                                            src={item.image_url || 'https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?w=80&h=80&fit=crop'} 
                                            alt={item.name} 
                                            className="w-16 h-16 object-cover rounded-lg shadow-sm" 
                                        />
                                        <div className="flex-grow min-w-0">
                                            <h4 className="font-semibold text-gray-800 text-sm leading-tight mb-1">{item.name}</h4>
                                            <p className="text-sm text-gray-500 mb-3">R$ {item.price.toFixed(2)} cada</p>
                                            
                                            <div className="flex items-center justify-between">
                                                <div className="flex items-center gap-2 bg-white rounded-lg border p-1">
                                                    <Button 
                                                        variant="ghost" 
                                                        size="icon" 
                                                        className="h-6 w-6" 
                                                        onClick={() => updateQuantity(item.id, item.quantity - 1)}
                                                    >
                                                        <Minus className="w-3 h-3"/>
                                                    </Button>
                                                    <span className="w-8 text-center text-sm font-medium">{item.quantity}</span>
                                                    <Button 
                                                        variant="ghost" 
                                                        size="icon" 
                                                        className="h-6 w-6" 
                                                        onClick={() => updateQuantity(item.id, item.quantity + 1)}
                                                    >
                                                        <Plus className="w-3 h-3"/>
                                                    </Button>
                                                </div>
                                                
                                                <div className="flex items-center gap-2">
                                                    <p className="font-bold text-gray-800 text-sm">
                                                        R$ {(item.price * item.quantity).toFixed(2)}
                                                    </p>
                                                    <Button 
                                                        variant="ghost" 
                                                        size="icon" 
                                                        className="text-red-500 hover:text-red-700 hover:bg-red-50 h-6 w-6" 
                                                        onClick={() => removeFromCart(item.id)}
                                                    >
                                                        <Trash2 className="w-3 h-3" />
                                                    </Button>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </ScrollArea>
                        
                        <div className="border-t pt-4 space-y-4">
                            <div className="flex justify-between items-center px-2">
                                <span className="text-lg font-medium text-gray-600">Total do Pedido</span>
                                <span className="text-2xl font-bold text-primary-green">
                                    R$ {cartTotal.toFixed(2)}
                                </span>
                            </div>
                            
                            {showCheckout ? (
                                <div className='space-y-4 p-6 bg-gradient-to-br from-gray-50 to-gray-100 rounded-xl border'>
                                     <h4 className="font-semibold text-gray-800 text-center mb-4">
                                        Dados para Entrega
                                     </h4>
                                     <div className="space-y-4">
                                        <div>
                                            <Label htmlFor="name" className="text-sm font-medium text-gray-700">Nome Completo *</Label>
                                            <Input 
                                                id="name" 
                                                placeholder="Digite seu nome completo" 
                                                value={customerData.name} 
                                                onChange={(e) => setCustomerData({...customerData, name: e.target.value})}
                                                className="mt-1"
                                            />
                                        </div>
                                        <div>
                                            <Label htmlFor="phone" className="text-sm font-medium text-gray-700">Telefone/WhatsApp *</Label>
                                            <Input 
                                                id="phone" 
                                                placeholder="(81) 99999-9999" 
                                                value={customerData.phone} 
                                                onChange={(e) => setCustomerData({...customerData, phone: e.target.value})}
                                                className="mt-1"
                                            />
                                        </div>
                                        <div>
                                            <Label htmlFor="address" className="text-sm font-medium text-gray-700">Endereço Completo *</Label>
                                            <Input 
                                                id="address" 
                                                placeholder="Rua, Número, Bairro, Cidade - CEP" 
                                                value={customerData.address} 
                                                onChange={(e) => setCustomerData({...customerData, address: e.target.value})}
                                                className="mt-1"
                                            />
                                        </div>
                                     </div>
                                     <div className="flex gap-3 pt-2">
                                         <Button 
                                            variant="outline" 
                                            className="flex-1" 
                                            onClick={() => setShowCheckout(false)}
                                         >
                                            Voltar
                                         </Button>
                                         <Button 
                                            className="flex-1 bg-green-600 hover:bg-green-700 text-white" 
                                            onClick={handleCheckout} 
                                            disabled={!customerData.name || !customerData.address || !customerData.phone}
                                         >
                                             Enviar Pedido
                                         </Button>
                                     </div>
                                </div>
                            ) : (
                                <div className="space-y-3">
                                    <Button 
                                        className="w-full h-12 text-lg bg-primary-green hover:bg-primary-green-dark" 
                                        onClick={() => setShowCheckout(true)}
                                    >
                                        Finalizar Compra
                                    </Button>
                                    <Button 
                                        variant="outline" 
                                        className="w-full text-red-600 border-red-200 hover:bg-red-50" 
                                        onClick={clearCart}
                                    >
                                        Limpar Carrinho
                                    </Button>
                                </div>
                            )}
                        </div>
                    </>
                )}
            </SheetContent>
        </Sheet>
    );
}