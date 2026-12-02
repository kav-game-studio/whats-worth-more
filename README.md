# מה שווה יותר? / What's Worth More?

Static PWA (plain HTML/CSS/JS, no build step, no backend). Publish directory: repo root. Free Render static site.

- `data/questions.json`: 264 items, 520 questions. Every price is a documented sale price taken from Wikipedia lists (URLs in each item, `src`), checked 2026-12-02. Nominal USD, no inflation adjustment. Not re-checked against auction houses.
- Modes: daily challenge (7 q, date-seeded), endless, local duel, time attack (60s), quick game, category play.
- Local only: coins, XP/ranks, streak calendar + freezes, missions, 12 badges, shop (cards, backgrounds, VS badge, hints, freeze), personal bests, HE/EN, sound, haptics, share, PWA offline.
- Not built: accounts/backend, global leaderboard, online duel, admin panel, analytics, 500+ verified questions across all 20 categories, per-item photos (illustrated type icons instead), ads/IAP.

## Data rebuild
`tools/` not included. Source lists: paintings, sculptures, photographs, coins, domain names, cars sold at auction (en.wikipedia.org "List of most expensive ...").
