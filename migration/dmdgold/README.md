# dmdgold.com → metavoq.com redirects

`_redirects` is generated from `docs/redirect-map.csv` by `node scripts/build-redirects.mjs`.
Edit the CSV, then regenerate. Don't edit `_redirects` by hand.

## When metavoq.com/erp is live

1. Copy `_redirects` into the dmdgold.com project's `public/` folder
   (`DMD GOLD/dmdgold/public/_redirects`) and deploy that Netlify site.
2. From this project, run `node scripts/check-redirects.mjs`. It requests every old URL
   (with and without a trailing slash, www and non-www) and reports anything that isn't a single
   301 to the expected page, or whose target doesn't answer 200. It also confirms that
   `/checkout` still answers 200 on dmdgold.com.

## What stays on dmdgold.com for now

Razorpay checkout (`/checkout`, `/checkout/success`), the webhook and other API routes (`/api/*`),
`/admin` and the site's assets. That's why there is no site-wide `/*` catch-all yet: it would break
payments. The "Buy Now" buttons on metavoq.com/erp/pricing link to `https://www.dmdgold.com/checkout`.

Once Razorpay points at metavoq.com, move checkout over, then add this line at the end of
`_redirects`: `/*  https://metavoq.com/erp/:splat  301!`

Also review `/test-payment` (a live ₹5 test plan) on dmdgold.com. It probably shouldn't stay public.
