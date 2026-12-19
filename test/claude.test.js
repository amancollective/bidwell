import { test } from 'node:test';
import assert from 'node:assert/strict';
import Anthropic from '@anthropic-ai/sdk';
import { readJob, explain, MODELS } from '../src/lib/claude.js';
import { SYSTEM, SCHEMA } from '../src/lib/prompt.js';
import { EXAMPLE_PROFILE, EXAMPLE_JOB, EXAMPLE_ANSWER } from '../src/lib/example.js';
import { fakeClaude } from './helpers.js';

const good = { ...EXAMPLE_ANSWER, watch_outs: EXAMPLE_ANSWER.watchOuts };

test('asks Claude for structured JSON and returns the checked answer', async () => {
  const client = fakeClaude(good);
  const a = await readJob({ client, model: 'claude-opus-5-5', profile: EXAMPLE_PROFILE, job: EXAMPLE_JOB });
  assert.equal(a.verdict, 'apply');
  assert.equal(a.fit, 9);
  const req = client.requests[0];
  assert.equal(req.model, 'claude-opus-5-5');
  assert.equal(req.system, SYSTEM);
  assert.deepEqual(req.output_config, { effort: 'medium', format: { type: 'json_schema', schema: SCHEMA } });
  assert.equal(req.fallbacks, 'default');
  assert.deepEqual(req.betas, ['server-side-fallback-2026-07-01']);
  assert.ok(!('temperature' in req));
});

test('refusals, cut-off answers and bad JSON become readable errors', async () => {
  const base = { model: 'claude-opus-5-5', profile: EXAMPLE_PROFILE, job: EXAMPLE_JOB };
  await assert.rejects(readJob({ ...base, client: fakeClaude(good, { stop: 'refusal' }) }), /declined/);
  await assert.rejects(readJob({ ...base, client: fakeClaude(good, { stop: 'max_tokens' }) }), /cut off/);
  await assert.rejects(readJob({ ...base, client: fakeClaude('nope') }), /valid JSON/);
  const auth = new Anthropic.AuthenticationError(401, { error: {} }, 'bad', new Headers());
  await assert.rejects(readJob({ ...base, client: fakeClaude(auth) }), /didn't accept that API key/);
});

test('explain covers the common API errors', () => {
  assert.match(explain(new Anthropic.RateLimitError(429, { error: {} }, 'x', new Headers())), /slow down/);
  assert.match(explain(new Anthropic.APIConnectionError({ message: 'x' })), /connection/);
  assert.match(explain(new Error('x')), /Couldn't reach Claude/);
});

test('the model list starts with the default', () => {
  assert.equal(MODELS[0][0], 'claude-opus-5-5');
});
