// Bidwell's page. Everything runs here, in the browser: the profile and key
// stay in this browser, and the job goes only to the Claude API.
import { readJob, browserClient, MODELS, explain } from './lib/claude.js';
import { profileReady, tidy, wordCount } from './lib/prompt.js';
import { FIELDS, loadProfile, saveProfile, loadSettings, saveSettings, loadKey, saveKey, keyRemembered, looksLikeKey, forgetEverything } from './lib/profile.js';
import { EXAMPLE_PROFILE, EXAMPLE_JOB, EXAMPLE_ANSWER } from './lib/example.js';

/** Starts the page. `deps` lets tests pass a pretend Claude and storage. */
export function start({ doc = document, win = window, makeClient = browserClient, session = win.sessionStorage, local = win.localStorage } = {}) {
  const $ = (id) => doc.getElementById(id);
  const state = { profile: loadProfile(local), settings: loadSettings(local), key: loadKey(session, local), last: null, busy: false };

  const li = (text) => { const e = doc.createElement('li'); e.textContent = text; return e; };
  let toastTimer;
  const toast = (msg) => { const t = $('toast'); t.textContent = msg; t.hidden = false; win.clearTimeout(toastTimer); toastTimer = win.setTimeout(() => { t.hidden = true; }, 3500); };
  const status = (msg, bad = false) => { const s = $('status'); s.textContent = msg; s.className = `status${bad ? ' bad' : ''}`; };

  // ---------- settings ----------
  const form = $('settings-form');
  form.elements.model.replaceChildren(...MODELS.map(([v, label]) => { const o = doc.createElement('option'); o.value = v; o.textContent = label; return o; }));
  function openSettings() {
    for (const f of FIELDS) form.elements[f].value = state.profile[f];
    form.elements.key.value = state.key;
    form.elements.remember.checked = keyRemembered(local);
    form.elements.model.value = state.settings.model;
    $('settings-error').hidden = true;
    $('settings').hidden = false;
    $('open-settings').setAttribute('aria-expanded', 'true');
    (state.key ? form.elements.about : form.elements.key).focus();
  }
  function closeSettings() {
    $('settings').hidden = true;
    $('open-settings').setAttribute('aria-expanded', 'false');
  }
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const key = form.elements.key.value.trim();
    if (key && !looksLikeKey(key)) {
      $('settings-error').textContent = 'That doesn\'t look like a Claude API key. They start with sk-ant-.';
      $('settings-error').hidden = false;
      return;
    }
    state.profile = Object.fromEntries(FIELDS.map((f) => [f, form.elements[f].value]));
    state.settings = { model: form.elements.model.value };
    state.key = key;
    saveProfile(local, state.profile);
    saveSettings(local, state.settings);
    saveKey(session, local, key, form.elements.remember.checked);
    closeSettings();
    toast('Saved in this browser.');
  });
  $('open-settings').addEventListener('click', () => ($('settings').hidden ? openSettings() : closeSettings()));
  $('close-settings').addEventListener('click', closeSettings);
  $('forget').addEventListener('click', () => {
    if (!win.confirm('Forget your profile, settings and key in this browser?')) return;
    forgetEverything(session, local);
    state.profile = loadProfile(local); state.settings = loadSettings(local); state.key = '';
    openSettings();
    toast('Forgotten.');
  });

  // ---------- the answer ----------
  function show(answer, { example = false } = {}) {
    state.last = answer;
    $('empty').hidden = true;
    $('answer').hidden = false;
    const v = $('verdict');
    v.textContent = { apply: 'Apply', maybe: 'Maybe', skip: 'Skip it' }[answer.verdict];
    v.className = `verdict ${answer.verdict}`;
    $('fit').textContent = String(answer.fit);
    $('example-note').hidden = !example;
    $('why').replaceChildren(...answer.why.map(li));
    $('watch').replaceChildren(...answer.watchOuts.map(li));
    $('watch-box').hidden = !answer.watchOuts.length;
    $('questions').replaceChildren(...answer.questions.map(li));
    $('questions-box').hidden = !answer.questions.length;
    $('proposal').value = answer.proposal;
    countWords();
  }
  const countWords = () => { $('words').textContent = `${wordCount($('proposal').value)} words`; };
  $('proposal').addEventListener('input', countWords);

  async function ask({ note = '' } = {}) {
    if (state.busy) return;
    const job = tidy($('job').value);
    if (job.length < 80) { status('Paste the whole job post first: the title, the description and the budget.', true); $('job').focus(); return; }
    if (!state.key) { status('Add your Claude API key first, under Your profile and key.', true); openSettings(); return; }
    if (!profileReady(state.profile)) { status('Fill in What you do and your skills or proof first, so the draft is about you.', true); openSettings(); return; }
    state.busy = true;
    for (const b of [$('read'), $('redraft')]) b.disabled = true;
    status(note ? 'Redrafting…' : 'Reading the job. This takes about half a minute…');
    try {
      const answer = await readJob({ client: makeClient(state.key), model: state.settings.model, profile: state.profile, job, note, previous: note ? $('proposal').value : '' });
      show(answer);
      status('');
      $('note').value = '';
    } catch (e) {
      status(e.message || explain(e), true);
    } finally {
      state.busy = false;
      for (const b of [$('read'), $('redraft')]) b.disabled = false;
    }
  }

  $('read').addEventListener('click', () => ask());
  $('redraft').addEventListener('click', () => {
    const note = $('note').value.trim();
    if (!note) { $('note').focus(); status('Say what to change, like "shorter" or "mention my Klaviyo work".', true); return; }
    if (!state.last) return;
    ask({ note });
  });
  $('example').addEventListener('click', () => {
    $('job').value = EXAMPLE_JOB;
    show(EXAMPLE_ANSWER, { example: true });
    status(`This is a made-up example for ${EXAMPLE_PROFILE.name}, a Shopify developer. Add your own profile and key to read real jobs.`);
  });
  $('copy').addEventListener('click', async () => {
    try { await win.navigator.clipboard.writeText($('proposal').value); toast('Copied. Paste it into Upwork and make it yours.'); } catch { $('proposal').select(); toast('Select the text and copy it.'); }
  });

  if (!state.key || !profileReady(state.profile)) status('Start with Your profile and key, or press Try an example.');
  return state;
}

if (typeof window !== 'undefined' && !window.BIDWELL_TEST) start();
