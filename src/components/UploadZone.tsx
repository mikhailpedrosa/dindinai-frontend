'use client';

import React, { useState, useCallback } from 'react';
import { useDropzone } from 'react-dropzone';
import { Upload, FileText, CheckCircle, XCircle } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

interface UploadZoneProps {
  onUploadSuccess: (data: any) => void;
}

export default function UploadZone({ onUploadSuccess }: UploadZoneProps) {
  const [status, setStatus] = useState<'idle' | 'uploading' | 'success' | 'error'>('idle');
  const [error, setError] = useState<string | null>(null);

  const onDrop = useCallback(async (acceptedFiles: File[]) => {
    const file = acceptedFiles[0];
    if (!file) return;

    setStatus('uploading');
    setError(null);

    const formData = new FormData();
    formData.append('file', file);

    try {
      const response = await fetch('http://localhost:8000/api/finance/analyze', {
        method: 'POST',
        body: formData,
      });

      if (!response.ok) throw new Error('Falha ao processar a planilha.');

      const data = await response.json();
      setStatus('success');
      setTimeout(() => onUploadSuccess(data), 1500);
    } catch (err: any) {
      setStatus('error');
      setError(err.message || 'Erro desconhecido');
    }
  }, [onUploadSuccess]);

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop,
    accept: {
      'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet': ['.xlsx'],
      'application/vnd.ms-excel': ['.xls'],
      'text/csv': ['.csv'],
    },
    multiple: false,
  });

  return (
    <div className="w-full max-w-2xl mx-auto">
      <motion.div
        {...getRootProps()}
        whileHover={{ scale: 1.01 }}
        whileTap={{ scale: 0.99 }}
        className={`relative border-2 border-dashed rounded-3xl p-12 text-center cursor-pointer transition-all duration-300 glass
          ${isDragActive ? 'border-emerald-500 bg-emerald-500/10' : 'border-border hover:border-emerald-500/50'}
          ${status === 'uploading' ? 'pointer-events-none opacity-50' : ''}
        `}
      >
        <input {...getInputProps()} />
        
        <AnimatePresence mode="wait">
          {status === 'idle' && (
            <motion.div
              key="idle"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              className="flex flex-col items-center"
            >
              <div className="w-16 h-16 bg-emerald-500/20 rounded-2xl flex items-center justify-center mb-4">
                <Upload className="w-8 h-8 text-emerald-400" />
              </div>
              <h3 className="text-xl font-semibold mb-2">Arraste sua planilha financeira</h3>
              <p className="text-muted-foreground text-sm">Suporta .xlsx e .csv</p>
            </motion.div>
          )}

          {status === 'uploading' && (
            <motion.div
              key="uploading"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="flex flex-col items-center"
            >
              <div className="w-16 h-16 border-4 border-emerald-500/30 border-t-emerald-500 rounded-full animate-spin mb-4" />
              <h3 className="text-xl font-semibold">Analisando suas finanças...</h3>
            </motion.div>
          )}

          {status === 'success' && (
            <motion.div
              key="success"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              className="flex flex-col items-center text-emerald-400"
            >
              <CheckCircle className="w-16 h-16 mb-4" />
              <h3 className="text-xl font-semibold">Tudo pronto!</h3>
              <p className="text-sm">Gerando seu diagnóstico...</p>
            </motion.div>
          )}

          {status === 'error' && (
            <motion.div
              key="error"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              className="flex flex-col items-center text-red-400"
            >
              <XCircle className="w-16 h-16 mb-4" />
              <h3 className="text-xl font-semibold">Ops! Algo deu errado</h3>
              <p className="text-sm">{error}</p>
              <button 
                onClick={(e) => { e.stopPropagation(); setStatus('idle'); }}
                className="mt-4 text-emerald-400 hover:underline"
              >
                Tentar novamente
              </button>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>
    </div>
  );
}
