import assert from 'node:assert/strict';
import { mkdirSync, mkdtempSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { dirname, join } from 'node:path';
import { test } from 'node:test';
import { checkSource } from '../scripts/check-source.mjs';

function fixture(t) {
  const root = mkdtempSync(join(tmpdir(), 'startup-source-'));
  t.after(() => rmSync(root, { recursive: true, force: true }));
  return {
    root,
    write(path, contents) {
      const file = join(root, path);
      mkdirSync(dirname(file), { recursive: true });
      writeFileSync(file, contents);
    },
  };
}

const skill = (name, body = '') =>
  ['---', 'name: ' + name, 'description: Run this workflow.', '---', body].join('\n');

test('accepts valid resources and ignores external links and fenced examples', t => {
  const { root, write } = fixture(t);
  write('skills/start/SKILL.md', skill('start', [
    '[guide](../../references/workflow.md#section)',
    '[example](https://example.com/guide.md)',
    '[section](#local)',
    '~~~markdown',
    '[example](fake.md)',
    '~~~',
  ].join('\n')));
  write('references/workflow.md', '# Section');
  assert.deepEqual(checkSource(root), []);
});

test('identifies each missing required frontmatter field', t => {
  const { root, write } = fixture(t);
  write('skills/start/SKILL.md', '---\n---\n# Start');
  assert.match(checkSource(root).join('\n'), /description/);
  assert.match(checkSource(root).join('\n'), /name/);
});

test('reports folder mismatches and duplicate declared names', t => {
  const { root, write } = fixture(t);
  write('skills/start/SKILL.md', skill('start'));
  write('skills/second/SKILL.md', skill('start'));
  assert.match(checkSource(root).join('\n'), /second.*start/);
  assert.match(checkSource(root).join('\n'), /duplicate.*start/i);
});

test('names the missing nested dependency', t => {
  const { root, write } = fixture(t);
  write('skills/start/SKILL.md', skill('start', '[guide](guide.md)'));
  write('skills/start/guide.md', '[missing](absent.md)');
  assert.match(checkSource(root).join('\n'), /guide\.md.*absent\.md/);
});

test('release mode requires precisely the expected IDs', t => {
  const { root, write } = fixture(t);
  write('skills/start/SKILL.md', skill('start'));
  write('skills/extra/SKILL.md', skill('extra'));
  const issues = checkSource(root, { expectedIds: ['start', 'debugging'] }).join('\n');
  assert.match(issues, /missing.*debugging/i);
  assert.match(issues, /unexpected.*extra/i);
});
