import { useState } from 'preact/hooks';
import type { Run } from '../../engine/types';
import {
  buyLegendaryBatch,
  buyStartingPerk,
  deleteRun,
  exportBackup,
  loadMeta,
  loadRun,
  restoreBackup,
  saveMeta,
  saveRun,
  slotSummaries,
  type Settings,
} from '../../engine/save';
import { LEGENDARY_BATCHES, MILESTONES, STARTING_PERKS, STARTING_PERK_IDS } from '../../engine/meta';
import { newRun } from '../../engine/run';
import { Modal } from '../components/bits';

interface Props {
  onOpen: (run: Run, resumed: boolean) => void;
  openSettings?: () => void;
  settings: Settings;
  setSettings: (s: Settings) => void;
  toast: (m: string) => void;
}

export function Title({ onOpen, settings, setSettings, toast, openSettings }: Props) {
  const [, refresh] = useState(0);
  const [confirmDelete, setConfirmDelete] = useState<number | null>(null);
  const [showHall, setShowHall] = useState(false);
  const [showCamp, setShowCamp] = useState(false);
  const slots = slotSummaries();
  const meta = loadMeta();

  const start = (slot: number) => {
    const run = newRun(slot, undefined, true);
    saveRun(run);
    meta.runsStarted += 1;
    saveMeta(meta);
    onOpen(run, false);
  };

  const importFile = (e: Event) => {
    const input = e.target as HTMLInputElement;
    const file = input.files?.[0];
    if (!file) return;
    file.text().then((text) => {
      const res = restoreBackup(text);
      toast(res.message);
      refresh((v) => v + 1);
      input.value = '';
    });
  };

  return (
    <div class="screen" style={{ justifyContent: 'center', alignItems: 'center' }}>
      <div class="center col" style={{ gap: '4px', marginBottom: '8px' }}>
        <div style={{ fontSize: '3rem' }}>🎲</div>
        <h1>Roadtrip RPG</h1>
        <div class="muted">A two-player co-op adventure for the long road</div>
      </div>

      <div class="grid3" style={{ width: 'min(1100px, 100%)' }}>
        {slots.map((s) => (
          <div class="panel col" style={{ minHeight: '190px' }}>
            <div class="row spread">
              <h3>Slot {s.slot}</h3>
              {!s.empty && (
                <button class="small ghost" onClick={() => setConfirmDelete(s.slot)}>
                  🗑
                </button>
              )}
            </div>
            {s.empty ? (
              <div class="grow muted">Empty</div>
            ) : (
              <div class="grow">
                <div>{s.title}</div>
                {s.detail && <div class="small muted">{s.detail}</div>}
                {s.updatedAt && <div class="tiny dim">Saved {new Date(s.updatedAt).toLocaleString()}</div>}
              </div>
            )}
            {s.empty ? (
              <button class="primary big" onClick={() => start(s.slot)}>
                New adventure
              </button>
            ) : (
              <button
                class="primary big"
                disabled={s.broken}
                onClick={() => {
                  const run = loadRun(s.slot);
                  if (run) onOpen(run, true);
                  else toast('This save could not be read.');
                }}
              >
                Continue
              </button>
            )}
          </div>
        ))}
      </div>

      <div class="row wrap" style={{ justifyContent: 'center' }}>
        <button onClick={() => setShowCamp(true)}>
          ⛺ Camp {meta.renown > 0 ? `(${meta.renown} Renown)` : ''}
        </button>
        <button onClick={() => setShowHall(true)}>🏆 Hall of fame</button>
        <button onClick={openSettings}>⚙️ Settings and API key</button>
        <button onClick={() => exportBackup().then(toast)}>💾 Export backup</button>
        <label>
          <span class="badge" style={{ minHeight: '48px', padding: '0 16px', borderRadius: '9px', cursor: 'pointer', fontSize: '1rem', background: 'linear-gradient(180deg, #3a3240, #2a242f)', borderColor: 'var(--line2)' }}>
            📂 Import backup
          </span>
          <input type="file" accept="application/json,.json" style={{ display: 'none' }} onChange={importFile} />
        </label>
        <button class={settings.nightMode ? 'selected' : ''} onClick={() => setSettings({ ...settings, nightMode: !settings.nightMode })}>
          🌙 Night mode {settings.nightMode ? 'on' : 'off'}
        </button>
      </div>
      <div class="tiny dim">Saves stay on this iPad. Export a backup to the Files app now and then. · v0.6 (Phase 6: content, camp &amp; campaign generator)</div>

      {confirmDelete !== null && (
        <Modal title={`Delete slot ${confirmDelete}?`} onClose={() => setConfirmDelete(null)}>
          <div>This run will be gone for good (unless you have a backup).</div>
          <div class="row">
            <button
              class="danger"
              onClick={() => {
                deleteRun(confirmDelete);
                setConfirmDelete(null);
                refresh((v) => v + 1);
              }}
            >
              Delete
            </button>
            <button onClick={() => setConfirmDelete(null)}>Keep it</button>
          </div>
        </Modal>
      )}

      {showCamp && (
        <Modal title="⛺ Camp — Meta-Progression" onClose={() => setShowCamp(false)}>
          <div class="row spread wrap">
            <span class="badge gold">⭐ Renown: {meta.renown}</span>
            <span class="small muted">
              Lifetime: {meta.totalRenown} · Challenge Mode: {meta.challengeUnlocked ? 'Unlocked' : 'Beat a run to unlock'}
            </span>
          </div>

          <div class="col scroll" style={{ maxHeight: '62vh', gap: '12px' }}>
            <div>
              <h3>Starting Perks (pick 1 per hero at run start)</h3>
              <div class="grid2" style={{ marginTop: '6px' }}>
                {STARTING_PERK_IDS.map((id) => {
                  const p = STARTING_PERKS[id];
                  const owned = meta.unlockedPerks.includes(id);
                  const canBuy = !owned && meta.renown >= p.cost;
                  return (
                    <div key={id} class={`card col ${owned ? 'selected' : ''}`} style={{ gap: '4px' }}>
                      <div class="row spread">
                        <strong>
                          {p.icon} {p.name}
                        </strong>
                        {owned ? (
                          <span class="badge gold">Unlocked</span>
                        ) : (
                          <button
                            class="small primary"
                            disabled={!canBuy}
                            onClick={() => {
                              if (buyStartingPerk(meta, id)) {
                                toast(`Unlocked ${p.name}!`);
                                refresh((v) => v + 1);
                              }
                            }}
                          >
                            {p.cost} ⭐
                          </button>
                        )}
                      </div>
                      <div class="small muted">{p.desc}</div>
                    </div>
                  );
                })}
              </div>
            </div>

            <div>
              <h3>Signature Legendary Packs</h3>
              <div class="grid2" style={{ marginTop: '6px' }}>
                {(['batch1', 'batch2'] as const).map((id) => {
                  const b = LEGENDARY_BATCHES[id];
                  const owned = meta.unlockedBatches.includes(id);
                  const canBuy = !owned && meta.renown >= b.cost;
                  return (
                    <div key={id} class={`card col ${owned ? 'selected' : ''}`} style={{ gap: '4px' }}>
                      <div class="row spread">
                        <strong>✨ {b.name}</strong>
                        {owned ? (
                          <span class="badge gold">Unlocked</span>
                        ) : (
                          <button
                            class="small primary"
                            disabled={!canBuy}
                            onClick={() => {
                              if (buyLegendaryBatch(meta, id)) {
                                toast(`Unlocked ${b.name}!`);
                                refresh((v) => v + 1);
                              }
                            }}
                          >
                            {b.cost} ⭐
                          </button>
                        )}
                      </div>
                      <div class="small muted">{b.desc}</div>
                    </div>
                  );
                })}
              </div>
            </div>

            <div>
              <h3>Milestones</h3>
              <div class="col" style={{ gap: '4px', marginTop: '6px' }}>
                {MILESTONES.map((m) => {
                  const done = meta.milestones.includes(m.id);
                  return (
                    <div key={m.id} class="card row spread small">
                      <span>
                        {done ? '✅' : '⬜'} <strong>{m.label}</strong>
                      </span>
                      <span class="muted">{m.reward}</span>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </Modal>
      )}

      {showHall && (
        <Modal title="Hall of fame" onClose={() => setShowHall(false)}>
          <div class="row wrap small muted" style={{ gap: '10px' }}>
            <span>Runs: {meta.runsStarted}</span>
            <span>Furthest: {meta.bestDistance * 10} leagues</span>
            <span>Victories: {meta.hall.filter((h) => h.outcome === 'victory').length}</span>
            <span>Most bosses: {meta.hall.reduce((m, h) => Math.max(m, h.bosses), 0)}</span>
          </div>
          <div class="col scroll" style={{ maxHeight: '60vh' }}>
            {meta.hall.length === 0 && <div class="muted">No finished runs yet.</div>}
            {meta.hall.map((h, i) => (
              <div key={i} class="card col" style={{ gap: '2px' }}>
                <div class="row spread">
                  <span>
                    #{i + 1} <strong>{h.names}</strong> <span class="muted small">({h.classes})</span>
                  </span>
                  <span class="small">
                    {h.outcome === 'victory' ? '👑' : '💀'} {h.distance * 10} leagues · {h.bosses} bosses · {h.score} pts
                  </span>
                </div>
                {(h.villain || h.setting) && (
                  <div class="tiny muted">
                    {h.setting ? `${h.setting} · ` : ''}
                    {h.villain ? `vs ${h.villain}` : ''}
                    {h.challenges?.length ? ` · ${h.challenges.length} challenge(s)` : ''}
                  </div>
                )}
              </div>
            ))}
          </div>
        </Modal>
      )}
    </div>
  );
}
