"use client";

import React, { useState, useCallback } from 'react';
import { Upload, FileText, X } from 'lucide-react';
import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';

function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

interface FileUploadProps {
  onFileSelect: (file: File) => void;
}

export const FileUpload: React.FC<FileUploadProps> = ({ onFileSelect }) => {
  const [isDragging, setIsDragging] = useState(false);
  const [selectedFile, setSelectedFile] = useState<File | null>(null);

  const handleDragOver = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(true);
  }, []);

  const handleDragLeave = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
  }, []);

  const handleDrop = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
    const file = e.dataTransfer.files[0];
    if (file && file.name.endsWith('.csv')) {
      setSelectedFile(file);
      onFileSelect(file);
    }
  }, [onFileSelect]);

  const handleFileInput = useCallback((e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setSelectedFile(file);
      onFileSelect(file);
    }
  }, [onFileSelect]);

  return (
    <div className="w-full max-w-2xl mx-auto">
      <div
        onDragOver={handleDragOver}
        onDragLeave={handleDragLeave}
        onDrop={handleDrop}
        className={cn(
          "relative group cursor-pointer border-2 border-dashed rounded-3xl p-12 transition-all duration-500",
          isDragging 
            ? "border-neon-green bg-neon-green/5 scale-[1.02] shadow-[0_0_30px_rgba(0,255,0,0.1)]" 
            : "border-slate-dark hover:border-neon-green/50 bg-card hover:bg-slate-dark/50"
        )}
      >
        <input
          type="file"
          accept=".csv"
          onChange={handleFileInput}
          className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
        />
        
        <div className="flex flex-col items-center justify-center space-y-4 text-center">
          <div className={cn(
            "p-5 rounded-2xl transition-all duration-500",
            isDragging ? "bg-neon-green text-background" : "bg-slate-dark text-neon-green group-hover:scale-110"
          )}>
            <Upload size={32} />
          </div>
          
          <div className="space-y-1">
            <h3 className="text-xl font-bold tracking-tight text-white uppercase">
              {selectedFile ? selectedFile.name : "Cargar Archivo NinjaTrader"}
            </h3>
            <p className="text-sm text-slate-400 font-medium">
              Arrastra tu reporte CSV o haz clic para explorar
            </p>
          </div>

          <div className="pt-4 flex gap-2">
            <span className="px-3 py-1 bg-slate-dark rounded-full text-[10px] font-black uppercase text-slate-400 tracking-widest border border-white/5">
              CSV Only
            </span>
            <span className="px-3 py-1 bg-slate-dark rounded-full text-[10px] font-black uppercase text-slate-400 tracking-widest border border-white/5">
              NinjaTrader 8
            </span>
          </div>
        </div>
      </div>
    </div>
  );
};
