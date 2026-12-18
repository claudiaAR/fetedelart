# Security Guidelines

Rules for anyone changing the **code** of this template (HTML, CSS, JS).
If you only edit text and images, read `CONTENT-GUIDE.md` instead.

## 1. Rendering JSON content safely (most important rule)

The site loads text and images from JSON files. If that content is inserted
as HTML, a single bad value can run attacker code (XSS).

**Do:**
```js
const el = document.createElement('p');
el.textContent = data.title;          // safe: treated as text
container.appendChild(el);
```

**Never:**
```js
container.innerHTML = data.title;      // unsafe
el.insertAdjacentHTML('beforeend', x); // unsafe
document.write(x);                     // unsafe
eval(x); new Function(x);              // never
setTimeout('string', 0);               // never
```

If rich text (bold, links) is really needed, use a small, fixed set of
fields (e.g. `{ "text": "...", "link": "..." }`) and build the elements in
code, rather than allowing HTML in the JSON.

## 2. Validate data before using it

Treat JSON as untrusted, even if you wrote it. Friends edit it too.

- Check types (`typeof value === 'string'`).
- Limit length where it makes sense.
- Handle missing fields with a fallback instead of crashing.
- Wrap `fetch` + `JSON.parse` in `try/catch` and show a friendly error.

### Links and image paths
Only allow safe URL schemes. Reject `javascript:`, `data:` (for links), `vbscript:`.

```js
function safeUrl(value) {
  try {
    const url = new URL(value, window.location.origin);
    return ['http:', 'https:', 'mailto:', 'tel:'].includes(url.protocol)
      ? url.href
      : '#';
  } catch {
    return '#';
  }
}
```

Images should come from the project's own `/images` folder where possible.

## 3. External links

Every link that opens a new tab must have:

```html
<a href="https://example.com" target="_blank" rel="noopener noreferrer">Link</a>
```

## 4. Content Security Policy (CSP)

Add this inside `<head>` of every HTML page, before any other script/style:

```html
<meta http-equiv="Content-Security-Policy"
  content="default-src 'self';
           script-src 'self';
           style-src 'self';
           img-src 'self' data:;
           connect-src 'self';
           object-src 'none';
           base-uri 'self';
           form-action 'self'">
```

What this means for the code:
- **No inline `<script>` blocks and no `onclick="..."` attributes.**
  Put JS in `.js` files and use `addEventListener`.
- **No inline `<style>` blocks or `style="..."` attributes.** Use CSS files
  and classes. (Setting `element.style.x = ...` from JS is fine.)
- Anything loaded from another domain will be blocked on purpose.

> A `<meta>` CSP cannot set `frame-ancestors`. If your host allows custom
> headers, also set the headers in section 5.

## 5. Security headers (set at the hosting provider)

If your host supports it (Netlify `_headers`, Cloudflare, nginx, etc.):

```
Content-Security-Policy: default-src 'self'; script-src 'self'; style-src 'self'; img-src 'self' data:; connect-src 'self'; object-src 'none'; base-uri 'self'; form-action 'self'; frame-ancestors 'none'
X-Content-Type-Options: nosniff
Referrer-Policy: strict-origin-when-cross-origin
Permissions-Policy: camera=(), microphone=(), geolocation=()
Strict-Transport-Security: max-age=31536000; includeSubDomains
```

Always serve the site over **HTTPS**.

## 6. Secrets and personal data

- Never commit API keys, passwords, tokens or private emails. Anything in
  front-end code is visible to every visitor.
- Add a `.gitignore` with at least: `.env`, `*.pem`, `*.key`, `.DS_Store`.
- If a secret is committed by mistake: **revoke it first**, then remove it.
  Deleting it from git history is not enough.
- Don't put personal data (phone, address) in JSON unless the site owner
  actually wants it public.

## 7. Forms and anything that needs a server

A static site cannot safely process forms by itself.

- Use a trusted form service, or a `mailto:` link, for contact forms.
- Never put the service's secret key in the front end (public form IDs are fine).
- Never build your own login or payment system in front-end code.

## 8. Dependencies

The goal is **zero**. Before adding any external script, font or library:

1. Is it really needed? Can it be done in ~30 lines of vanilla JS?
2. If yes, download it and host it in the repo (self-host) instead of using a CDN.
3. Review the source, pin the version, and note it in the README.
4. If a CDN is unavoidable, use Subresource Integrity:
   `<script src="..." integrity="sha384-..." crossorigin="anonymous"></script>`
   and update the CSP to allow only that exact host.

## 9. Repository and hosting access

- Turn on two-factor authentication for GitHub and the hosting account.
- Protect the `main` branch; use pull requests for changes.
- Give friends access only to the repo for *their* site.
- Don't reuse passwords between accounts.

## Pre-publish checklist

- [ ] No `innerHTML`, `eval`, `document.write` anywhere (`grep` for them)
- [ ] CSP meta tag present on every page
- [ ] No inline scripts or inline event handlers
- [ ] All external links use `rel="noopener noreferrer"`
- [ ] No secrets or private data in the repo
- [ ] JSON files load and fail gracefully if a field is missing
- [ ] Site served over HTTPS
- [ ] 2FA enabled on GitHub and hosting
- [ ] `SECURITY.md` contact email updated
