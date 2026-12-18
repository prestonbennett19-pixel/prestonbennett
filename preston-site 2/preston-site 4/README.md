# Preston Bennett's website

## Pages
- `index.html`, `resume.html`, `about_me.html`, `video.html`: the professional pages (Bootstrap + `css/theme.css`)
- `scratch.html`: the from-scratch page (no Bootstrap; styled by `css/scratch.css`)
- `maze-runner.html`: the AI-assisted web app (one file: HTML, CSS and JavaScript together)

## Put it online with GitHub Pages
1. On github.com, create a new **public** repository.
2. Click **Add file → Upload files** and drag in everything inside this folder (keep the `css`, `js`, `images` and `vendor` folders). `index.html` must be at the top level.
3. Go to **Settings → Pages**, choose **Deploy from a branch**, pick `main` and `/ (root)`, then Save.
4. After a minute or two your site is at `https://YOUR-USERNAME.github.io/REPO-NAME/`.
   Your scratch page URL is that address plus `scratch.html`.

The YouTube video and Tableau graph only load when the site is online (or served from `http://localhost`, e.g. VS Code Live Server). They will not work if you double-click the file.
