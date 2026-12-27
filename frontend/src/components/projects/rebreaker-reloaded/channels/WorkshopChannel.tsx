import React, { useState } from 'react';
import {
  BRICK_ARCHETYPES,
  BrickArchetype,
  ENDLESS_PERKS,
  getPreviewVideoUrl,
  POWER_UPS,
  PowerUpCategory,
  STORY_ENEMIES,
} from '../data';
import { getAssetUrl } from '../../../../utils/imageUrl';
import { CrtPreviewMonitor } from '../CrtPreviewMonitor';
import { Zap } from 'lucide-react';

interface WorkshopChannelProps {
  volume: number;
  onChangeVolume: (nextVol: number) => void;
  onPlayBlip?: () => void;
}

type WorkshopTab = 'powerups' | 'perks' | 'bricks' | 'enemies';

const BrickVisual: React.FC<{ brick: BrickArchetype }> = ({ brick }) => {
  const isSpecial = brick.id === 'special';
  const isEvent = brick.id === 'event';
  const isMetal = brick.id === 'metal';
  const isBomb = brick.id === 'bomb';
  const isLantern = brick.id === 'lantern';
  const isTurret = brick.id === 'turret';

  return (
    <div
      className="relative h-8 w-24 rounded-[5px] border-2 overflow-hidden shrink-0 flex items-center justify-center"
      style={{
        background: isSpecial
          ? 'linear-gradient(120deg, #ff28f0 0%, #c846ff 45%, #50dcff 100%)'
          : isMetal
          ? 'linear-gradient(180deg, #cfdbe6 0%, #9fb0c2 55%, #7c8ea1 100%)'
          : `linear-gradient(180deg, ${brick.color} 0%, ${brick.color}cc 100%)`,
        borderColor: brick.border,
        boxShadow: isLantern
          ? `0 0 18px ${brick.color}99, inset 0 2px 0 rgba(255,255,255,0.55)`
          : `0 0 12px ${brick.color}45, inset 0 2px 0 rgba(255,255,255,0.35), inset 0 -2px 0 rgba(0,0,0,0.35)`,
      }}
      aria-hidden="true"
    >
      {/* Inner metallic recessed plate (matching GameScene.cpp) */}
      {isMetal && (
        <span className="w-[74px] h-4 rounded-[2px] border border-[#4e6074]/80 bg-white/10" />
      )}

      {/* Event brick lightning icon (matching EditorScene.cpp) */}
      {isEvent && <Zap className="w-4 h-4 text-white drop-shadow-[0_0_6px_rgba(255,255,255,0.9)]" />}

      {/* Glowing core dot for Bomb and Lantern */}
      {(isBomb || isLantern) && (
        <span
          className="rounded-full"
          style={{
            width: isLantern ? 12 : 10,
            height: isLantern ? 12 : 10,
            backgroundColor: isLantern ? '#fff9d6' : '#fff5b4',
            boxShadow: isLantern
              ? '0 0 12px 4px rgba(255, 245, 180, 0.95)'
              : '0 0 10px 2px rgba(255, 180, 50, 0.9)',
          }}
        />
      )}

      {/* Downward turret cannon notch */}
      {isTurret && (
        <span
          className="absolute bottom-0 left-1/2 -translate-x-1/2 w-0 h-0 border-l-[6px] border-r-[6px] border-t-[7px] border-l-transparent border-r-transparent"
          style={{ borderTopColor: '#ffe0e6' }}
        />
      )}
    </div>
  );
};

