'use client';

import React, { useState } from 'react';
import { Wallet, Sparkles, ShieldCheck, Zap } from 'lucide-react';
import Header from '@/components/Header';
import UploadZone from '@/components/UploadZone';
import Dashboard from '@/components/Dashboard';

export default function Home() {
  const [analysisData, setAnalysisData] = useState<any>(null);

  return (
    <main className="min-h-screen bg-premium selection:bg-emerald-500/30">
      <Header />
      
      <div className="container mx-auto px-6 py-12 md:py-20 lg:py-24">
        {!analysisData ? (
          <div className="flex flex-col items-center text-center space-y-12 animate-in slide-in-from-bottom duration-700">
            {/* Hero Section */}
            <div className="max-w-3xl space-y-6">
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-emerald-500/30 bg-emerald-500/5 text-emerald-400 text-sm font-medium">
                <Sparkles className="w-4 h-4" /> Inteligência Financeira Especialista
              </div>
              
              <h3 className="text-xl font-semibold mb-2">Arraste sua planilha financeira</h3>
              <h1 className="text-5xl md:text-7xl font-extrabold tracking-tighter leading-tight">
                Transforme sua <span className="bg-gradient-to-r from-emerald-400 to-emerald-600 bg-clip-text text-transparent">Saúde Financeira</span> em minutos.
              </h1>
              
              <p className="text-lg md:text-xl text-muted-foreground leading-relaxed max-w-2xl mx-auto">
                Suba sua planilha de gastos e receba um diagnóstico completo, plano de ação estratégico e recomendações para sair do vermelho e prosperar.
              </p>
            </div>

            {/* Upload Area */}
            <UploadZone onUploadSuccess={setAnalysisData} />

            {/* Features Brief */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 w-full max-w-4xl pt-12">
              <Feature 
                icon={<ShieldCheck className="w-6 h-6 text-emerald-400" />} 
                title="Privacidade Total" 
                description="Seus dados são processados com segurança e nunca compartilhados."
              />
              <Feature 
                icon={<Zap className="w-6 h-6 text-amber-400" />} 
                title="Análise Instantânea" 
                description="Diagnóstico completo gerado por IA em segundos."
              />
              <Feature 
                icon={<Wallet className="w-6 h-6 text-sky-400" />} 
                title="Estratégia Inteligente" 
                description="Metodologia focada em liberdade e equilíbrio de vida."
              />
            </div>
          </div>
        ) : (
          <Dashboard data={analysisData} onReset={() => setAnalysisData(null)} />
        )}
      </div>

      {/* Footer Decoration */}
      <footer className="py-8 text-center text-sm text-muted-foreground">
        <p>&copy; 2026 Dindiai — MVP Agente de Finanças Pessoais</p>
      </footer>
    </main>
  );
}

function Feature({ icon, title, description }: { icon: React.ReactNode, title: string, description: string }) {
  return (
    <div className="flex flex-col items-center p-6 rounded-2xl border border-border bg-card/30 backdrop-blur-sm hover:border-emerald-500/20 transition-all">
      <div className="mb-4">{icon}</div>
      <h4 className="font-semibold text-white mb-2">{title}</h4>
      <p className="text-sm text-muted-foreground">{description}</p>
    </div>
  );
}
