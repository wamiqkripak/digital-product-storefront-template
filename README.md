# Digital Product Storefront Starter

A dependency-free HTML, CSS and JavaScript storefront for an original digital product. It includes a scroll-driven 3D-style orbit gallery, rotatable procedural Canvas mannequin with keyboard and pointer controls, a 3D CSS book preview, optional procedural weather, reduced-motion support, and a configurable link to a provider-hosted checkout.

The default store is **demo content only**. There is no paid product, source photograph, merchant account, external tracker, product secret, payment, download endpoint or simulated purchase success included.

## Start locally

Serve this folder with your preferred static server. For example, existing Python can run:

```sh
python3 -m http.server 8000 --bind 127.0.0.1
```

Open http://localhost:8000/. No build step, runtime dependencies, npm install or environment variables are required.

## Customize for your own digital product

1. Edit `config.js` to set your original brand, product title, cover images, descriptions, chapters, price label and purchase terms. All config is public client-side content.
2. Put illustrations you own or have licensed for redistribution inside `assets/`; use local relative paths (SVG, PNG, JPG, WebP or AVIF). Update the four hero/book paths and 1–9 gallery entries in `frames`, including meaningful alt text, copy and attribution. Each frame can choose one of nine original sample model presets with `poseIndex` (0–8). The geometry is illustrative rather than an exact reconstruction of an image. Adapt the model itself in `pose.js` if a different kind of product calls for a different visual study. The sample art can be replaced or deleted once all references are updated.
3. Edit the page labels, accessible names and CSS color tokens in `index.html` and `style.css` to align them with your product. Update SEO description and review every string and image, including the demo labels.
4. Set up an account and product with your chosen payment provider, enabling a **public HTTPS hosted checkout URL**. Leave `checkoutUrl: ""` until the provider is ready; then paste only that public, non-secret link into `config.js` and label it using `checkoutProvider`. The app fails closed on missing or invalid URLs, and exposes the checkout link only after the user opens the details dialog.
5. Configure price, taxes, refunds, contact/support information and the actual digital-product delivery directly in your provider. The storefront never collects payment or identity information and cannot verify a purchase. Use the provider's own verified receipt email, authenticated download page, or server-side payment webhook and private storage to deliver the product. **Never put paid files, tokens, webhook secrets, access keys, unprotected download URLs or customer details in this repository.** Do not rely on a client-side success page or URL parameters to prove payment. Test a separate sandbox-mode checkout and fulfillment flow with the provider before activating a live checkout.

## Deploy

Publish the checked-out folder as static assets, using an HTTPS static web host. For GitHub Pages, use the repository root as the publishing source (main branch) or deploy through that host's static workflow; all asset paths are relative so subpath hosting works. For Netlify or Cloudflare Pages, publish the repository root with no build step. The included `_headers` is a static-host configuration example; hosts vary. Explicitly verify actual response headers, MIME types, CSP, HTTPS and redirects in your deployment. Providers which ignore `_headers` (such as GitHub Pages) require their own security configuration or a separate reverse proxy for response-header enforcement. The HTML supplies a compatible fallback CSP meta tag but frame-ancestors is response-header only.

## Security and accessibility

- No checkout SDK, remote image requests, analytics, network API calls, data collection, payment code or secrets.
- Hosted payment link uses HTTPS and opens only after explicit user navigation, with `noopener noreferrer`. Configure only a provider you control and trust; URL validation is not a merchant verification service.
- A missing or invalid hosted checkout URL hides the payment link. The details dialog remains available to show sample product information.
- The original artwork is SVG and all visuals are generated locally in CSS or Canvas. Keyboard arrows and buttons rotate the model. Reduced-motion preferences suppress the scroll-driven scene transitions and weather.
- Review the original gallery, keyboard focus, mobile widths and payment provider flow after customizing content.

## License

Original template code and included original placeholder SVG artwork are MIT licensed. There are no third-party assets or bundled dependencies. See [LICENSE](LICENSE) and [ASSET-RIGHTS.md](ASSET-RIGHTS.md). Your replacement content and the payment provider are governed by their own rights and terms.
