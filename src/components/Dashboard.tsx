'use client';

import React, { useState } from 'react';
import { 
  PieChart, Pie, Cell, ResponsiveContainer, Tooltip, 
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Legend 
} from 'recharts';
import { 
  TrendingUp, TrendingDown, Wallet, PiggyBank, 
  FileText, Download, Share2, Printer, ChevronRight
} from 'lucide-react';
import { motion } from 'framer-motion';

const COLORS = ['#10b981', '#3b82f6', '#f59e0b', '#ef4444', '#8b5cf6', '#ec4899', '#6366f1'];

interface DashboardProps {
  data: any;
  onReset: () => void;
}

export default function Dashboard({ data, onReset }: DashboardProps) {
  const { summary, report_text, id } = data;
  const metrics = summary.metricas_gerais;
  const categoryGastos = Object.entries(summary.categorias.gastos).map(([name, value]) => ({ name, value }));
  const essentialData = [
    { name: 'Essencial', value: summary.analise_essencial.essencial },
    { name: 'Não Essencial', value: summary.analise_essencial.nao_essencial },
  ];

  const handleExport = async (format: string) => {
    try {
      const response = await fetch(`http://localhost:8000/api/finance/export/${id}/${format}`);
      const result = await response.json();
      alert(`Relatório pronto: ${result.filename}. No MVP, o arquivo está em: ${result.file_path}`);
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <div className="space-y-8 animate-in fade-in duration-700">
      {/* Header with Navigation */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h2 className="text-3xl font-bold bg-gradient-to-r from-emerald-400 to-emerald-600 bg-clip-text text-transparent">
            Diagnóstico Especialista
          </h2>
          <p className="text-muted-foreground">Análise completa da sua saúde financeira</p>
        </div>
        <button onClick={onReset} className="text-sm text-emerald-400 hover:text-emerald-300 flex items-center gap-1 transition-colors">
          Analisar nova planilha <ChevronRight className="w-4 h-4" />
        </button>
      </div>

      {/* Metric Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <MetricCard 
          title="Receita Total" 
          value={metrics.receita_total} 
          icon={<TrendingUp className="text-emerald-400" />} 
          color="emerald" 
        />
        <MetricCard 
          title="Despesa Total" 
          value={metrics.despesa_total} 
          icon={<TrendingDown className="text-rose-400" />} 
          color="rose" 
        />
        <MetricCard 
          title="Saldo Mensal" 
          value={metrics.saldo_mensal} 
          icon={<Wallet className="text-sky-400" />} 
          color="sky" 
          highlight={metrics.saldo_mensal < 0}
        />
        <MetricCard 
          title="Capacidade Poupança" 
          value={`${metrics.capacidade_poupanca_perc.toFixed(1)}%`} 
          icon={<PiggyBank className="text-amber-400" />} 
          color="amber" 
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Chart: Categories */}
        <div className="card-finance h-[400px] flex flex-col">
          <h3 className="text-lg font-semibold mb-6">Gastos por Categoria</h3>
          <div className="flex-1 min-h-0">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={categoryGastos}
                  cx="50%"
                  cy="50%"
                  innerRadius={80}
                  outerRadius={120}
                  paddingAngle={5}
                  dataKey="value"
                >
                  {categoryGastos.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip 
                  contentStyle={{ background: '#161b22', border: '1px solid #30363d', borderRadius: '12px' }}
                />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Chart: Essential vs Non-Essential */}
        <div className="card-finance h-[400px] flex flex-col">
          <h3 className="text-lg font-semibold mb-6">Equilíbrio de Custos</h3>
          <div className="flex-1 min-h-0">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={essentialData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#30363d" />
                <XAxis dataKey="name" stroke="#94a3b8" />
                <YAxis stroke="#94a3b8" />
                <Tooltip 
                  cursor={{ fill: '#ffffff05' }}
                  contentStyle={{ background: '#161b22', border: '1px solid #30363d', borderRadius: '12px' }}
                />
                <Bar dataKey="value" radius={[8, 8, 0, 0]}>
                  <Cell fill="#10b981" />
                  <Cell fill="#f59e0b" />
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      {/* AI Report Section */}
      <div className="card-finance space-y-6">
        <div className="flex items-center justify-between border-b border-border pb-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-emerald-500/20 rounded-xl flex items-center justify-center">
              <FileText className="text-emerald-400 w-5 h-5" />
            </div>
            <h3 className="text-xl font-bold">Relatório do Agente Inteligente</h3>
          </div>
          
          <div className="flex gap-2">
            <button onClick={() => handleExport('pdf')} className="p-2 hover:bg-white/5 rounded-lg text-muted-foreground hover:text-white transition-colors">
              <Download className="w-5 h-5" />
            </button>
            <button onClick={() => handleExport('docx')} className="p-2 hover:bg-white/5 rounded-lg text-muted-foreground hover:text-white transition-colors">
              <Share2 className="w-5 h-5" />
            </button>
          </div>
        </div>

        <div className="prose prose-invert max-w-none prose-emerald">
          <div className="whitespace-pre-wrap leading-relaxed text-slate-300">
            {report_text}
          </div>
        </div>
        
        <div className="pt-6 border-t border-border flex justify-end gap-4">
          <button onClick={() => handleExport('pdf')} className="btn-primary flex items-center gap-2">
            <Download className="w-4 h-4" /> Baixar PDF
          </button>
          <button onClick={() => handleExport('docx')} className="bg-slate-800 hover:bg-slate-700 text-white font-medium py-2 px-6 rounded-lg transition-all flex items-center gap-2">
            <FileText className="w-4 h-4" /> Baixar .DOC
          </button>
          <button onClick={() => handleExport('md')} className="bg-slate-800 hover:bg-slate-700 text-white font-medium py-2 px-6 rounded-lg transition-all flex items-center gap-2">
            <ChevronRight className="w-4 h-4" /> Markdown
          </button>
        </div>
      </div>
    </div>
  );
}

function MetricCard({ title, value, icon, color, highlight = false }: any) {
  const formattedValue = typeof value === 'number' 
    ? new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' }).format(value)
    : value;

  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className={`card-finance group relative overflow-hidden ${highlight ? 'border-rose-500/50' : ''}`}
    >
      <div className={`absolute -right-4 -top-4 w-24 h-24 bg-${color}-500/10 rounded-full blur-2xl group-hover:bg-${color}-500/20 transition-all`} />
      <div className="flex items-center justify-between mb-4">
        <span className="text-sm font-medium text-muted-foreground">{title}</span>
        <div className={`p-2 bg-${color}-500/10 rounded-lg group-hover:scale-110 transition-transform`}>
          {icon}
        </div>
      </div>
      <div className="text-2xl font-bold tracking-tight">{formattedValue}</div>
    </motion.div>
  );
}
