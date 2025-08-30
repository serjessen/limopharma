import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { createPageUrl } from '@/utils';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Alert, AlertDescription } from '@/components/ui/alert';
import { Shield, Eye, EyeOff } from 'lucide-react';

const logoUrl = "https://qtrypzzcjebvfcihiynt.supabase.co/storage/v1/object/public/base44-prod/public/db446af42_425744702_7075464542550220_5628280576321234304_n.jpg";

export default function AdminAuth() {
    const navigate = useNavigate();
    const [credentials, setCredentials] = useState({ username: '', password: '' });
    const [showPassword, setShowPassword] = useState(false);
    const [error, setError] = useState('');
    const [loading, setLoading] = useState(false);

    const handleLogin = async (e) => {
        e.preventDefault();
        setLoading(true);
        setError('');

        // Credenciais fixas
        if (credentials.username === 'admin' && credentials.password === 'limopharma2025@custodio') {
            // Salvar no localStorage para manter a sessão
            localStorage.setItem('adminAuthenticated', 'true');
            navigate(createPageUrl('Admin'));
        } else {
            setError('Credenciais inválidas. Verifique o usuário e senha.');
        }
        setLoading(false);
    };

    return (
        <div className="min-h-screen flex items-center justify-center bg-gray-100 p-4">
            <Card className="w-full max-w-md shadow-xl">
                <CardHeader className="text-center space-y-4">
                    <img src={logoUrl} alt="LimoPharma Logo" className="w-20 h-20 mx-auto" />
                    <CardTitle className="text-2xl font-bold text-gray-800">Acesso Administrativo</CardTitle>
                    <CardDescription>Digite suas credenciais para acessar o painel.</CardDescription>
                </CardHeader>
                <CardContent>
                    {error && (
                        <Alert variant="destructive" className="mb-6">
                            <AlertDescription>{error}</AlertDescription>
                        </Alert>
                    )}
                    
                    <form onSubmit={handleLogin} className="space-y-4">
                        <div>
                            <Label htmlFor="username">Usuário</Label>
                            <Input
                                id="username"
                                type="text"
                                value={credentials.username}
                                onChange={(e) => setCredentials({...credentials, username: e.target.value})}
                                placeholder="Digite seu usuário"
                                required
                            />
                        </div>
                        
                        <div>
                            <Label htmlFor="password">Senha</Label>
                            <div className="relative">
                                <Input
                                    id="password"
                                    type={showPassword ? 'text' : 'password'}
                                    value={credentials.password}
                                    onChange={(e) => setCredentials({...credentials, password: e.target.value})}
                                    placeholder="Digite sua senha"
                                    required
                                />
                                <Button
                                    type="button"
                                    variant="ghost"
                                    size="icon"
                                    className="absolute right-2 top-1/2 transform -translate-y-1/2"
                                    onClick={() => setShowPassword(!showPassword)}
                                >
                                    {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                                </Button>
                            </div>
                        </div>

                        <Button
                            type="submit"
                            className="w-full text-lg py-6 bg-primary-green hover:bg-primary-green-dark"
                            disabled={loading}
                        >
                            <Shield className="w-5 h-5 mr-3" />
                            {loading ? 'Entrando...' : 'Entrar no Painel'}
                        </Button>
                    </form>
                </CardContent>
            </Card>
        </div>
    );
}