export const WorkshopChannel: React.FC<WorkshopChannelProps> = ({
  volume,
  onChangeVolume,
  onPlayBlip,
}) => {
  const [activeTab, setActiveTab] = useState<WorkshopTab>('powerups');
  const [categoryFilter, setCategoryFilter] = useState<'all' | PowerUpCategory>('all');
  const [selectedPowerUpId, setSelectedPowerUpId] = useState<string>(POWER_UPS[0].id);
  const [upgradeLevel, setUpgradeLevel] = useState<number>(1);

  const filteredPowerUps =
    categoryFilter === 'all'
      ? POWER_UPS
      : POWER_UPS.filter((p) => p.category === categoryFilter);

  const activePowerUp =
    POWER_UPS.find((p) => p.id === selectedPowerUpId) ?? POWER_UPS[0];

  const tabs: { id: WorkshopTab; label: string }[] = [
    { id: 'powerups', label: 'Power-Ups' },
    { id: 'perks', label: 'Endless Perks' },
    { id: 'bricks', label: 'Briques' },
    { id: 'enemies', label: 'Ennemis & Boss' },
  ];

  return (
    <div className="max-w-6xl mx-auto space-y-4">
      {/* Sub-Tabs */}
      <div className="flex flex-wrap items-center gap-2">
        {tabs.map((tab) => (
          <button
            key={tab.id}
            type="button"
            onClick={() => {
              setActiveTab(tab.id);
              onPlayBlip?.();
            }}
            className={`px-3.5 py-1.5 rounded-lg text-xs font-bold uppercase tracking-wider border transition-all cursor-pointer ${
              activeTab === tab.id
                ? 'bg-[#ffd73c]/20 border-[#ffd73c] text-[#ffd73c]'
                : 'bg-black/30 border-white/15 text-slate-300 hover:text-white'
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {activeTab === 'powerups' && (
        <div className="grid grid-cols-1 xl:grid-cols-12 gap-4 items-start">
          {/* Left Column: Power-Up Selection Grid */}
          <div className="xl:col-span-5 rounded-xl border border-white/10 bg-[#0d121d] p-4 space-y-3">
            <div className="flex flex-wrap items-center gap-1.5">
              {(
                [
                  { id: 'all', label: 'Tous' },
                  { id: 'ball', label: 'Balle' },
                  { id: 'paddle', label: 'Raquette' },
                  { id: 'tactical', label: 'Tactique' },
                ] as const
              ).map((cat) => (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => {
                    setCategoryFilter(cat.id);
                    onPlayBlip?.();
                  }}
                  className={`px-2.5 py-1 rounded text-[11px] font-bold uppercase tracking-wider border transition-colors cursor-pointer ${
                    categoryFilter === cat.id
                      ? 'bg-[#ffd73c] text-black border-[#ffd73c]'
                      : 'bg-white/5 text-slate-300 border-white/10 hover:border-white/30'
                  }`}
                >
                  {cat.label}
                </button>
              ))}
            </div>

            <div className="grid grid-cols-3 gap-2">
              {filteredPowerUps.map((p) => {
                const isSelected = p.id === activePowerUp.id;
                return (
                  <button
                    key={p.id}
                    type="button"
                    onClick={() => {
                      setSelectedPowerUpId(p.id);
                      onPlayBlip?.();
                    }}
                    className="group rounded-lg p-2 border text-center transition-all cursor-pointer flex flex-col items-center gap-1.5"
                    style={{
                      backgroundColor: isSelected ? `${p.accent}20` : 'rgba(255,255,255,0.02)',
                      borderColor: isSelected ? p.accent : 'rgba(255,255,255,0.1)',
                      boxShadow: isSelected ? `0 0 14px ${p.accent}30` : 'none',
                    }}
                  >
                    <img
                      src={getAssetUrl(p.sprite)}
                      alt={p.name}
                      className="w-10 h-10 object-contain group-hover:scale-110 transition-transform"
                      loading="lazy"
                    />
                    <div className="text-[11px] font-bold text-white truncate w-full">
                      {p.name}
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Right Column: Live Video Preview & Multi-Stat Upgrade Modules */}
          <div
            className="xl:col-span-7 rounded-xl border p-4 sm:p-5 bg-[#101521] space-y-4"
            style={{ borderColor: `${activePowerUp.accent}55` }}
          >
            <div className="flex items-center gap-3">
              <div
                className="w-11 h-11 rounded-lg border flex items-center justify-center shrink-0"
                style={{
                  borderColor: `${activePowerUp.accent}70`,
                  backgroundColor: `${activePowerUp.accent}18`,
                }}
              >
                <img
                  src={getAssetUrl(activePowerUp.sprite)}
                  alt={activePowerUp.name}
                  className="w-8 h-8 object-contain"
                />
              </div>
              <div className="min-w-0">
                <h2 className="rr-font-retro text-3xl text-white leading-none truncate">
                  {activePowerUp.name}
                </h2>
                <p className="text-xs text-slate-300 mt-1">{activePowerUp.effect}</p>
              </div>
            </div>

            {activePowerUp.previewSlug ? (
              <CrtPreviewMonitor
                videoUrl={getPreviewVideoUrl(activePowerUp.previewSlug, upgradeLevel)}
                title={activePowerUp.name}
                level={upgradeLevel}
                accent={activePowerUp.accent}
                volume={volume}
                onChangeVolume={onChangeVolume}
                onChangeLevel={(lvl) => {
                  setUpgradeLevel(lvl);
                  onPlayBlip?.();
                }}
              />
            ) : (
              /* Passive module without video clip: direct LVL 1-5 selector */
              <div className="grid grid-cols-5 gap-1.5">
                {[1, 2, 3, 4, 5].map((tier) => {
                  const isActive = tier === upgradeLevel;
                  return (
                    <button
                      key={tier}
                      type="button"
                      onClick={() => {
                        setUpgradeLevel(tier);
                        onPlayBlip?.();
                      }}
                      className="py-2 rounded-lg border text-center transition-all cursor-pointer rr-font-retro text-lg leading-none"
                      style={{
                        backgroundColor: isActive
                          ? `${activePowerUp.accent}26`
                          : 'rgba(255,255,255,0.03)',
                        borderColor: isActive ? activePowerUp.accent : 'rgba(255,255,255,0.12)',
                        color: isActive ? activePowerUp.accent : '#94a3b8',
                      }}
                    >
                      LVL {tier}
                    </button>
                  );
                })}
              </div>
            )}

            {/* v1.1.0 Multi-Stat Independent Upgrade Modules */}
            <div className="space-y-2">
              <div className="flex items-center justify-between text-[10px] font-bold uppercase tracking-widest text-slate-400">
                <span>Modules d&apos;amélioration indépendants</span>
                <span style={{ color: activePowerUp.accent }}>Palier LVL {upgradeLevel}</span>
              </div>

              <div
                className={`grid grid-cols-1 gap-2.5 ${
                  activePowerUp.stats.length >= 3
                    ? 'sm:grid-cols-3'
                    : activePowerUp.stats.length === 2
                    ? 'sm:grid-cols-2'
                    : 'sm:grid-cols-1'
                }`}
              >
                {activePowerUp.stats.map((stat) => {
                  const idx = Math.min(upgradeLevel - 1, stat.values.length - 1);
                  const currentVal = stat.values[idx];
                  const hasTier6 = stat.values.length > 5;
                  return (
                    <div
                      key={stat.label}
                      className="rounded-lg border p-3 bg-black/40 space-y-2"
                      style={{ borderColor: `${activePowerUp.accent}35` }}
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400">
                          {stat.label}
                        </span>
                        <span
                          className="rr-font-retro text-xl leading-none"
                          style={{ color: activePowerUp.accent }}
                        >
                          {currentVal}
                        </span>
                      </div>

                      {/* Segmented stat level pips */}
                      <div className="flex items-center gap-1">
                        {stat.values.map((val, pipIdx) => {
                          const lit = pipIdx <= idx;
                          return (
                            <span
                              key={`${stat.label}-${pipIdx}`}
                              className="flex-1 h-1.5 rounded-[1px]"
                              title={`Niv. ${pipIdx + 1} : ${val}`}
                              style={{
                                backgroundColor: lit
                                  ? activePowerUp.accent
                                  : 'rgba(255,255,255,0.12)',
                              }}
                            />
                          );
                        })}
                      </div>

                      {hasTier6 && (
                        <div className="text-[10px] text-slate-400">
                          Max niv. 6 :{' '}
                          <span className="text-slate-200 font-semibold">
                            {stat.values[stat.values.length - 1]}
                          </span>
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      )}

      {activeTab === 'perks' && (
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
          {ENDLESS_PERKS.map((perk) => (
            <div
              key={perk.id}
              className="rounded-xl border border-white/10 bg-[#0d1320] p-4 flex flex-col justify-between gap-3"
            >
              <div className="space-y-1.5">
                <div className="flex items-center justify-between gap-2">
                  <h3
                    className="rr-font-retro text-2xl leading-none"
                    style={{ color: perk.accent }}
                  >
                    {perk.name}
                  </h3>
                  <span className="text-[10px] uppercase tracking-wider px-2 py-0.5 rounded bg-white/5 border border-white/10 text-slate-300">
                    {perk.maxTier} paliers
                  </span>
                </div>
                <p className="text-xs text-slate-300 leading-relaxed">{perk.description}</p>
              </div>

              <div className="flex flex-wrap gap-1.5 pt-2 border-t border-white/5">
                {perk.tiers.map((tierLabel, idx) => (
                  <span
                    key={tierLabel}
                    className="text-[11px] px-2 py-0.5 rounded bg-black/40 border border-white/10 text-slate-200"
                  >
                    <span className="font-bold mr-1" style={{ color: perk.accent }}>
                      T{idx + 1}
                    </span>
                    {tierLabel}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      )}

      {activeTab === 'bricks' && (
        /* Brick Archetypes Grid (9 authentic v1.1.0 bricks, zero text on bricks) */
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3.5">
          {BRICK_ARCHETYPES.map((brick) => (
            <div
              key={brick.id}
              className="rounded-xl border border-white/10 bg-[#0d1320] p-4 flex flex-col justify-between gap-3"
            >
              <div className="space-y-3">
                <div className="flex items-center justify-between gap-3">
                  <BrickVisual brick={brick} />
                  <div className="text-right shrink-0">
                    <div className="rr-font-retro text-lg text-white leading-none">
                      {brick.hp}
                    </div>
                    <div className="text-[10px] text-slate-400">{brick.score}</div>
                  </div>
                </div>

                <div>
                  <h3 className="rr-font-retro text-2xl text-white leading-none">
                    {brick.name}
                  </h3>
                  <p className="text-xs text-slate-300 mt-1.5 leading-relaxed">
                    {brick.description}
                  </p>
                </div>
              </div>

              {brick.tierColors && (
                <div className="pt-2 border-t border-white/5 flex items-center justify-between gap-2">
                  <span className="text-[10px] uppercase tracking-wider text-slate-500">
                    Paliers Endless
                  </span>
                  <div className="flex items-center gap-1.5">
                    {brick.tierColors.map((hex, idx) => (
                      <span
                        key={hex}
                        className="w-3.5 h-2 rounded-[2px] border border-white/25"
                        style={{ backgroundColor: hex }}
                        title={`Palier ${idx}`}
                      />
                    ))}
                  </div>
                </div>
              )}
            </div>
          ))}
        </div>
      )}

      {activeTab === 'enemies' && (
        <div className="space-y-4">
          {/* Boss 1-B Spotlight Card */}
          <div className="rounded-xl border border-[#f54173]/45 bg-[#0e1322] p-4 sm:p-5 grid grid-cols-1 md:grid-cols-12 gap-4 items-center">
            <div className="md:col-span-4 flex items-center justify-center rounded-lg bg-[#070a14] border border-white/10 p-4">
              <img
                src={getAssetUrl('/assets/RebreakerReloaded/enemies/plasma_dreadnought.png')}
                alt="Plasma Dreadnought"
                className="max-h-28 w-auto object-contain drop-shadow-[0_0_18px_rgba(245,65,115,0.45)]"
              />
            </div>
            <div className="md:col-span-8 space-y-2">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h3 className="rr-font-retro text-3xl text-white leading-none">
                  PLASMA DREADNOUGHT (1-B)
                </h3>
                <span className="text-[11px] font-bold uppercase tracking-wider px-2.5 py-0.5 rounded bg-[#f54173]/20 border border-[#f54173]/60 text-[#f54173]">
                  Boss Zone 1 · 300 PV · 3 Phases
                </span>
              </div>
              <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                Boss spatial multi-phases en fin de Zone 1 : capture et expulsion gravitationnelle
                des balles, pluies de météores, bumpers hexagonaux et portes relais mobiles,
                changements de formation et séquence Final Stand avec bumpers kamikazes. Sa défaite
                débloque l&apos;Ultime <strong className="text-[#50dcff]">Plasma Orb</strong>.
              </p>
            </div>
          </div>

          {/* 6 Editor & Story Mobs / Obstacles */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3.5">
            {STORY_ENEMIES.map((enemy) => (
              <div
                key={enemy.id}
                className="rounded-xl border border-white/10 bg-[#0d1320] p-4 space-y-3"
              >
                <div className="flex items-center gap-3">
                  <div
                    className="w-14 h-12 rounded-lg border flex items-center justify-center shrink-0 bg-[#070b14] p-1.5"
                    style={{ borderColor: `${enemy.accent}55` }}
                  >
                    <img
                      src={getAssetUrl(enemy.sprite)}
                      alt={enemy.name}
                      className="max-w-full max-h-full object-contain"
                      loading="lazy"
                    />
                  </div>
                  <div className="min-w-0">
                    <div
                      className="text-[10px] font-bold uppercase tracking-wider truncate"
                      style={{ color: enemy.accent }}
                    >
                      {enemy.role}
                    </div>
                    <h3 className="rr-font-retro text-2xl text-white leading-none truncate">
                      {enemy.name}
                    </h3>
                  </div>
                </div>
                <p className="text-xs text-slate-300 leading-relaxed">{enemy.description}</p>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};
