# wc-toaster

A zero-dependency Web Component for toast notifications. Works in any modern browser, framework-agnostic, and tiny. Built with LitElement under the hood but distributed as a fully bundled package so you don't need to install Lit to use it. Ships with a prebuilt bundle.

- Custom element: `<wc-toaster>`
- Global API: `window.WcToaster`
- Variants: info, success, warn, error
- Positions: top-right, top-left, bottom-right, bottom-left, top-center, bottom-center
- Auto-dismiss with pause-on-hover
- Dismiss button and optional action button
- Accessible (aria-live, role)
- No runtime dependencies

## Installation

Install from NPM:

```sh
npm i wc-toaster
```

Or use a CDN:

```html
<script src="https://unpkg.com/wc-toaster/dist/toaster.min.js"></script>
```

## Quick start

Script tag (IIFE bundle):

```html
<!-- include the prebuilt script -->
<script src="./node_modules/wc-toaster/dist/toaster.min.js"></script>
<script>
  // Show a toast using the global API
  window.WcToaster.success('Saved!');
</script>
```

ES module (bundlers):

```js
// Using the package entry: default export is the API. No runtime deps.
import Toaster from 'wc-toaster';

Toaster.info('Hello');
Toaster.show('Custom toast', {
  variant: 'warn',
  duration: 6000,
  action: { label: 'Undo', onClick: () => console.log('undo') }
});
```

Add the element explicitly (optional — created on-demand when you call show):

```html
<wc-toaster position="top-right" max="5"></wc-toaster>
```

## API

Global object (also the default export): `WcToaster`

- `WcToaster.show(message, options?)`
- `WcToaster.info(message, options?)`
- `WcToaster.success(message, options?)`
- `WcToaster.warn(message, options?)`
- `WcToaster.error(message, options?)`
- `WcToaster.setPosition(position)` – set attribute `position` on the ensured `<wc-toaster>`
- `WcToaster.setShowIcons(show: boolean)` – set default visibility of icons for future toasts

`message` can be a string or a DOM Node.

`options`:
- `variant`: 'info' | 'success' | 'warn' | 'error' (default: 'info')
- `duration`: number in ms (defaults: 4000 for info/success, 6000 for warn, 8000 for error). 0 disables auto-dismiss.
- `dismissible`: boolean (default true) — show × close button
- `icon`: string — custom icon text/emoji
- `showIcons`: boolean (default true) — show the leading icon. Can be controlled globally via `WcToaster.setShowIcons(true|false)`.
- `action`: `{ label: string, onClick?: (event) => void }` — optional button

## Element attributes

`<wc-toaster>` attributes:
- `position`: one of `top-right` | `top-left` | `bottom-right` | `bottom-left` | `top-center` | `bottom-center` (default: top-right)
- `max`: maximum toasts visible at once (default: 5). Oldest is removed when exceeded.

If you don't add the element yourself, it is created automatically on first use and appended to `document.body`.

## Styling

The component is encapsulated in Shadow DOM and exposes parts for styling:
- `stack`
- `toast` (applies to all toasts regardless of variant)
- `icon`
- `message`
- `actions`
- `action`
- `close`

Examples:

```css
/* Style all toasts */
wc-toaster::part(toast) { font-size: 15px; }

/* Style the action button */
wc-toaster::part(action) {
  background: rgba(255,255,255,.2);
}
```

## CSS Custom Properties

Customize the look using CSS variables defined on the host element. Set them on wc-toaster in your page CSS:

```css
wc-toaster {
  --wc-toaster-info-color: #1f2937;    /* slate-800 */
  --wc-toaster-success-color: #16a34a; /* green-600 */
  --wc-toaster-warn-color: #d97706;    /* amber-600 */
  --wc-toaster-error-color: #dc2626;   /* red-600 */
  --wc-toaster-text-color: #fff;
  --wc-toaster-radius: 10px;
  --wc-toaster-gap: 12px;
  --wc-toaster-padding: 12px 14px;
  --wc-toaster-shadow: 0 12px 30px rgba(0,0,0,.28);
  --wc-toaster-icon-size: 20px;
}
```

Available variables:
- --wc-toaster-info-color
- --wc-toaster-success-color
- --wc-toaster-warn-color
- --wc-toaster-error-color
- --wc-toaster-text-color
- --wc-toaster-bg-color (base background used by info by default)
- --wc-toaster-radius
- --wc-toaster-gap
- --wc-toaster-padding
- --wc-toaster-shadow
- --wc-toaster-icon-size
- --wc-toaster-font-family

## Accessibility

- Non-error toasts use `role="status"` and `aria-live="polite"`.
- Error and warning toasts use `role="alert"` and `aria-live="assertive"`.
- Toasts are focusable via their buttons; hover pauses auto-dismiss to improve readability.

## Demo

Run the local demo server:

```sh
npm run demo
```

Then open http://localhost:3000 (it redirects `/` to `/demo/`). The server serves the project root so `/demo` and `/dist` are available. Press Ctrl+C to stop.

Alternatively, you can open the demo page directly:

```
/demo/index.html
```

It loads the prebuilt bundle from `dist/toaster.min.js`.

## Development

- Build (bundles to `dist/toaster.min.js`):

```sh
npm run build
```

- Watch during development:

```sh
npm run dev
```