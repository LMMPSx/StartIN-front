import React, { useEffect, useRef, useState } from "react";
import {
  Accessibility,
  Contrast,
  Moon,
  RotateCcw,
  Sun,
  X,
  ZoomIn,
  ZoomOut,
} from "@/icons";
import { useTheme, ZOOM_LEVELS } from "@/contexts/ThemeContext";

function A11yPopoverBody({ onClose }: { onClose?: () => void }) {
  const {
    theme,
    toggleTheme,
    highContrast,
    toggleHighContrast,
    zoom,
    setZoom,
    zoomIn,
    zoomOut,
    resetAccessibility,
  } = useTheme();

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between border-b border-[#edf1f4] pb-2.5">
        <div className="flex items-center gap-2">
          <Accessibility size={16} className="text-[#111827]" />
          <span className="text-xs font-extrabold text-[#111827]">
            Acessibilidade &amp; Exibição
          </span>
        </div>
        {onClose && (
          <button
            type="button"
            onClick={onClose}
            aria-label="Fechar painel de acessibilidade"
            className="rounded-lg p-1 text-gray-500 transition hover:bg-gray-100 hover:text-black"
          >
            <X size={14} />
          </button>
        )}
      </div>

      {/* Modo Escuro */}
      <div className="flex items-center justify-between gap-3">
        <div>
          <p className="text-xs font-bold text-[#111827]">Modo escuro</p>
          <p className="text-[11px] text-[#64748b]">Reduz cansaço visual em ambientes escuros</p>
        </div>
        <button
          type="button"
          role="switch"
          aria-checked={theme === "dark"}
          aria-label="Alternar modo escuro"
          onClick={toggleTheme}
          className={`flex h-7 w-12 shrink-0 items-center rounded-full p-1 transition-colors ${
            theme === "dark" ? "bg-[#FEC908]" : "bg-[#cbd5e1]"
          }`}
        >
          <span
            className={`flex h-5 w-5 items-center justify-center rounded-full bg-white text-[#111827] shadow transition-transform ${
              theme === "dark" ? "translate-x-5" : "translate-x-0"
            }`}
          >
            {theme === "dark" ? <Moon size={11} /> : <Sun size={11} />}
          </span>
        </button>
      </div>

      {/* Modo Alto Contraste para Deficientes Visuais */}
      <div className="flex items-center justify-between gap-3 border-t border-[#edf1f4] pt-3">
        <div>
          <p className="text-xs font-bold text-[#111827]">Alto contraste (Baixa visão)</p>
          <p className="text-[11px] text-[#64748b]">
            Fundo preto puro, textos nítidos e bordas reforçadas
          </p>
        </div>
        <button
          type="button"
          role="switch"
          aria-checked={highContrast}
          aria-label="Alternar modo de alto contraste"
          onClick={toggleHighContrast}
          className={`flex h-7 w-12 shrink-0 items-center rounded-full p-1 transition-colors ${
            highContrast ? "bg-[#111827]" : "bg-[#cbd5e1]"
          }`}
        >
          <span
            className={`flex h-5 w-5 items-center justify-center rounded-full bg-white text-[#111827] shadow transition-transform ${
              highContrast ? "translate-x-5" : "translate-x-0"
            }`}
          >
            <Contrast size={11} />
          </span>
        </button>
      </div>

      {/* Controle de Zoom */}
      <div className="border-t border-[#edf1f4] pt-3">
        <div className="flex items-center justify-between">
          <span className="text-xs font-bold text-[#111827]">Zoom da interface</span>
          <span className="rounded-md bg-[#f3f6f8] px-2 py-0.5 text-[11px] font-black text-[#111827]">
            {zoom}%
          </span>
        </div>
        <div className="mt-2.5 flex items-center gap-2">
          <button
            type="button"
            onClick={zoomOut}
            disabled={zoom <= ZOOM_LEVELS[0]}
            aria-label="Diminuir zoom"
            className="flex h-9 w-10 items-center justify-center rounded-lg border border-gray-200 bg-white text-[#111827] transition hover:bg-gray-100 disabled:opacity-40"
          >
            <ZoomOut size={15} />
          </button>
          <div className="flex flex-1 gap-1">
            {ZOOM_LEVELS.map((z) => (
              <button
                key={z}
                type="button"
                onClick={() => setZoom(z)}
                aria-pressed={zoom === z}
                className={`flex-1 rounded-lg py-1.5 text-[10.5px] font-extrabold transition ${
                  zoom === z
                    ? "bg-[#111827] text-[#FEC908]"
                    : "border border-gray-200 bg-white text-[#475569] hover:bg-gray-100"
                }`}
              >
                {z}%
              </button>
            ))}
          </div>
          <button
            type="button"
            onClick={zoomIn}
            disabled={zoom >= ZOOM_LEVELS[ZOOM_LEVELS.length - 1]}
            aria-label="Aumentar zoom"
            className="flex h-9 w-10 items-center justify-center rounded-lg border border-gray-200 bg-white text-[#111827] transition hover:bg-gray-100 disabled:opacity-40"
          >
            <ZoomIn size={15} />
          </button>
        </div>
      </div>

      {(highContrast || zoom !== 100) && (
        <button
          type="button"
          onClick={resetAccessibility}
          className="flex w-full items-center justify-center gap-1.5 rounded-xl border border-gray-200 bg-[#f8fafc] py-2 text-[11px] font-bold text-[#111827] transition hover:bg-gray-100"
        >
          <RotateCcw size={12} /> Restaurar acessibilidade padrão
        </button>
      )}
    </div>
  );
}

