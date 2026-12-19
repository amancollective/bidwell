# Contributing to Bidwell

Thanks for helping. Bidwell reads only what you paste and never touches Upwork itself. Changes that keep it that way are the easiest to accept.

## Before you start

- **Bugs:** open an issue with the "Something's broken" form. Say what you did, what you expected and what you saw.
- **Ideas:** open an issue with the "Idea" form before writing code, so we can agree on the shape first.
- **Small fixes** (typos, docs, a clear bug) can go straight to a pull request.

## Working on the code

You need [Node.js](https://nodejs.org) 22 or newer. `npm install` adds the official Claude API client, `@anthropic-ai/sdk`, and `esbuild`, which bundles it into one file for the browser.

```bash
npm install     # the Claude API client, and esbuild to bundle it
npm run dev     # build, then open http://localhost:4321
npm test        # run the tests
```

How it fits together:

| Path | What it does |
| --- | --- |
| `src/lib/prompt.js` | What Bidwell asks Claude, and how it checks the answer. No network. |
| `src/lib/claude.js` | Sends one job to Claude with your key, straight from your browser. |
| `src/lib/profile.js` | Your profile and settings, kept in your browser. |
| `src/lib/example.js` | A made-up job and answer for trying Bidwell without a key. |
| `src/app.js` | The page: your profile, the job you paste, and the result. |
| `src/index.html` | The page itself, with the brand colours and fonts in `src/app.css`. |
| `scripts/build.mjs` | Bundles everything into `dist/` with esbuild. `dist/` is the whole app. |
| `test/` | Tests using Node's built-in test runner, with a pretend Claude. They never call the real one. |

## Guidelines

- **Never touch Upwork.** Bidwell only reads what a person pastes. No browser extension, no scraping, no submitting: Upwork restricts accounts for that.
- **Drafts only claim what the profile says.** The instructions forbid inventing experience, clients or results. Don't weaken them.
- **The key stays in the browser.** It goes only to the Claude API. No analytics, and no scripts or fonts from other sites.
- **Never call the real Claude in tests.** The client is passed in, so tests use a pretend one.
- **Plain language.** Messages and docs are read by people who aren't developers. Say what to do, not what went wrong inside.
- Add or update tests with your change, and run `npm test` before opening a pull request.

## Pull requests

Keep each one to a single change, describe what someone would see before and after, and add a screenshot for anything visual.

By contributing, you agree that your contribution is licensed under the [MIT licence](LICENSE).

## Be kind

Assume good intent, keep feedback about the work, and help newcomers. Harassment of any kind isn't welcome here.
