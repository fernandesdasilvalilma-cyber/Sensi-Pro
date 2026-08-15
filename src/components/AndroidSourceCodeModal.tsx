import React, { useState } from 'react';
import { Code2, Copy, Check, FileCode, X, Layers, Download } from 'lucide-react';
import { ANDROID_SOURCE_FILES, SourceFile } from '../data/androidSourceFiles';

interface AndroidSourceCodeModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const AndroidSourceCodeModal: React.FC<AndroidSourceCodeModalProps> = ({
  isOpen,
  onClose,
}) => {
  const [selectedFile, setSelectedFile] = useState<SourceFile>(ANDROID_SOURCE_FILES[0]);
  const [copied, setCopied] = useState(false);

  if (!isOpen) return null;

  const handleCopy = async () => {
    try {
      if (navigator.clipboard) {
        await navigator.clipboard.writeText(selectedFile.content);
      }
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-black/85 backdrop-blur-md animate-fadeIn">
      <div className="gamer-card max-w-4xl w-full h-[90vh] p-4 sm:p-6 bg-gradient-to-b from-[#181818] via-[#111111] to-[#080808] border-2 border-[#FF6A00] shadow-[0_0_50px_rgba(255,106,0,0.3)] flex flex-col relative overflow-hidden">
        {/* Header */}
        <div className="flex items-center justify-between border-b border-neutral-800 pb-3 mb-4 shrink-0">
          <div className="flex items-center gap-2.5">
            <div className="p-2.5 bg-[#FF6A00]/20 rounded-xl border border-[#FF6A00] text-[#FF6A00]">
              <Code2 className="w-5 h-5" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h3 className="text-base sm:text-lg font-black font-gamer tracking-wider text-white uppercase">
                  CÓDIGO FONTE ANDROID SDK
                </h3>
                <span className="px-2 py-0.5 bg-[#FF6A00]/20 border border-[#FF6A00]/40 text-[#FF8A00] text-[10px] font-bold rounded-md font-mono">
                  Java + XML
                </span>
              </div>
              <p className="text-xs text-neutral-400 font-tech">
                Arquivos de implementação nativa para Android Studio
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            className="w-8 h-8 rounded-full bg-[#202020] text-neutral-400 hover:text-white flex items-center justify-center border border-neutral-700 transition-colors"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Content Area: Sidebar files list + Editor viewer */}
        <div className="flex-1 flex flex-col md:flex-row gap-4 overflow-hidden">
          {/* File selector list */}
          <div className="w-full md:w-64 bg-[#0d0d0d] rounded-xl border border-neutral-800 p-2 overflow-y-auto space-y-1 shrink-0 max-h-40 md:max-h-none">
            <div className="text-[11px] font-tech uppercase text-neutral-500 px-2 py-1 flex items-center gap-1">
              <Layers className="w-3 h-3 text-[#FF6A00]" />
              Arquivos do Projeto
            </div>
            {ANDROID_SOURCE_FILES.map((file) => {
              const isSelected = selectedFile.name === file.name;
              return (
                <button
                  key={file.name}
                  type="button"
                  onClick={() => setSelectedFile(file)}
                  className={`w-full text-left px-2.5 py-2 rounded-lg text-xs font-mono flex items-center gap-2 transition-all ${
                    isSelected
                      ? 'bg-[#FF6A00]/20 border border-[#FF6A00] text-white font-bold'
                      : 'text-neutral-400 hover:bg-[#161616] hover:text-neutral-200 border border-transparent'
                  }`}
                >
                  <FileCode className={`w-3.5 h-3.5 ${file.language === 'java' ? 'text-[#FF8A00]' : 'text-cyan-400'}`} />
                  <span className="truncate">{file.name}</span>
                </button>
              );
            })}
          </div>

          {/* Code Viewer */}
          <div className="flex-1 bg-[#090909] rounded-xl border border-neutral-800 flex flex-col overflow-hidden">
            {/* File info bar */}
            <div className="flex items-center justify-between px-4 py-2.5 bg-[#121212] border-b border-neutral-800 text-xs font-mono shrink-0">
              <div className="flex items-center gap-2 truncate pr-2">
                <span className="text-[#FF8A00] font-bold">{selectedFile.name}</span>
                <span className="text-neutral-500 text-[10px] hidden sm:inline">{selectedFile.path}</span>
              </div>

              <button
                type="button"
                onClick={handleCopy}
                className="px-3 py-1 bg-[#1e1e1e] hover:bg-[#282828] border border-neutral-700 hover:border-[#FF6A00] text-neutral-200 rounded-md text-xs font-tech flex items-center gap-1.5 transition-colors shrink-0"
              >
                {copied ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5 text-[#FF6A00]" />}
                <span>{copied ? 'Copiado!' : 'Copiar'}</span>
              </button>
            </div>

            {/* Code Body with syntax styling */}
            <div className="flex-1 p-4 overflow-auto font-mono text-xs text-neutral-300 leading-relaxed select-text bg-[#070707]">
              <pre className="whitespace-pre">{selectedFile.content}</pre>
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="pt-3 mt-3 border-t border-neutral-800 flex items-center justify-between shrink-0 text-xs font-tech text-neutral-400">
          <span>{selectedFile.description}</span>
          <button
            type="button"
            onClick={onClose}
            className="px-4 py-1.5 bg-[#1a1a1a] hover:bg-[#252525] border border-neutral-700 text-white rounded-xl font-bold"
          >
            Fechar
          </button>
        </div>
      </div>
    </div>
  );
};
