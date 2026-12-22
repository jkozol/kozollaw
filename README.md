# Kozol Law Offices website

A one-page site for kozollaw.com. The text and photos are edited in [Pages CMS](https://app.pagescms.org/).

| Path                                          | What it is                                       |
| --------------------------------------------- | ------------------------------------------------ |
| `content/`                                    | All the editable text, one file per section      |
| `images/`                                     | Photos                                           |
| `src/`                                        | Page template, styles and script                 |
| `build.js`                                    | Combines them into the finished site in `dist/`  |
| `.pages.yml`                                  | The editing forms shown in Pages CMS             |
| `designs/`                                    | An earlier design kept as a backup, not published |

## Build it on your computer

Needs Node 22 or later.

    npm install
    npm run build

Then open `dist/index.html`. Do not edit `dist/`; it is rebuilt every time.

## Hosting

Cloudflare runs the site as a Worker named `kozollaw` and redeploys it on every push to `main`. The build
command should be `npm run build`, and only `dist/` should be served.

Every save in Pages CMS is a commit, and Cloudflare rebuilds the site from it. If something required
is empty or a photo is missing, the build stops and the live site stays as it was.

## Undo an edit

Find the commit in the GitHub history and revert it, or roll back to an earlier deployment in Cloudflare.
