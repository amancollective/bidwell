import { test } from 'node:test';
import assert from 'node:assert/strict';
import { loadProfile, saveProfile, loadSettings, saveSettings, loadKey, saveKey, keyRemembered, looksLikeKey, forgetEverything } from '../src/lib/profile.js';
import { EXAMPLE_PROFILE } from '../src/lib/example.js';
import { memoryStorage } from './helpers.js';

test('the profile and settings round-trip, and only known fields are kept', () => {
  const local = memoryStorage();
  saveProfile(local, { ...EXAMPLE_PROFILE, extra: 'dropped' });
  const p = loadProfile(local);
  assert.equal(p.name, 'Sam Rivera');
  assert.ok(!('extra' in p));
  saveSettings(local, { model: 'claude-sonnet-5-5', other: 1 });
  assert.deepEqual(loadSettings(local), { model: 'claude-sonnet-5-5' });
  local.setItem('bidwell.profile', '{broken');
  assert.equal(loadProfile(local).name, '');
});

test('the key stays in the tab unless remembered, and can be forgotten', () => {
  const session = memoryStorage(), local = memoryStorage();
  saveKey(session, local, ' sk-ant-abc ', false);
  assert.equal(loadKey(session, local), 'sk-ant-abc');
  assert.equal(keyRemembered(local), false);
  saveKey(session, local, 'sk-ant-xyz', true);
  assert.equal(session.getItem('bidwell.key'), null);
  assert.equal(keyRemembered(local), true);
  saveProfile(local, EXAMPLE_PROFILE);
  forgetEverything(session, local);
  assert.equal(local.size + session.size, 0);
});

test('looksLikeKey is a rough check', () => {
  assert.equal(looksLikeKey('sk-ant-api03-' + 'a'.repeat(40)), true);
  assert.equal(looksLikeKey('hello'), false);
});
