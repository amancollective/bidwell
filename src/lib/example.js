// A made-up freelancer, job and answer, so people can see what Bidwell does
// before adding a key. Every name, number and client here is invented.

export const EXAMPLE_PROFILE = {
  name: 'Sam Rivera',
  about: 'I build and speed up Shopify stores for small brands. Most of my work is theme fixes, speed work and checkout tweaks for stores doing $20k to $200k a month.',
  skills: 'Shopify themes (Liquid, Dawn), JavaScript, Core Web Vitals, image and app clean-up, Klaviyo',
  proof: 'Cut a candle brand\'s mobile load time from 6.1s to 2.3s by removing 9 unused apps and lazy-loading images. Rebuilt a coffee roaster\'s product pages; add-to-cart rate went up 18% in a month.',
  rate: '$65 an hour, or fixed price for scoped jobs',
  avoid: 'Dropshipping stores, WordPress',
  samples: '',
};

export const EXAMPLE_JOB = `Shopify store is really slow on mobile, need help ASAP

We sell handmade ceramics. Our store takes forever to load on phones and we think it's costing us sales. PageSpeed score on mobile is 31. We have a lot of apps installed and big product photos.

Looking for someone who has done Shopify speed optimization before. Please share examples of stores you've sped up and how much you improved them.

Budget: $300 fixed
Payment method verified · 4 hires · $2.1k spent`;

export const EXAMPLE_ANSWER = {
  verdict: 'apply',
  fit: 9,
  why: [
    'This is exactly your speciality: a slow Shopify store with too many apps and heavy images.',
    'Your candle brand result is close to their situation and answers their request for examples.',
    'The client has verified payment and has hired before.',
  ],
  watchOuts: [
    '$300 is tight for a full speed job at your rate, so set the scope clearly: an app audit plus image fixes.',
    '"ASAP" may mean they expect results within a day or two. Ask about timing.',
  ],
  questions: [
    'Which apps do you rely on every day, so I know which ones must stay?',
    'Is the theme a standard one like Dawn, or a custom build?',
    'When do you need it done by?',
  ],
  proposal: `A slow mobile store with lots of apps and large photos is one of the most fixable problems on Shopify, and a PageSpeed score of 31 usually has two or three clear causes.

I did almost exactly this for a candle brand last year: their mobile load time went from 6.1 seconds to 2.3 by removing 9 unused apps and lazy-loading their images. Most of my work is speeding up Shopify stores for small brands like yours.

Here's how I'd approach yours:
First, an audit of your installed apps and what each one adds to page load.
Then, resizing and compressing your product photos and loading them only when they're on screen.
Finally, a before-and-after PageSpeed report, so you can see what changed.

For $300 I'd focus on the apps and images, which is where most of the gain usually is. Which apps do you rely on every day, so I know which must stay?

Sam`,
};