export function HeaderThemeA11yBar() {
  const { theme, toggleTheme, highContrast, zoom } = useTheme();
  const [open, setOpen] = useState(false);
  const wrapRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onOutside = (e: MouseEvent) => {
      if (wrapRef.current && !wrapRef.current.contains(e.target as Node)) {
        setOpen(false);
      }
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    document.addEventListener("mousedown", onOutside);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("mousedown", onOutside);
      document.removeEventListener("keydown", onKey);
    };
  }, []);

  return (
    <div className="relative flex items-center gap-1.5" ref={wrapRef}>
      <button
        type="button"
        onClick={toggleTheme}
        aria-label={theme === "dark" ? "Ativar modo claro" : "Ativar modo escuro"}
        title={theme === "dark" ? "Modo claro" : "Modo escuro"}
        className="rounded-lg p-2 text-[#687681] transition hover:bg-[#f2f5f7] hover:text-[#111827]"
      >
        {theme === "dark" ? <Sun size={17} /> : <Moon size={17} />}
      </button>

      <button
        type="button"
        onClick={() => setOpen((p) => !p)}
        aria-expanded={open}
        aria-label="Configurações de acessibilidade (Zoom e Alto Contraste)"
        title="Acessibilidade (Zoom e Alto Contraste)"
        className={`inline-flex items-center gap-1.5 rounded-lg px-2.5 py-1.5 text-xs font-bold transition ${
          highContrast || zoom > 100
            ? "bg-[#111827] text-[#FEC908]"
            : "text-[#687681] hover:bg-[#f2f5f7] hover:text-[#111827]"
        }`}
      >
        <Accessibility size={17} />
        <span className="hidden sm:inline">Acessibilidade</span>
        {zoom > 100 && <span className="text-[10px] font-black">{zoom}%</span>}
      </button>

      {open && (
        <div
          role="dialog"
          aria-label="Controles de acessibilidade e exibição"
          className="absolute right-0 top-11 z-50 w-80 max-w-[92vw] rounded-2xl border border-[#e3e8ec] bg-white p-4 shadow-xl"
        >
          <A11yPopoverBody onClose={() => setOpen(false)} />
        </div>
      )}
    </div>
  );
}

export function AccessibilityFloatingWidget() {
  const { theme, toggleTheme, highContrast, zoom } = useTheme();
  const [open, setOpen] = useState(false);
  const wrapRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onOutside = (e: MouseEvent) => {
      if (wrapRef.current && !wrapRef.current.contains(e.target as Node)) {
        setOpen(false);
      }
    };
    document.addEventListener("mousedown", onOutside);
    return () => document.removeEventListener("mousedown", onOutside);
  }, []);

  return (
    <div ref={wrapRef} className="fixed bottom-4 right-4 z-50 flex flex-col items-end gap-2">
      {open && (
        <div
          role="dialog"
          aria-label="Modo escuro e acessibilidade"
          className="w-80 max-w-[92vw] rounded-2xl border border-[#e3e8ec] bg-white p-4 shadow-2xl"
        >
          <A11yPopoverBody onClose={() => setOpen(false)} />
        </div>
      )}
      <div className="flex items-center gap-2">
        <button
          type="button"
          onClick={toggleTheme}
          aria-label={theme === "dark" ? "Ativar modo claro" : "Ativar modo escuro"}
          title={theme === "dark" ? "Ativar modo claro" : "Ativar modo escuro"}
          className="flex h-11 w-11 items-center justify-center rounded-full border border-slate-200 bg-white text-[#111827] shadow-lg transition hover:scale-105"
        >
          {theme === "dark" ? <Sun size={18} /> : <Moon size={18} />}
        </button>
        <button
          type="button"
          onClick={() => setOpen((p) => !p)}
          aria-expanded={open}
          aria-label="Abrir acessibilidade e contraste"
          className="inline-flex h-11 items-center gap-2 rounded-full border border-[#FEC908] bg-[#111827] px-4 text-xs font-extrabold text-[#FEC908] shadow-lg transition hover:scale-105"
        >
          <Accessibility size={18} />
          <span>Acessibilidade</span>
          {(highContrast || zoom > 100) && (
            <span className="rounded-full bg-[#FEC908] px-1.5 py-0.5 text-[10px] font-black text-[#111827]">
              {highContrast ? "AC" : `${zoom}%`}
            </span>
          )}
        </button>
      </div>
    </div>
  );
}

