# Security Policy

This project is a static website template built with plain HTML, CSS and
JavaScript. It has **no build step, no backend and no third-party
dependencies**. That keeps the attack surface small, and this policy exists to
keep it that way.

## Reporting a vulnerability

If you find a security problem, please **do not open a public issue**.

- Email: `claudia_15_@hotmail.com` (replace this)
- Include: what you found, the page/file affected, and steps to reproduce.
- You can expect a first reply within **7 days**.

## Scope

In scope:

- Cross-site scripting (XSS) through the JSON content files or URL parameters
- Unsafe handling of user input (forms, query strings, hash)
- Leaked secrets, keys or personal data in the repository
- Misconfigured security headers or CSP

Out of scope:

- Vulnerabilities in the hosting provider's platform
- Issues that require a compromised browser or device

## Core principles

1. **No external dependencies.** No CDN scripts, no npm packages, no tracking
   snippets. If one is ever truly needed, see `docs/SECURITY-GUIDELINES.md`.
2. **Content is data, not code.** Text and image paths come from JSON and are
   always treated as plain text/URLs, never as HTML.
3. **No secrets in the repo.** Ever. Everything in a static site is public.
4. **Least privilege.** Only the access people need to the repo and hosting.

## For people using this template

Before you publish a site made from this template, go through the
checklist in `docs/SECURITY-GUIDELINES.md`.

## Supported versions

Only the latest version on the `main` branch receives security fixes.
