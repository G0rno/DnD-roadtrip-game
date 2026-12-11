// Framed dark-fantasy hero portrait combining a class-tinted crest, pixel sprite and class badge.
import type { ClassId, Hero } from '../../engine/types';
import { Sprite } from './Sprite';
import { defaultLook } from '../sprites';
import { Icon, classIconName } from './Icons';

const CLASS_BG: Record<ClassId, string> = {
  fighter: 'radial-gradient(circle at 50% 35%, #5b312a, #1d1417 75%)',
  rogue: 'radial-gradient(circle at 50% 35%, #2b4539, #121a19 75%)',
  mage: 'radial-gradient(circle at 50% 35%, #382e66, #141224 75%)',
  cleric: 'radial-gradient(circle at 50% 35%, #5b4922, #1c1812 75%)',
};

const CLASS_RING: Record<ClassId, string> = {
  fighter: '#d47c5a',
  rogue: '#68be8d',
  mage: '#9e84ee',
  cleric: '#e8c468',
};

export function Portrait({
  hero,
  size = 54,
  still = false,
  showBadge = true,
}: {
  hero: Pick<Hero, 'cls' | 'look' | 'dead' | 'name'>;
  size?: number;
  still?: boolean;
  showBadge?: boolean;
}) {
  const scale = size >= 64 ? 2.6 : size >= 48 ? 2 : 1.35;
  const ring = hero.dead ? '#6b636b' : CLASS_RING[hero.cls];
  const bg = hero.dead ? 'radial-gradient(circle at 50% 35%, #2f2a32, #121014 75%)' : CLASS_BG[hero.cls];

  return (
    <div
      class={`hero-portrait ${hero.dead ? 'dead' : ''}`}
      style={{
        width: `${size}px`,
        height: `${size}px`,
        background: bg,
        borderColor: ring,
      }}
      title={hero.name}
    >
      <div class="hp-frame" />
      {hero.dead ? (
        <Icon name="grave" size={Math.round(size * 0.5)} class="muted" />
      ) : (
        <Sprite name={hero.look ?? defaultLook(hero.cls)} scale={scale} still={still} />
      )}
      {showBadge && (
        <span class="hp-badge" style={{ borderColor: ring, color: ring }}>
          <Icon name={classIconName(hero.cls)} size={Math.max(10, Math.round(size * 0.24))} />
        </span>
      )}
    </div>
  );
}
