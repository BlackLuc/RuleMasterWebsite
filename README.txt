RuleMaster website — polished styling

Upload the contents of this folder to your existing website host. Keep assets/
next to index.html. style.css already includes the updated styling; no extra
stylesheet link or JavaScript changes are needed. Hard-refresh after upload
because the original HTML stylesheet cache version is preserved.

Included:
- index.html: your original HTML, unchanged.
- script.js and ai-builder.js: your original scripts, unchanged.
- assets/rulemaster-sentinel.webp: your original image, unchanged.
- style.css: your supplied stylesheet plus the polished CSS overrides.
- original-styles/style-2.css: unchanged backup of your uploaded stylesheet.

The original red accent, content, section structure, image source, image fitting
and image placement rules are preserved. Styling improves text hierarchy,
spacing, cards, buttons, controls, keyboard focus and phone/tablet layouts.

Checked locally: desktop landing and dashboard layouts; landing at 768px,
390px and 320px; AI showcase presets; mobile menu navigation; settings and
AI composer layouts; original image loading and mobile fitting rules.
Dashboard checks used temporary review state, not a real Discord account.

Live Discord login, server changes and AI requests were not tested. These
still depend on your existing bot-hosting service configured in script.js.
No server-side service code was supplied or changed.

Revision 2 — AI Builder containment fixes
Long names, links, permissions, analysis cards, recommendation buttons and
conflict dropdowns now stay inside their panels. Narrow desktop layouts stack
the panels to keep controls readable. Tested populated analysis and plan
results at 1280, 1100, 1024, 1000, 768, 390 and 320 pixels with no horizontal
overflow. These checks use synthetic review content, not live AI results.
Only style.css and this readme changed from the previous ZIP.
