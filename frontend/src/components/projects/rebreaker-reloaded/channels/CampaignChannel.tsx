import React, { useEffect, useState } from 'react';
import {
  EVOLUTION_COMPARISON,
  GAME_SCREENSHOTS,
  REBREAKER_DOXYGEN_URL,
  REBREAKER_RELEASES_URL,
  REBREAKER_VERSION,
} from '../data';
import { getAssetUrl } from '../../../../utils/imageUrl';
import { GithubIcon } from '../../../common/SocialIcons';
import { BookOpen, ChevronLeft, ChevronRight, Download, Maximize2, X } from 'lucide-react';

interface CampaignChannelProps {
  githubUrl: string;
}

const GAME_MODES = [
  {
    title: 'Story Mode',
    accent: '#50dcff',
    desc: 'Zone 1 en 9 niveaux faits main (Ville Néon, Ascension Orbitale, Espace Profond) et combat multi-phases contre le Plasma Dreadnought (1-B).',
  },
  {
    title: 'Endless Roguelite',
    accent: '#ffd73c',
    desc: 'Vagues infinies à durée progressive, drafts de 18 cartes, événements d’arène, zones de danger et 4 perks permanents.',
  },
  {
    title: 'Editor & Strix Vault',
    accent: '#a569ff',
    desc: 'Éditeur visuel complet (9 briques, 6 mobs, durabilité 1-9 PV, lumières 2D, playlists), cartouches Strix Vault et niveaux Story remixables.',
  },
  {
    title: 'Garage & Succès',
    accent: '#32e18c',
    desc: '62 cosmétiques (palettes, 8 raquettes, 8 balles, 7 traînées, 7 explosions), 22 succès et Codex.',
  },
  {
    title: 'Mini-Games Vault',
    accent: '#ffaf37',
    desc: 'Chaîne dédiée aux cartouches secrètes déblocables avec aperçus temps réel et classements isolés.',
  },
  {
    title: 'Clavier & Manette',
    accent: '#f54173',
    desc: 'Détection auto AZERTY/QWERTY, Borderless natif, support manette complet (curseur virtuel & clavier OSK) et remapping libre.',
  },
];

