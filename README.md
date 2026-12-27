# personal_website

My personal website: a plain, black-and-white, old-internet style site with tabs for art, music, videos and blog. The menu page lists the newest posts automatically.

Built with [Eleventy](https://www.11ty.dev/), edited through [Decap CMS](https://decapcms.org/) at `/admin`.

## Posting

**On the live site:** go to `https://<your-site>/admin`, log in with GitHub, pick a tab, click "New", fill it in, publish. The site rebuilds in about a minute.

**Locally:**

```sh
npm install        # first time only
npm start          # site at http://localhost:8080
npm run cms        # in a second terminal: editor at http://localhost:8080/admin
```

Local edits save straight to the files in `src/posts/` and `src/uploads/`. Commit and push them to publish.

## What goes where

| Tab    | Fields                                                                  |
|--------|-------------------------------------------------------------------------|
| art    | title, date, images, notes                                              |
| music  | title, date, cover, mp3, links (spotify, apple music, bandcamp, ...)    |
| videos | title, date, youtube link and/or mp4, notes                             |
| blog   | title, date, text                                                       |

Keep mp4s short (GitHub rejects files over 100 MB). Put long videos on YouTube and paste the link.

## Layout

- `src/posts/<tab>/` - one markdown file per post
- `src/uploads/` - images, mp3s, mp4s
- `src/_includes/` - page templates (`entry.njk` draws a single post)
- `src/css/style.css` - all styling
- `src/admin/config.yml` - editor forms
