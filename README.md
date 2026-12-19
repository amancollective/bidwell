<p align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="assets/brand/bidwell-logo-on-dark.svg">
    <img src="assets/brand/bidwell-logo.svg" alt="Bidwell" width="240">
  </picture>
</p>

<p align="center"><b>Should you bid on this job, and what should you say?</b><br>Paste an Upwork job post. Bidwell gives you a straight verdict, the red flags, and a proposal draft written from your own profile. It runs in your browser with your own Claude key.</p>

<p align="center">
  <a href="https://amancollective.github.io/bidwell/"><b>Open Bidwell</b></a> ·
  <a href="#how-to-use-it">How to use it</a> ·
  <a href="#what-happens-to-your-data">What happens to your data</a> ·
  <a href="#why-you-paste-the-job-in">Why you paste the job in</a>
</p>

![Bidwell with a made-up Shopify job pasted on the left. On the right: Apply, 9 out of 10 fit, three reasons, two things to watch out for, and the start of a proposal draft.](docs/example.png)

## What it does

Good freelancers lose hours a week reading job posts that were never worth a bid, then writing proposals from scratch for the ones that were.

Bidwell does the first read for you:

- **A verdict:** apply, maybe or skip, with a fit score out of 10 and the reasons.
- **Watch-outs:** a budget far below the work, vague scope, unpaid "test" tasks, a client who wants to talk or pay off the platform, and other signs of trouble. It only mentions what the post shows.
- **Questions worth asking** the client, the kind that show you read the post.
- **A proposal draft** that opens with the client's problem, shows your most relevant proof, and ends with an easy next step. It's written from your profile only: Bidwell never invents clients, numbers or results.

You read the draft, change it, and post it on Upwork yourself.

## How to use it

1. Open **[Bidwell](https://amancollective.github.io/bidwell/)**. Press **Try an example** to see an answer without setting anything up.
2. Click **Your profile and key**. Paste your Claude API key, then fill in what you do, your skills and your proof: projects, results and clients you're happy to mention. Paste one or two proposals you've written before if you want drafts to sound like you. Click **Save**.
3. On Upwork, copy the whole job post, including the budget and the client's details, and paste it into Bidwell.
4. Click **Read this job**. The answer takes about half a minute.
5. Edit the draft, click **Copy proposal**, and paste it into Upwork. Want it different? Type a note like "shorter" or "mention my Klaviyo work" and click **Redraft**.

### Getting a Claude API key

Sign in to the [Claude Console](https://platform.claude.com), add a payment method, and create an API key. Set a monthly spend limit there too, so there are no surprises. Each job Bidwell reads costs a few cents, depending on how long the post and your profile are.

To spend less, pick **Claude Sonnet 5.5** under Model in **Your profile and key**. It's faster and cheaper; Opus writes the better drafts.

## What happens to your data

- **Your profile and settings** are saved in this browser only.
- **Your API key** is kept in this browser tab and forgotten when you close it, unless you tick **Remember the key on this device**.
- **The job post and your profile** go to the Claude API, with your key, each time you click **Read this job** or **Redraft**. Nowhere else: Bidwell has no server, no analytics and no tracking, and the page is only allowed to connect to `api.anthropic.com`.
- **Forget everything** in **Your profile and key** wipes it all from this browser.

If you'd rather keep your key off a shared web address, run Bidwell on your own computer (below) or on your own domain.

## Why you paste the job in

Many Upwork tools are browser extensions that read job pages for you. Upwork's help centre warns that an extension that reads or changes Upwork pages can get your account restricted. Bidwell never touches Upwork: it reads only what you paste, and you submit every proposal yourself.

Bidwell isn't Upwork-only, either. Paste a brief from any platform or a client email and it works the same way.

## Limits

- **It's only as good as your profile.** With thin proof, drafts are generic. Add real results and they get sharp.
- **It reads what you paste.** If you leave out the budget or the client's history, the verdict can't take them into account.
- **It's a first draft.** Always read it before sending. It's your name on the proposal.

## Run it on your own computer

You need [Node.js](https://nodejs.org) 22 or newer.

```bash
git clone https://github.com/amancollective/bidwell.git
cd bidwell
npm install
npm run dev     # open http://localhost:4321
```

`npm run build` puts the whole app in `dist/`. Copy that folder to any static host to run your own copy.

## Making changes

```bash
npm test         # tests use a pretend Claude, so they're free and offline
npm run build    # bundles the app into dist/
```

What Bidwell asks Claude, and how it checks the answer, is in [`src/lib/prompt.js`](src/lib/prompt.js).

## Want help?

Bidwell is made by **Aman Dudeja**. If you'd like it set up for your agency, or a proposal process built around your best work, get in touch at **[amandudeja.com](https://amandudeja.com)**.

## Licence

Bidwell is released under the [MIT licence](LICENSE). You can use it, change it and share it, including in work for clients, as long as the licence notice stays with the code. We chose MIT so any freelancer or agency can adapt it to their own process.

The fonts are under the SIL Open Font Licence (see [the fonts folder](src/fonts/README.md)). The example freelancer, job and client are made up. Upwork is a trademark of Upwork Global Inc.; Bidwell isn't made or endorsed by Upwork. The Bidwell name and logo identify this project; see [docs/brand.md](docs/brand.md) for how to use them.

## Contributing

Bug reports, ideas and fixes are welcome. Start with [CONTRIBUTING.md](CONTRIBUTING.md).
