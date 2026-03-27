'use client';

import React from 'react';
import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';
import rehypeHighlight from 'rehype-highlight';
import { Sparkles, Terminal, FileText, Layout } from 'lucide-react';
import 'highlight.js/styles/github-dark.css';

interface MarkdownViewerProps {
  content: string;
}

export default function MarkdownViewer({ content }: MarkdownViewerProps) {
  return (
    <div className="markdown-viewer prose prose-invert max-w-none">
      <ReactMarkdown
        remarkPlugins={[remarkGfm]}
        rehypePlugins={[rehypeHighlight]}
        components={{
          h1: ({ node, ...props }) => (
            <h1 className="text-4xl font-extrabold tracking-tight border-b border-white/10 pb-4 mb-8 text-white mt-12 first:mt-0 flex items-center gap-3" {...props} />
          ),
          h2: ({ node, ...props }) => {
            const childrenText = String(props.children);
            const hasIcon = childrenText.toLowerCase().includes('key features') || childrenText.toLowerCase().includes('características');
            return (
              <h2 className="text-2xl font-bold border-b border-white/5 pb-2 mb-6 text-emerald-400 mt-10 flex items-center gap-2" {...props}>
                {hasIcon && <Sparkles className="w-5 h-5" />}
                {props.children}
              </h2>
            );
          },
          h3: ({ node, ...props }) => (
            <h3 className="text-xl font-semibold mb-4 text-slate-100 mt-8 flex items-center gap-2" {...props}>
               <div className="w-1.5 h-6 bg-emerald-500 rounded-full" />
               {props.children}
            </h3>
          ),
          table: ({ node, ...props }) => (
            <div className="my-8 overflow-hidden rounded-xl border border-white/10 bg-white/5">
              <table className="w-full border-collapse text-sm" {...props} />
            </div>
          ),
          thead: ({ node, ...props }) => (
            <thead className="bg-white/10 text-slate-200" {...props} />
          ),
          th: ({ node, ...props }) => (
            <th className="px-6 py-4 text-left font-semibold border-b border-white/10" {...props} />
          ),
          td: ({ node, ...props }) => (
            <td className="px-6 py-4 border-b border-white/5 text-slate-400" {...props} />
          ),
          code: ({ node, inline, className, children, ...props }: any) => {
            const match = /language-(\w+)/.exec(className || '');
            const lang = match ? match[1] : '';
            
            if (!inline) {
              return (
                <div className="my-8 group relative">
                  <div className="absolute inset-0 bg-emerald-500/5 blur-xl rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity" />
                  <div className="relative rounded-2xl border border-white/10 bg-[#0d1117] overflow-hidden">
                    <div className="flex items-center justify-between px-4 py-2 bg-white/5 border-b border-white/10">
                      <div className="flex items-center gap-2 text-xs font-mono text-slate-400">
                        <Terminal className="w-4 h-4" />
                        {lang || 'code'}
                      </div>
                      <div className="flex gap-1.5">
                        <div className="w-2.5 h-2.5 rounded-full bg-rose-500/40" />
                        <div className="w-2.5 h-2.5 rounded-full bg-amber-500/40" />
                        <div className="w-2.5 h-2.5 rounded-full bg-emerald-500/40" />
                      </div>
                    </div>
                    <pre className="p-6 m-0 bg-transparent overflow-x-auto">
                      <code className={`${className} bg-transparent p-0 text-sm leading-relaxed`} {...props}>
                        {children}
                      </code>
                    </pre>
                  </div>
                </div>
              );
            }
            return (
              <code className="px-1.5 py-0.5 rounded-md bg-white/10 text-emerald-300 font-mono text-[0.9em]" {...props}>
                {children}
              </code>
            );
          },
          ul: ({ node, ...props }) => (
            <ul className="space-y-3 mb-8 list-none p-0" {...props} />
          ),
          li: ({ node, ...props }) => (
            <li className="flex items-start gap-3 text-slate-300" {...props}>
              <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-emerald-500 shrink-0" />
              <span>{props.children}</span>
            </li>
          ),
          blockquote: ({ node, ...props }) => (
            <blockquote className="border-l-4 border-emerald-500 bg-emerald-500/5 px-6 py-4 my-8 rounded-r-xl italic text-slate-300" {...props} />
          ),
        }}
      >
        {content}
      </ReactMarkdown>
    </div>
  );
}
