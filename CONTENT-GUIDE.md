# Content Guide (for site owners)

You don't need to know how to code. All text and images live in the JSON
files. Follow these rules and your site will stay safe and working.

## Golden rules

1. **Plain text only.** Don't write HTML (`<b>`, `<script>`, etc.) in the JSON.
   It will either show up as raw text or be ignored.
2. **Keep the structure.** Only change the *values* (the part after the colon).
   Don't rename or delete the keys (the part before the colon).
3. **Mind the quotes and commas.** JSON is strict:
   - Use straight double quotes `"like this"`
   - No comma after the last item in a list
   - To use a quote inside text, write `\"`
4. **Test after every change.** Open the site and check the page still loads.
   You can paste your JSON into https://jsonlint.com to check for mistakes.
   (Do not paste private information.)

## Example

```json
{
  "title": "Anna's Bakery",
  "description": "Fresh bread every morning.",
  "image": "images/bakery.jpg",
  "link": "https://example.com"
}
```

## Images

- Put images in the `images/` folder and refer to them as `images/name.jpg`.
- Use `.jpg`, `.png`, `.webp` or `.svg` only.
- Keep each image **under 500 KB** (resize/compress first, e.g. squoosh.app).
- Use file names without spaces: `my-photo.jpg`, not `My Photo (1).jpg`.
- Only use images you own or have permission to use.
- Always fill in the `alt` text so the site is accessible.
- Remove location data (EXIF) from personal photos before uploading.

## Links

- Only use links starting with `https://`, `mailto:` or `tel:`.
- Don't paste links from strangers or shortened links you don't recognise.

## Never put in the JSON

- Passwords, API keys or tokens
- Private phone numbers or addresses (unless you want them public)
- Anything you wouldn't put on a public poster. **Everything here is public.**

## If something breaks

1. Undo your last change.
2. Check commas and quotes.
3. Ask the person who set up the template.
