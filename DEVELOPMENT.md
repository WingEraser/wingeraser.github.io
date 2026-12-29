# wingeraser.github.io

Personal site for **Wing Eraser**, an independent Android app developer.
Hosts the Pocketarium app site and its legal documents. Published with GitHub
Pages from this repository.

## Pages

- `/` — personal about page with a link to Pocketarium
- `/pocketarium/` — app landing page
- `/pocketarium/privacy/` — privacy policy
- `/pocketarium/terms/` — terms and conditions
- `/.well-known/assetlinks.json` — Android App Links verification

## Assets

The Wing Eraser mark is `assets/img/wing-eraser-mark.svg`, with a 512 px PNG
for the Apple touch icon. `assets/img/wing-eraser-og.png` is the social preview
for the personal site.

Screenshots, the Pocketarium logo, and the feature graphic are sourced from the
`pokedex` project. The feature rows use the raw app screenshots from
`pokedex/store_assets/Pocketarium/screenshots/en/`; the gallery uses the Play
Store marketing exports. They are WebP exports at 540/1080 px, with the tablet
image at 960/1280 px.

The color tokens in `assets/css/site.css` come from
`pokedex/branding/logo-palette.md`.

## Local development

### Requirements

- macOS with Homebrew
- Ruby 3 or newer. The system Ruby (2.6) is too old for current Jekyll.
- Jekyll 4, `jekyll-sitemap`, and `webrick`

### Install

1. Install a current Ruby with Homebrew:

   ```sh
   brew install ruby
   ```

2. Put Homebrew Ruby and its gem executables first on `PATH`. Add these lines
   to `~/.zshrc` (or your shell profile), then open a new terminal:

   ```sh
   export PATH="/opt/homebrew/opt/ruby/bin:$PATH"
   export PATH="$(/opt/homebrew/opt/ruby/bin/ruby -e 'puts Gem.bindir'):$PATH"
   ```

   On an Intel Mac, replace `/opt/homebrew` with `/usr/local`.

3. Verify that you are no longer using the system Ruby:

   ```sh
   ruby -v
   which ruby
   ```

   `ruby -v` should report 3.x or newer, and `which ruby` should point under
   `/opt/homebrew` or `/usr/local`, not `/usr/bin/ruby`.

4. Install the gems used by the site:

   ```sh
   gem install jekyll jekyll-sitemap webrick --no-document
   ```

   Do not use `sudo gem install`. The system Ruby is managed by macOS.

### Run localhost

Run from the repository root:

```sh
jekyll serve --livereload
```

Open:

- `http://localhost:4000/` — personal page
- `http://localhost:4000/pocketarium/` — Pocketarium page

Stop the server with `Ctrl+C`. If port 4000 is already in use:

```sh
jekyll serve --livereload --port 4001
```

Jekyll writes the generated site to `_site/`, which is ignored by Git.

### Preview without Jekyll's server

Build once, then serve the generated files:

```sh
jekyll build
python3 -m http.server 8000 --directory _site
```

Open `http://localhost:8000/pocketarium/`.

Do not open `pocketarium/index.html` directly, and do not use a live-preview
extension on the Jekyll source. The source contains Liquid tags and
root-relative asset paths; they only resolve when Jekyll renders the site.

### Troubleshooting

- **`Gem::FilePermissionError` under `/Library/Ruby/Gems/`** — `gem` is still
  using the system Ruby. Repeat the `PATH` setup above and confirm with
  `which ruby`.
- **`jekyll: command not found`** — add the gem executable directory to `PATH`:

  ```sh
  export PATH="$(ruby -e 'puts Gem.bindir'):$PATH"
  ```

  Or run Jekyll directly:

  ```sh
  "$(ruby -e 'puts Gem.bindir')/jekyll" serve --livereload
  ```

- **`cannot load such file -- jekyll-sitemap`** — run
  `gem install jekyll-sitemap`.
- **`cannot load such file -- webrick`** — run `gem install webrick`.
- **Styles or images missing** — make sure you are using
  `http://localhost:4000/...`, not the raw source file or a preview server
  pointed at the repository root.

## Deployment

GitHub Pages builds the site automatically on push. There is no separate build
step for deployment. The site uses Jekyll layouts, the `jekyll-sitemap` plugin,
plain CSS, and a small vanilla JavaScript lightbox on the Pocketarium page.

The app is in closed testing on Google Play. Testers join the Pocketarium
Testers Google Group:

https://groups.google.com/g/pocketarium-testers

then use the Play testing link:

https://play.google.com/apps/testing/com.wingeraser.app.pocketarium

The Play Store listing is:

https://play.google.com/store/apps/details?id=com.wingeraser.app.pocketarium
