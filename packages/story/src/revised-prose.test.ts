import { describe, expect, it } from 'vitest';
import type { Scene } from '@not-here/engine';
import { ALL_SCENES, buildContent } from './content.ts';
import { buildRevisedContent, REVISED_SCENES } from './revised.ts';
import { applyRevisedProse, REVISED_PROSE_OVERRIDES } from './revised-prose/index.ts';

describe('revised prose overlays', () => {
  it('applies every override to an existing paragraph', () => {
    const scenes = new Map(REVISED_SCENES.map(scene => [scene.id, scene]));
    for (const overrides of REVISED_PROSE_OVERRIDES) {
      for (const [sceneId, paragraphs] of Object.entries(overrides)) {
        const scene = scenes.get(sceneId);
        expect(scene, sceneId).toBeDefined();
        expect(scene?.prose.kind).toBe('inline');
        if (scene?.prose.kind !== 'inline') continue;
        for (const [index, replacement] of Object.entries(paragraphs)) {
          expect(scene.prose.paragraphs[Number(index)]?.text, `${sceneId}/${index}`).toBe(replacement);
        }
      }
    }
  });

  it('leaves the original edition and its dynamic dialogue untouched', () => {
    const original = buildContent();
    for (const scene of ALL_SCENES) expect(original.scenes.get(scene.id)?.prose).toEqual(scene.prose);
    expect(() => buildContent({ 'missing-rule': 'Replacement.' })).toThrow('Unknown dialogue override');
  });

  it('changes only paragraph text and retains conditions and story data', () => {
    const scene: Scene = {
      id: 'n1-walk',
      prose: { kind: 'inline', paragraphs: [
        { text: 'Original road.' },
        { text: 'Original diner.', when: { op: 'flag', key: 'sample' } },
      ] },
      choices: [],
      onEnter: [{ op: 'flag.set', key: 'sample', value: true }],
    };
    const revised = applyRevisedProse(scene);
    expect(revised).not.toBe(scene);
    expect(revised.choices).toBe(scene.choices);
    expect(revised.onEnter).toBe(scene.onEnter);
    if (revised.prose.kind !== 'inline') throw new Error('Expected inline prose');
    expect(revised.prose.paragraphs[0]?.text).toContain('Gravel gives way to pavement');
    expect(revised.prose.paragraphs[1]?.text).toContain('someone is still working');
    expect(revised.prose.paragraphs[1]?.when).toEqual({ op: 'flag', key: 'sample' });
  });

  it('builds the complete revised story with all dialogue overrides', () => {
    expect(buildRevisedContent().scenes.size).toBe(REVISED_SCENES.length);
  });
});
