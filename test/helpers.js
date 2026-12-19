/** A pretend Anthropic client that returns `answer` (an object, a string, an Error, or a function of the request). */
export function fakeClaude(answer, { stop = 'end_turn' } = {}) {
  const requests = [];
  return {
    requests,
    beta: { messages: { async create(req) {
      requests.push(req);
      const a = typeof answer === 'function' ? answer(req) : answer;
      if (a instanceof Error) throw a;
      return { stop_reason: stop, content: [{ type: 'text', text: typeof a === 'string' ? a : JSON.stringify(a) }] };
    } } },
  };
}

/** Enough of localStorage for the tests. */
export function memoryStorage() {
  const m = new Map();
  return { getItem: (k) => (m.has(k) ? m.get(k) : null), setItem: (k, v) => m.set(k, String(v)), removeItem: (k) => m.delete(k), get size() { return m.size; } };
}
