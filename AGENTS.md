# AGENTS.md

Instructions for AI coding assistants (Claude Code, Copilot, Cursor, etc.)
working in this repository. Copy this file to `CLAUDE.md` if your tool
looks for that name.

## Project

A dependency-free static website template: plain HTML, CSS, vanilla JS.
Text and images are driven by JSON files so non-developers can customise it.

## Hard rules

- **No external dependencies.** Don't add npm packages, CDN links, web fonts
  from third parties, analytics or tracking. Ask first if you think one is needed.
- **No build tooling** unless explicitly requested.
- **Never use** `innerHTML`, `outerHTML`, `insertAdjacentHTML`,
  `document.write`, `eval`, `new Function`, or string-based `setTimeout`.
  Use `createElement` and `textContent`.
- **No inline scripts, inline styles, or inline event handlers**
  (`onclick=`). The CSP forbids them. Use `addEventListener` and CSS classes.
- **Validate JSON before use**: check types, handle missing fields, and
  catch fetch/parse errors.
- **Sanitise URLs**: allow only `http:`, `https:`, `mailto:`, `tel:`.
- **External links** must have `rel="noopener noreferrer"`.
- **Never** write secrets, keys or personal data into any file.
  Never commit `.env` files.
- Don't weaken or remove the Content-Security-Policy meta tag.

## Style

- Keep code simple and readable; prefer small, well-named functions.
- Comment the "why", not the "what".
- Keep JSON keys stable. If you must change the schema, update
  `docs/CONTENT-GUIDE.md` and any example JSON in the same change.
- Keep the site accessible: semantic HTML, `alt` text, sufficient contrast,
  keyboard navigation.

## Before finishing a task

1. Search the code for banned patterns (`innerHTML`, `eval`, `document.write`).
2. Confirm no new external URLs were added to scripts, styles or fonts.
3. Confirm the site still works with the example JSON.
4. Summarise any security-relevant change in your reply.

## Read first

- `SECURITY.md`
- `docs/SECURITY-GUIDELINES.md`
- `docs/CONTENT-GUIDE.md`
