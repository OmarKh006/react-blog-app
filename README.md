# Blog App

A simple two-page blog built with React, React Router, and Tailwind CSS: a listing
page with live search, and a post detail page.

## Folder structure

```
src/
  data/
    posts.json          # all posts + shared post content template
  components/
    Header.jsx           # logo, "Home" nav link, SearchInput
    SearchInput.jsx       # controlled search box
    BlogCard.jsx          # card used in the listing grid
  layouts/
    Home.jsx              # listing page: grid + live search + Load More
    Blog.jsx              # single post detail page
  App.jsx                 # react-router-dom routes
  index.css               # font imports + tailwind directives
tailwind.config.js
```

## Requirements

- Node.js 18+
- `react-router-dom` for routing between the listing and detail pages

## Setup

```bash
npm install
npm run dev
```

## Routes

| Path        | Page | Description                               |
| ----------- | ---- | ----------------------------------------- |
| `/`         | Home | Grid of all posts, live search, Load More |
| `/blog/:id` | Blog | Full detail view for a single post        |

## How the data is modeled

`src/data/posts.json` has two top-level keys:

- **`posts`** — an array of 15 posts, each with a unique `id`, `slug`, `category`,
  `title`, `author` (name + avatar), `date`, and `coverImage`. Titles and categories
  are varied on purpose so the search input has something meaningful to filter.
- **`bodyTemplate`** — an ordered array of content blocks (`paragraph`, `heading`,
  `quote`, `image`, `ad`) that make up the article body. Every post currently shares
  this same body — only the cover image, title, author, and date differ per post.
  If you want unique body content per post later, move `bodyTemplate` onto each
  post object instead (e.g. `post.body`) and update `Blog.jsx` to read `post.body`
  instead of `data.bodyTemplate`.

### Content block types (used in `Blog.jsx`)

| type        | fields                  | renders as                           |
| ----------- | ----------------------- | ------------------------------------ |
| `paragraph` | `text`                  | body paragraph                       |
| `heading`   | `text`                  | section heading                      |
| `quote`     | `text`                  | styled blockquote                    |
| `image`     | `src`, `alt`            | full-width in-article image          |
| `ad`        | `label`, `text`, `size` | centered 750×100 placeholder ad slot |

## Functionality

- **Search** (`Home.jsx`): filters posts by title, live as you type. Resets
  pagination back to the first page whenever the query changes.
- **Load More** (`Home.jsx`): shows 9 posts initially, reveals 6 more per click
  until all filtered results are shown.
- **Card → detail navigation** (`BlogCard.jsx` → `App.jsx`): each card links to
  `/blog/:id`; `Blog.jsx` looks up the matching post by `id` from `posts.json`.

## Styling notes

- Default font is **Work Sans** (`font-sans` in `tailwind.config.js`), imported in
  `index.css` from Google Fonts.
- **Inter** is available as `font-inter` and applied only to the search input's
  placeholder text (`placeholder:font-inter`), matching the original design spec.
- The "Technology"-style category badge uses two custom colors defined in
  `tailwind.config.js`: `bg-badge-bg` / `text-badge-text`. Adjust the hex values
  there if you have exact brand colors.

## Things you may want to customize

- **Images**: `coverImage` (posts) and the `image` block's `src` (in
  `bodyTemplate`) currently point to placeholder URLs. Swap in your own hosted
  images — no component code needs to change, just the URL strings in
  `posts.json`.
- **Ad slot**: the `ad` block in `Blog.jsx` renders a static 750×100 placeholder.
  Replace it with a real ad script/component when you're ready.
- **Search scope**: currently matches on `title` only. To also match on
  `category`, extend the filter logic in `Home.jsx`.
