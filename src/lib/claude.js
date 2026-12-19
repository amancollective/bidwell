// Sends one job to Claude with the person's own key, straight from the browser.
// Nothing goes through a Bidwell server: there isn't one.
import Anthropic from '@anthropic-ai/sdk';
import { SYSTEM, SCHEMA, userMessage, readAnswer, AnswerError } from './prompt.js';

export const MODELS = [
  ['claude-opus-5-5', 'Claude Opus 5.5 (best drafts)'],
  ['claude-sonnet-5-5', 'Claude Sonnet 5.5 (faster, cheaper)'],
];

/** Turns an error from the Claude API into a sentence the person can act on. */
export function explain(e) {
  if (e instanceof AnswerError) return e.message;
  if (e instanceof Anthropic.AuthenticationError) return "Claude didn't accept that API key. Check it in Settings.";
  if (e instanceof Anthropic.PermissionDeniedError) return "This API key isn't allowed to use that model. Pick another in Settings.";
  if (e instanceof Anthropic.RateLimitError) return 'Claude asked us to slow down. Wait a minute and try again.';
  if (e instanceof Anthropic.BadRequestError) return `Claude refused the request: ${e.message}`;
  if (e instanceof Anthropic.APIConnectionError) return "Couldn't reach Claude. Check your connection and try again.";
  if (e instanceof Anthropic.APIError) return `Claude had a problem${e.status ? ` (${e.status})` : ''}. Try again in a minute.`;
  return "Couldn't reach Claude. Check your connection and try again.";
}

/** A client for the browser. The key never leaves this page except to api.anthropic.com. */
export function browserClient(apiKey) {
  return new Anthropic({ apiKey, dangerouslyAllowBrowser: true });
}

/**
 * Reads one job. `client` is an Anthropic client, or a pretend one in tests.
 * Returns { verdict, fit, why, watchOuts, questions, proposal }.
 */
export async function readJob({ client, model = 'claude-opus-5-5', profile, job, note, previous }) {
  let response;
  try {
    response = await client.beta.messages.create({
      model,
      max_tokens: 16000,
      // If a safety check declines the request, the API retries it on a suitable model by itself.
      betas: ['server-side-fallback-2026-07-01'],
      fallbacks: 'default',
      output_config: { effort: 'medium', format: { type: 'json_schema', schema: SCHEMA } },
      system: SYSTEM,
      messages: [{ role: 'user', content: userMessage(profile, job, { note, previous }) }],
    });
  } catch (e) {
    throw new AnswerError(explain(e));
  }
  if (response.stop_reason === 'refusal') throw new AnswerError('Claude declined to read this job post.');
  if (response.stop_reason === 'max_tokens') throw new AnswerError("Claude's answer was cut off. Try a shorter job post.");
  const text = response.content.filter((b) => b.type === 'text').map((b) => b.text).join('');
  let data;
  try { data = JSON.parse(text); } catch { throw new AnswerError("Claude's answer wasn't valid JSON. Try again."); }
  return readAnswer(data);
}
