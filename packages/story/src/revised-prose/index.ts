import type { Scene } from '@not-here/engine';
import { PROSE as OPENING } from './opening.ts';
import { PROSE as DAYS03_04 } from './days03-04.ts';
import { PROSE as DAYS05_06 } from './days05-06.ts';
import { PROSE as DAYS07_08 } from './days07-08.ts';
import { PROSE as DAYS09_10 } from './days09-10.ts';
import { PROSE as DAYS11_12 } from './days11-12.ts';
import { PROSE as DAYS13_14 } from './days13-14.ts';
import { PROSE as DAYS15_16 } from './days15-16.ts';
import { PROSE as DAY17 } from './day17.ts';
import { PROSE as DAYS18_19 } from './days18-19.ts';
import { PROSE as DAY20 } from './day20.ts';
import { PROSE as DAY21 } from './day21.ts';
import { PROSE as DAY22 } from './day22.ts';
import { PROSE as ADDITIONS } from './additions.ts';
import { DIALOGUE as DIALOGUE_EARLY } from './dialogue-early.ts';
import { DIALOGUE as DIALOGUE_MIDDLE } from './dialogue-middle.ts';
import { DIALOGUE as DIALOGUE_LATE } from './dialogue-late.ts';
import type { RevisedProseOverrides } from './types.ts';

export const REVISED_PROSE_OVERRIDES: readonly RevisedProseOverrides[] = [
  OPENING,
  DAYS03_04,
  DAYS05_06,
  DAYS07_08,
  DAYS09_10,
  DAYS11_12,
  DAYS13_14,
  DAYS15_16,
  DAY17,
  DAYS18_19,
  DAY20,
  DAY21,
  DAY22,
  ADDITIONS,
];

export const REVISED_DIALOGUE_OVERRIDES = {
  ...DIALOGUE_EARLY,
  ...DIALOGUE_MIDDLE,
  ...DIALOGUE_LATE,
};

const byScene = new Map<string, Readonly<Record<number, string>>>();
for (const overrides of REVISED_PROSE_OVERRIDES) {
  for (const [sceneId, paragraphs] of Object.entries(overrides)) {
    if (byScene.has(sceneId)) throw new Error(`Duplicate revised prose owner: ${sceneId}`);
    byScene.set(sceneId, paragraphs);
  }
}

const placeholders = (text: string): string[] => text.match(/{[^{}]+}/g)?.sort() ?? [];

export const applyRevisedProse = (scene: Scene): Scene => {
  const overrides = byScene.get(scene.id);
  if (!overrides) return scene;
  if (scene.prose.kind !== 'inline') throw new Error(`Revised prose override on non-inline scene: ${scene.id}`);
  return {
    ...scene,
    prose: {
      ...scene.prose,
      paragraphs: scene.prose.paragraphs.map((paragraph, index) => {
        const replacement = overrides[index];
        if (replacement === undefined) return paragraph;
        if (!replacement.trim()) throw new Error(`Empty revised prose override: ${scene.id}/${index}`);
        if (paragraph.text.startsWith('@line:') || replacement.startsWith('@line:')) {
          throw new Error(`Dynamic dialogue must use a rule override: ${scene.id}/${index}`);
        }
        if (paragraph.text.startsWith('@doc:\n') !== replacement.startsWith('@doc:\n')) {
          throw new Error(`Document marker changed: ${scene.id}/${index}`);
        }
        if (JSON.stringify(placeholders(paragraph.text)) !== JSON.stringify(placeholders(replacement))) {
          throw new Error(`Placeholders changed: ${scene.id}/${index}`);
        }
        return { ...paragraph, text: replacement };
      }),
    },
  };
};
