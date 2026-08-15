import React from 'react';
import { History, Bookmark, Trash2, Check, X, Star, Sparkles, Copy } from 'lucide-react';
import { HistoryPreset, SensitivitySettings, UserInputParams } from '../types';

interface PresetsAndHistoryProps {
  isOpen: boolean;
  onClose: () => void;
  presets: HistoryPreset[];
  onLoadPreset: (preset: HistoryPreset) => void;
  onToggleFavorite: (id: string) => void;
  onDeletePreset: (id: string) => void;
}

export const PresetsAndHistory: React.FC<PresetsAndHistoryProps> = ({
  isOpen,
  onClose,
  presets,
  onLoadPreset,
  onToggleFavorite,
  onDeletePreset,
}) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md animate-fadeIn">
      <div className="gamer-card max-w-lg w-full max-h-[85vh] p-5 sm:p-6 bg-gradient-to-b from-[#181818] via-[#111111] to-[#0a0a0a] border-2 border-[#FF6A00] shadow-[0_0_40px_rgba(255,106,0,0.3)] flex flex-col relative overflow-hidden">
        {/* Header */}
        <div className="flex items-center justify-between border-b border-neutral-800 pb-3 mb-4 shrink-0">
          <div className="flex items-center gap-2.5">
            <div className="p-2.5 bg-[#FF6A00]/20 rounded-xl border border-[#FF6A00] text-[#FF6A00]">
              <History className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-base sm:text-lg font-black font-gamer tracking-wider text-white uppercase flex items-center gap-2">
                HISTÓRICO & PRESETS
              </h3>
              <p className="text-xs text-neutral-400 font-tech">
                Sensibilidades salvas e presets competitivos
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

        {/* Presets List */}
        <div className="space-y-3 overflow-y-auto flex-1 pr-1">
          {presets.length === 0 ? (
            <div className="text-center py-12 text-neutral-500 font-tech">
              <Bookmark className="w-8 h-8 mx-auto mb-2 opacity-40 text-[#FF6A00]" />
              <p className="text-sm">Nenhum preset salvo ainda.</p>
              <p className="text-xs text-neutral-600 mt-1">Gere uma nova sensibilidade e clique em "Salvar Preset".</p>
            </div>
          ) : (
            presets.map((p) => (
              <div
                key={p.id}
                className="p-3.5 bg-[#121212] hover:bg-[#181818] rounded-xl border border-neutral-800 hover:border-[#FF6A00]/50 transition-all flex flex-col sm:flex-row sm:items-center justify-between gap-3"
              >
                <div className="space-y-1">
                  <div className="flex items-center gap-2">
                    <span className="text-xs font-gamer font-bold text-white tracking-wide">
                      {p.title}
                    </span>
                    <button
                      type="button"
                      onClick={() => onToggleFavorite(p.id)}
                      className="p-1 text-amber-400 hover:scale-110 transition-transform"
                    >
                      <Star className={`w-3.5 h-3.5 ${p.favorite ? 'fill-amber-400' : ''}`} />
                    </button>
                  </div>
                  <div className="text-[11px] text-neutral-400 font-tech flex flex-wrap items-center gap-2">
                    <span>{p.deviceModel}</span>
                    <span>•</span>
                    <span className="text-[#FF8A00] font-bold">{p.settings.dpi} DPI</span>
                    <span>•</span>
                    <span>Botão: {p.settings.fireButtonSize}%</span>
                  </div>
                  <div className="flex items-center gap-1.5 text-[10px] font-mono text-neutral-500 pt-0.5">
                    <span>G:{p.settings.general}</span>
                    <span>RD:{p.settings.redDot}</span>
                    <span>2X:{p.settings.scope2x}</span>
                    <span>4X:{p.settings.scope4x}</span>
                    <span>AWM:{p.settings.awm}</span>
                  </div>
                </div>

                <div className="flex items-center gap-2 shrink-0">
                  <button
                    type="button"
                    onClick={() => {
                      onLoadPreset(p);
                      onClose();
                    }}
                    className="px-3 py-1.5 bg-gradient-to-r from-[#FF6A00] to-[#FF8A00] text-black font-gamer font-bold text-xs rounded-lg shadow-sm hover:brightness-110 active:scale-95 transition-all"
                  >
                    CARREGAR
                  </button>
                  <button
                    type="button"
                    onClick={() => onDeletePreset(p.id)}
                    className="p-1.5 bg-[#1f1f1f] hover:bg-red-900/30 text-neutral-400 hover:text-red-400 rounded-lg border border-neutral-800 transition-colors"
                    title="Excluir preset"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            ))
          )}
        </div>

        {/* Footer */}
        <div className="pt-3 mt-3 border-t border-neutral-800 flex justify-end shrink-0">
          <button
            type="button"
            onClick={onClose}
            className="px-4 py-2 bg-[#1a1a1a] hover:bg-[#252525] border border-neutral-700 text-white rounded-xl text-xs font-tech font-bold"
          >
            Fechar
          </button>
        </div>
      </div>
    </div>
  );
};
