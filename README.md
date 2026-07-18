# Blog App — file set

Drop these into your existing Vite + React + Tailwind project.

## Folder structure
```
src/
  data/
    posts.json          # all post + author + image data (bodyTemplate = shared post content)
  components/
    Header.jsx           # logo, "Home" nav, SearchInput
    SearchInput.jsx       # controlled search box (Work Sans text, Inter placeholder)
    BlogCard.jsx          # card used in the listing grid
  layouts/
    Home.jsx              # listing page: grid + live search + Load More
    Blog.jsx              # single post detail page
  App.jsx                 # react-router-dom routes
  index.css               # font imports + tailwind directives
tailwind.config.js
```

## Dependencies to install
```bash
npm install react-router-dom lucide-react
```

## Wiring it up
1. Merge `tailwind.config.js` into your own (it adds `fontFamily.sans` = Work Sans,
   `fontFamily.inter` = Inter, and a `badge` color used for the category tag).
2. Replace/merge `src/index.css` — it imports Work Sans + Inter from Google Fonts
   and keeps the `@tailwind` directives.
3. Make sure your `main.jsx` renders `<App />` from `src/App.jsx`.
4. Routes:
   - `/` → Home (listing + search)
   - `/blog/:id` → Blog (post detail)

## Swapping in your own Cloudflare-hosted images
Every image in `posts.json` is a placeholder URL (picsum.photos for photos,
i.pravatar.cc for avatars) with a descriptive `seed=` so you know what it's
standing in for. Just replace the URL strings — no component code needs to change:
- `post.coverImage` → card thumbnail on Home **and** hero image on the Blog detail page
- `post.author.avatar` → author avatar shown on both pages
- `bodyTemplate` image block's `src` → the in-article travel photo

## Notes on data modeling
- `posts.json` has 15 posts total. Home shows 9 initially; "Load More" reveals
  6 more at a time (functional, client-side).
- Only one full post body was in the Figma detail screen, so all posts share
  `bodyTemplate` (headings/paragraphs/quote/ad/image) — only the cover image,
  author, and date differ per post, matching the mockup's repeated dummy title.
- The `ad` block renders a static 750x100 placeholder like in the design —
  swap it for a real ad slot whenever you're ready.
