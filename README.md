## TNUrban API (Unofficial)

A small app that helps users browse Tamil Nadu Urban (TNUrban) municipalities, wards, and streets. It exposes simple API endpoints that scrape the public TNUrban ePay site and renders a minimal UI to navigate the data.

> Note: This project is not affiliated with or endorsed by any government entity. Data comes from publicly available pages and may change or break at any time.

### Screenshots

![Screenshots](/screenshots/1.png)

### Features

- Browse municipalities, select a municipality to view its wards, and view streets for a ward
- API endpoints under `app/api/municipalities` returning normalized JSON
- App Router with dynamic routes: `municipalities/[municipality]/[ward]`
- Tailwind CSS styling with a simple, responsive grid
- TypeScript-first with lightweight components and SVG icon

### Quick start

```bash
npm install
npm run dev
# open http://localhost:3000
```

### API endpoints

- `GET /api/municipalities`
  - Returns `{ ulb: { value: string; text: string }[] }`
- `GET /api/municipalities/:municipality`
  - Returns `{ wards: { value: string; text: string }[] }`
- `GET /api/municipalities/:municipality/:ward`
  - Returns `{ streets: { value: string; text: string }[] }`

These endpoints are thin scrapers and may be rate-limited by the upstream. Consider caching at the page or fetch level in production.

### Project structure

```text
src/app
  ├─ page.tsx                      # Home
  ├─ layout.tsx                    # Root layout
  ├─ municipalities/
  │   ├─ [municipality]/
  │   │   ├─ page.tsx              # Municipality → wards
  │   │   ├─ ward.tsx              # Client list component
  │   │   └─ [ward]/
  │   │       ├─ page.tsx          # Ward → streets
  │   │       └─ streets.tsx       # Client list component
  └─ api/municipalities/           # API scrapers
      ├─ route.ts
      ├─ [municipality]/route.ts
      └─ [municipality]/[ward]/route.ts

src/service/tnurban.ts             # Upstream requests
src/components/icons/GoBackIcon.tsx
```

### Configuration notes

- Next.js 15 App Router
- Tailwind via `@import "tailwindcss";` in `src/app/globals.css`
- Google Fonts via `next/font`

### Acknowledgements

- Next.js – `next.js`
- Tailwind CSS – `tailwindcss`
- Cheerio – `cheerio`
- TNUrban ePay public website for the source HTML

### License

MIT — see `LICENSE` if present. Use at your own risk.

### Author

[Anbuselvan Rocky](https://fb.me/anburocky3)