export const CampaignChannel: React.FC<CampaignChannelProps> = ({ githubUrl }) => {
  const [lightboxIdx, setLightboxIdx] = useState<number | null>(null);

  useEffect(() => {
    if (lightboxIdx === null) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.stopPropagation();
        setLightboxIdx(null);
      } else if (e.key === 'ArrowRight') {
        e.stopPropagation();
        setLightboxIdx((prev) =>
          prev === null ? null : (prev + 1) % GAME_SCREENSHOTS.length
        );
      } else if (e.key === 'ArrowLeft') {
        e.stopPropagation();
        setLightboxIdx((prev) =>
          prev === null ? null : (prev - 1 + GAME_SCREENSHOTS.length) % GAME_SCREENSHOTS.length
        );
      }
    };
    window.addEventListener('keydown', handleKey, true);
    return () => window.removeEventListener('keydown', handleKey, true);
  }, [lightboxIdx]);

  const activeShot = lightboxIdx !== null ? GAME_SCREENSHOTS[lightboxIdx] : null;

  return (
    <div className="max-w-5xl mx-auto space-y-5">
      {/* Hero Split */}
      <div className="grid grid-cols-1 xl:grid-cols-12 gap-5 items-stretch">
        <div className="relative xl:col-span-7 rounded-xl overflow-hidden border border-[#50dcff]/35 bg-[#070b14]">
          <img
            src={getAssetUrl('/assets/RebreakerReloaded/title_art.webp')}
            alt="Rebreaker Reloaded"
            className="w-full h-full object-cover aspect-video"
          />
          <span className="absolute top-3 left-3 px-2.5 py-0.5 rounded bg-black/75 border border-[#50dcff]/50 rr-font-retro text-lg text-[#50dcff] leading-none">
            {REBREAKER_VERSION}
          </span>
        </div>

        <div className="xl:col-span-5 rounded-xl border border-white/10 bg-[#0f1624]/90 p-5 flex flex-col justify-between gap-4">
          <div className="space-y-2.5">
            <h1 className="rr-font-retro text-4xl text-white leading-none tracking-wider">
              REBREAKER RELOADED
            </h1>
            <p className="text-[11px] uppercase tracking-widest text-[#50dcff]">
              {REBREAKER_VERSION} · C++20 · SFML 3 · Win / Linux / macOS
            </p>
            <p className="text-xs sm:text-sm text-slate-300 leading-relaxed pt-1">
              Réinvention complète en solo de mon projet de Bachelor{' '}
              <strong className="text-white">Rebreaker</strong>, bâtie sur mon SDK 2D maison{' '}
              <strong className="text-white">RebreakerEngine</strong>. Habillé d&apos;une TV CRT
              des années 80, le jeu réunit campagne Zone 1 avec boss multi-phases, Endless
              roguelite, éditeur de niveaux, Workshop multi-stats et garage cosmétique.
            </p>
          </div>

          <div className="flex flex-wrap gap-2 pt-2">
            <a
              href={REBREAKER_RELEASES_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-3.5 py-2 rounded-lg bg-[#50dcff] hover:bg-[#7ae7ff] text-[#050912] font-bold text-xs uppercase tracking-wider transition-colors"
            >
              <Download className="w-3.5 h-3.5" />
              <span>Télécharger {REBREAKER_VERSION}</span>
            </a>
            <a
              href={githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-3.5 py-2 rounded-lg bg-white/5 hover:bg-white/15 border border-white/20 text-slate-100 font-semibold text-xs uppercase tracking-wider transition-colors"
            >
              <GithubIcon className="w-3.5 h-3.5" />
              <span>GitHub</span>
            </a>
            <a
              href={REBREAKER_DOXYGEN_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-3.5 py-2 rounded-lg bg-white/5 hover:bg-white/15 border border-white/20 text-slate-100 font-semibold text-xs uppercase tracking-wider transition-colors"
            >
              <BookOpen className="w-3.5 h-3.5 text-[#50dcff]" />
              <span>API Doxygen</span>
            </a>
          </div>
        </div>
      </div>

      {/* Game Modes & Features */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
        {GAME_MODES.map((mode) => (
          <div
            key={mode.title}
            className="rounded-xl border border-white/10 bg-[#0d1420] p-4 space-y-1.5"
          >
            <div
              className="rr-font-retro text-2xl leading-none"
              style={{ color: mode.accent }}
            >
              {mode.title}
            </div>
            <p className="text-xs text-slate-300 leading-relaxed">{mode.desc}</p>
          </div>
        ))}
      </div>

      {/* Authentic In-Game Screenshots Gallery */}
      <div className="space-y-2.5">
        <div className="text-[11px] font-bold uppercase tracking-widest text-slate-400">
          Captures in-game
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
          {GAME_SCREENSHOTS.map((shot, idx) => (
            <button
              key={shot.id}
              type="button"
              onClick={() => setLightboxIdx(idx)}
              className="group relative rounded-xl overflow-hidden border border-white/10 hover:border-[#50dcff]/60 bg-[#090e18] text-left transition-all cursor-pointer"
            >
              <div className="relative aspect-[16/10] w-full overflow-hidden bg-black">
                <img
                  src={getAssetUrl(shot.src)}
                  alt={shot.title}
                  loading="lazy"
                  className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-300"
                />
                <span className="absolute top-2 right-2 p-1.5 rounded-md bg-black/70 border border-white/15 text-slate-200 opacity-0 group-hover:opacity-100 transition-opacity">
                  <Maximize2 className="w-3.5 h-3.5" />
                </span>
              </div>
              <div className="px-3 py-2">
                <div className="rr-font-retro text-lg text-white leading-tight">
                  {shot.title}
                </div>
                <p className="text-[11px] text-slate-400 line-clamp-1 mt-0.5">
                  {shot.caption}
                </p>
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* Rebreaker (2025) -> Reloaded (2026) */}
      <div className="rounded-xl border border-white/10 bg-[#0c121e] overflow-hidden">
        <div className="grid grid-cols-12 px-4 py-2.5 border-b border-white/10 bg-[#10192b] text-[10px] font-bold uppercase tracking-widest text-slate-400">
          <div className="col-span-3">Aspect</div>
          <div className="col-span-4">Rebreaker (2025)</div>
          <div className="col-span-5 text-[#50dcff]">Reloaded {REBREAKER_VERSION} (2026)</div>
        </div>

        <div className="divide-y divide-white/5">
          {EVOLUTION_COMPARISON.map((row) => (
            <div
              key={row.metric}
              className="grid grid-cols-1 md:grid-cols-12 gap-1.5 md:gap-2 px-4 py-2.5 text-xs items-center"
            >
              <div className="md:col-span-3 font-semibold text-slate-300">
                {row.metric}
              </div>
              <div className="md:col-span-4 text-slate-400">{row.original}</div>
              <div className="md:col-span-5 text-slate-100">{row.reloaded}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Fullscreen Screenshot Lightbox */}
      {activeShot && lightboxIdx !== null && (
        <div
          className="fixed inset-0 z-50 bg-black/90 backdrop-blur-sm flex items-center justify-center p-4"
          onClick={() => setLightboxIdx(null)}
          role="dialog"
          aria-modal="true"
          aria-label={activeShot.title}
        >
          <div
            className="w-full max-w-5xl rounded-2xl border-2 border-[#50dcff]/60 bg-[#070b14] p-3 sm:p-4 space-y-3 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between gap-2 px-1">
              <div>
                <div className="rr-font-retro text-2xl text-[#50dcff] leading-none">
                  {activeShot.title}
                </div>
                <p className="text-xs text-slate-300 mt-0.5">{activeShot.caption}</p>
              </div>
              <button
                type="button"
                onClick={() => setLightboxIdx(null)}
                className="p-1.5 rounded-lg bg-white/10 hover:bg-white/20 text-white cursor-pointer shrink-0"
                aria-label="Fermer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="relative rounded-xl overflow-hidden bg-black border border-white/10">
              <img
                src={getAssetUrl(activeShot.src)}
                alt={activeShot.title}
                className="w-full max-h-[72vh] object-contain mx-auto"
              />
              <button
                type="button"
                onClick={() =>
                  setLightboxIdx(
                    (lightboxIdx - 1 + GAME_SCREENSHOTS.length) % GAME_SCREENSHOTS.length
                  )
                }
                className="absolute left-3 top-1/2 -translate-y-1/2 p-2 rounded-full bg-black/75 hover:bg-black border border-white/20 text-white cursor-pointer"
                aria-label="Capture précédente"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>
              <button
                type="button"
                onClick={() => setLightboxIdx((lightboxIdx + 1) % GAME_SCREENSHOTS.length)}
                className="absolute right-3 top-1/2 -translate-y-1/2 p-2 rounded-full bg-black/75 hover:bg-black border border-white/20 text-white cursor-pointer"
                aria-label="Capture suivante"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
            </div>

            <div className="flex items-center justify-center gap-1.5">
              {GAME_SCREENSHOTS.map((s, i) => (
                <button
                  key={s.id}
                  type="button"
                  onClick={() => setLightboxIdx(i)}
                  className={`px-2.5 py-1 rounded text-[11px] font-semibold border transition-colors cursor-pointer ${
                    i === lightboxIdx
                      ? 'bg-[#50dcff]/20 border-[#50dcff] text-[#50dcff]'
                      : 'bg-white/5 border-white/10 text-slate-400 hover:text-white'
                  }`}
                >
                  {i + 1}
                </button>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