export function AppearanceAndA11yCard() {
  const {
    theme,
    toggleTheme,
    highContrast,
    toggleHighContrast,
    zoom,
    setZoom,
    zoomIn,
    zoomOut,
    resetAccessibility,
  } = useTheme();

  return (
    <section className="mt-5 rounded-2xl border border-[#e2e7eb] bg-white p-6">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2.5">
          <Accessibility size={20} className="text-[#111827]" />
          <div>
            <h2 className="text-base font-extrabold text-[#123b62]">
              Aparência &amp; Acessibilidade Visual
            </h2>
            <p className="text-xs text-[#788691]">
              Personalize tema escuro, alto contraste para baixa visão e zoom da plataforma.
            </p>
          </div>
        </div>
        {(highContrast || zoom !== 100) && (
          <button
            type="button"
            onClick={resetAccessibility}
            className="inline-flex items-center gap-1.5 rounded-xl border border-gray-200 bg-[#f8fafc] px-3 py-1.5 text-xs font-bold text-[#111827] hover:bg-gray-100"
          >
            <RotateCcw size={13} /> Restaurar padrão
          </button>
        )}
      </div>

      <div className="mt-4 divide-y divide-[#eef1f3]">
        <div className="flex items-center justify-between gap-4 py-4">
          <div>
            <span className="block text-sm font-bold text-[#284a67]">Modo escuro</span>
            <span className="mt-0.5 block text-xs text-[#82909a]">
              Alterna a interface entre o tema claro e o tema escuro confortável.
            </span>
          </div>
          <button
            type="button"
            role="switch"
            aria-checked={theme === "dark"}
            onClick={toggleTheme}
            className={`flex h-7 w-12 shrink-0 items-center rounded-full p-1 transition-colors ${
              theme === "dark" ? "bg-[#111827]" : "bg-[#b8c4cc]"
            }`}
          >
            <div
              className={`flex h-5 w-5 items-center justify-center rounded-full bg-white text-[#111827] shadow transition-transform ${
                theme === "dark" ? "translate-x-5" : "translate-x-0"
              }`}
            >
              {theme === "dark" ? <Moon size={11} /> : <Sun size={11} />}
            </div>
          </button>
        </div>

        <div className="flex items-center justify-between gap-4 py-4">
          <div>
            <span className="block text-sm font-bold text-[#284a67]">
              Modo Alto Contraste (Deficiência Visual)
            </span>
            <span className="mt-0.5 block text-xs text-[#82909a]">
              Aplica contraste máximo (fundo preto, texto branco/amarelo e bordas visíveis).
            </span>
          </div>
          <button
            type="button"
            role="switch"
            aria-checked={highContrast}
            onClick={toggleHighContrast}
            className={`flex h-7 w-12 shrink-0 items-center rounded-full p-1 transition-colors ${
              highContrast ? "bg-[#111827]" : "bg-[#b8c4cc]"
            }`}
          >
            <div
              className={`flex h-5 w-5 items-center justify-center rounded-full bg-white text-[#111827] shadow transition-transform ${
                highContrast ? "translate-x-5" : "translate-x-0"
              }`}
            >
              <Contrast size={11} />
            </div>
          </button>
        </div>

        <div className="flex flex-col justify-between gap-3 py-4 sm:flex-row sm:items-center">
          <div>
            <span className="block text-sm font-bold text-[#284a67]">
              Ampliação / Zoom de Leitura ({zoom}%)
            </span>
            <span className="mt-0.5 block text-xs text-[#82909a]">
              Amplia fontes, botões e cartões em até 150% mantendo o layout responsivo.
            </span>
          </div>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={zoomOut}
              disabled={zoom <= ZOOM_LEVELS[0]}
              aria-label="Diminuir zoom"
              className="flex h-9 w-9 items-center justify-center rounded-lg border border-gray-200 bg-white text-[#111827] transition hover:bg-gray-100 disabled:opacity-40"
            >
              <ZoomOut size={15} />
            </button>
            <div className="flex gap-1">
              {ZOOM_LEVELS.map((z) => (
                <button
                  key={z}
                  type="button"
                  onClick={() => setZoom(z)}
                  className={`rounded-lg px-2.5 py-2 text-xs font-extrabold transition ${
                    zoom === z
                      ? "bg-[#111827] text-[#FEC908]"
                      : "border border-gray-200 bg-white text-[#486680] hover:bg-gray-100"
                  }`}
                >
                  {z}%
                </button>
              ))}
            </div>
            <button
              type="button"
              onClick={zoomIn}
              disabled={zoom >= ZOOM_LEVELS[ZOOM_LEVELS.length - 1]}
              aria-label="Aumentar zoom"
              className="flex h-9 w-9 items-center justify-center rounded-lg border border-gray-200 bg-white text-[#111827] transition hover:bg-gray-100 disabled:opacity-40"
            >
              <ZoomIn size={15} />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
