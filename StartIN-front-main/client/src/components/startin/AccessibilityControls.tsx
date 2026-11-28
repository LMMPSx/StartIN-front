import React from "react";
import {
  Accessibility,
  Contrast,
  Moon,
  RotateCcw,
  Sun,
  ZoomIn,
  ZoomOut,
} from "@/icons";
import { useTheme, ZOOM_LEVELS } from "@/contexts/ThemeContext";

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
              Modo Alto Contraste
            </span>
            <span className="mt-0.5 block text-xs text-[#82909a]">
              Aplica contraste máximo com fundo preto, texto branco/amarelo e bordas visíveis.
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
              Ampliação / Zoom de Leitura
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
