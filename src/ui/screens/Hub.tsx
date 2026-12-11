import { useEffect, useState } from 'preact/hooks';
import { useGame } from '../store';
import { prefetch } from '../../ai/gm';
import { story } from '../../engine/story';
import { TopBar } from '../components/TopBar';
import { HeroSummary, NODE_INFO } from '../components/bits';
import { WorldMap } from '../components/WorldMap';
import { Icon, nodeIconName } from '../components/Icons';
import { chooseNode, dismissNotice, ensureActMap, NODES_PER_ACT } from '../../engine/run';
import { getMapNode, visionRadius } from '../../engine/map';
import { initiativeOdds } from '../../engine/combat';
import { REGIONS } from '../../engine/data/enemies';
import { COMPANIONS } from '../../engine/data/companions';
import { useSay } from '../useVoice';
import { hubSegments } from '../../audio/narrate';

export function Hub() {
  const { run, act, openInventory } = useGame();
  const regionId = run.regions[run.act - 1];
  const region = REGIONS[regionId];

  // Migrate older saves that predate the Phase 3 procedural map.
  useEffect(() => {
    if (!run.map || run.map.act !== run.act) act(ensureActMap);
  }, [run.act, run.map?.act]);

  // Default selection to the first available choice on the map.
  const firstId = run.choices[0]?.id ?? null;
  const [selectedId, setSelectedId] = useState<string | null>(firstId);
  useEffect(() => {
    if (!selectedId || !run.choices.some((c) => c.id === selectedId)) {
      setSelectedId(run.choices[0]?.id ?? null);
    }
  }, [run.distance, run.act, run.choices.map((c) => c.id).join(',')]);

  // While there's signal, pre-write the scenes on offer so dead zones still have narration.
  useEffect(() => {
    const t = setTimeout(() => prefetch(run, () => act(() => {})), 400);
    return () => clearTimeout(t);
  }, [run.distance, run.act]);
  useSay(`hub:${run.seed}:${run.distance}:${run.act}:${run.choices.length}`, () => hubSegments(run, run.distance > 0));

  const buffered = run.narrate ? Object.keys(story(run).buffer).length + story(run).eventBuffer.length : 0;
  const isNight = run.isNight || regionId === 'underdark';
  const vision = visionRadius(run);
  const hasElf = run.heroes.some((h) => h.race === 'elf');
  const bossName = run.narrate && story(run).bible ? story(run).bible!.lieutenants[run.act - 1]?.name ?? region.boss.name : region.boss.name;

  const selIndex = Math.max(0, run.choices.findIndex((c) => c.id === selectedId));
  const selChoice = run.choices[selIndex];
  const selNode = getMapNode(run.map, selChoice?.id);
  const selInfo = selChoice ? NODE_INFO[selChoice.type] : null;

  return (
    <>
      <TopBar />
      <div class="screen hub-screen">
        {run.notice && (
          <div class="panel tight row spread">
            <div class="banner" style={{ fontSize: '1.1rem', padding: 0 }}>
              {run.notice}
            </div>
            <button class="small" onClick={() => act(dismissNotice)}>
              OK
            </button>
          </div>
        )}

        <div class="grid2">
          {run.heroes.map((h) => (
            <HeroSummary key={h.id} hero={h} />
          ))}
        </div>

        {/* Region + Time + Vision HUD */}
        <div class="row spread wrap hub-meta">
          <div class="row wrap" style={{ gap: '8px' }}>
            <strong style={{ color: 'var(--gold2)' }}>{region.name}</strong>
            <span class={`badge ${isNight ? 'bad' : 'gold'}`}>
              {isNight ? '🌙 Night' : '☀️ Day'}
            </span>
            <span class="badge" title="Fog of war sight distance">
              👁 {vision} {vision === 1 ? 'step' : 'steps'}
              {regionId === 'north' && isNight ? ' (Blizzard)' : hasElf ? ' (Elf)' : ''}
            </span>
            {run.companion && (
              <span
                class="badge gold"
                title={`${COMPANIONS[run.companion.templateId]?.combatDesc ?? ''} ${COMPANIONS[run.companion.templateId]?.outOfCombatDesc ?? ''}`}
              >
                {run.companion.icon} {run.companion.name} ({run.companion.roleName} · {run.companion.nodesLeft} left)
              </span>
            )}
          </div>
          <div class="tiny muted">
            {region.hazardText}
            {isNight ? ' · Night: tougher foes, better loot' : ''}
            {run.narrate ? ` · ${buffered} offline scenes` : ''}
          </div>
        </div>

        {/* Procedural branching world map */}
        <div class="grow col" style={{ minHeight: 0, gap: '8px' }}>
          <WorldMap
            run={run}
            selectedId={selectedId}
            onSelect={setSelectedId}
            onTravel={(idx) => act((r) => chooseNode(r, idx))}
            bossName={bossName}
          />

          {/* Car-friendly quick choice strip + travel confirm */}
          <div class="panel tight row spread wrap hub-bar">
            <div class="row wrap" style={{ gap: '8px' }}>
              {run.choices.map((n, i) => {
                const info = NODE_INFO[n.type];
                const active = i === selIndex;
                return (
                  <button
                    key={n.id ?? i}
                    class={`small row ${n.type === 'boss' ? 'primary' : ''} ${active ? 'selected' : ''}`}
                    onClick={() => {
                      if (active) act((r) => chooseNode(r, i));
                      else setSelectedId(n.id ?? null);
                    }}
                  >
                    <Icon name={nodeIconName(n.type)} size={16} />
                    <span>{n.type === 'boss' ? bossName : info.name}</span>
                  </button>
                );
              })}
            </div>
            {selChoice && selInfo && (
              <div class="row" style={{ gap: '10px' }}>
                <div class="small muted">
                  <strong>{selChoice.type === 'boss' ? bossName : selInfo.name}:</strong>{' '}
                  {selChoice.type === 'boss' ? region.boss.mechanic : selInfo.desc}
                  {selNode ? ` · Step ${selNode.col + 1}/${NODES_PER_ACT + 1}` : ''}
                  {(selChoice.type === 'elite' || selChoice.type === 'boss') && ` · Initiative ${Math.round(initiativeOdds(run) * 100)}%`}
                </div>
                <button class="primary small" onClick={() => act((r) => chooseNode(r, selIndex))}>
                  Travel →
                </button>
              </div>
            )}
          </div>
        </div>

        <div class="row spread">
          <div class="log small" style={{ maxHeight: '58px', flex: 1 }}>
            {run.log.slice(-2).map((l, idx) => (
              <div key={idx} class={`l-${l.kind ?? 'info'}`}>
                {l.text}
              </div>
            ))}
          </div>
          <button onClick={openInventory}>Inventory and characters</button>
        </div>
      </div>
    </>
  );
}
