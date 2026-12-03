import test from 'node:test';
import assert from 'node:assert/strict';
import { createRequire } from 'node:module';
import { fileURLToPath } from 'node:url';
import { runInNewContext } from 'node:vm';
import { build } from 'esbuild';
import { createElement } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';

let Badge;
test.before(async () => {
  const bundle = await build({
    entryPoints: [fileURLToPath(new URL('./AgentActivityBadge.jsx', import.meta.url))],
    bundle: true, write: false, platform: 'node', format: 'cjs', jsx: 'automatic',
    loader: { '.png': 'dataurl', '.svg': 'dataurl' },
    external: ['react', 'react/jsx-runtime', 'react-dom', '../../context/PreferencesContext'],
  });
  const module = { exports: {} };
  const require = createRequire(import.meta.url);
  runInNewContext(bundle.outputFiles[0].text, { module, exports: module.exports,
    require: id => id === '../../context/PreferencesContext'
      ? { usePreferences: () => ({ preferences: { agentActivityIcon: 'robot' } }) }
      : require(id),
  });
  Badge = module.exports.default;
});

function render(ref, extra = {}) {
  return renderToStaticMarkup(createElement(Badge, {
    todo: { id: 1, agent_activity_at: '2026-01-05T12:00:00Z', agent_activity_action: 'created',
      agent_activity_avatar: ref },
    onDismissAgentActivity: () => {}, ...extra,
  }));
}

test('the task badge renders the current same-origin avatar while keeping its accessible action', () => {
  const html = render('frog/0123456789abcdef');
  assert.match(html, /src="\/api\/todos\/agent-avatars\/frog\/0123456789abcdef"/);
  assert.match(html, /Created by AI.*Dismiss AI activity marker/);
  assert.match(render('frog/fedcba9876543210'), /\/frog\/fedcba9876543210/);
});

test('legacy or invalid references keep the default icon; drag ghosts render no badge', () => {
  assert.match(render(null), /<svg/);
  assert.match(render('https://example.com/image.png'), /<svg/);
  assert.doesNotMatch(render('https://example.com/image.png'), /<img/);
  assert.equal(render('frog/0123456789abcdef', { isGhost: true }), '');
});
