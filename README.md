# Study Hub

One page with every practice test and study guide we've made, grouped by subject, with best scores. It's made to be saved to an iPad home screen (Safari › Share › Add to Home Screen).

Live: https://raysantos.github.io/study-hub/

No build step. The files are:

| File | What it is |
| --- | --- |
| `index.html` | The page: layout, styles, and the script that draws the cards. |
| `items.js` | **The data.** Every test and guide, plus the subject list. |
| `pages/<id>/` | The tests and study guides themselves, one folder each (with their audio and pictures). |
| `hub.js` | Loaded by every page: adds the "Study Hub" back button and `HubScore.save()`. |
| `thumbs/<id>.svg` | One thumbnail per item, each its own picture (480×360). |
| `icons/` | Home-screen icon (`icon.svg` is the source; the PNGs are rendered from it). |
| `manifest.webmanifest` | Lets it open full screen like an app. |

## Adding a new test or study guide

1. Put the page in `pages/<id>/index.html` (plus any audio or images beside it). Before `</body>` add:

   ```html
   <script src="../../hub.js"></script>
   ```

   That gives it the back button. When a test is graded, save the score so the hub can show it:

   ```js
   window.HubScore && HubScore.save("<id>-attempts", score, total);
   ```

   No Claude-only features (`window.claude`, the artifact database): GitHub Pages can't run them. Keep names, schools and family details out; this repo is public.

2. Add one line at the **top** of `items` in `items.js`:

   ```js
   {"id": "fractions-test", "title": "Equivalent Fractions Practice Test", "subject": "math", "kind": "Test", "tag": "Topic 8", "date": "2027-01-12", "testDate": "2027-01-16", "url": "pages/fractions-test/", "scoreKey": "fractions-test-attempts", "thumb": "pages/fractions-test/thumb.png"},
   ```

3. Give it its own thumbnail: the test's own `thumb.png`/`thumb.jpg` (1200×630) if it has one, else draw `thumbs/<id>.svg`. Every item gets a different picture.
4. Commit and push to `main`. GitHub Pages updates in a minute or two.

| Field | Required | Notes |
| --- | --- | --- |
| `id` | yes | Short, lowercase, dashes. Also the folder and thumbnail name. |
| `title` | yes | Name the topic, not the kid ("Long Division Practice Test"). |
| `subject` | yes | A key from `subjects`: `math`, `science`, `social`, `words`, `writing`, `spanish`. A new subject needs `icon` (Material Symbols name, and add it to `icon_names` in index.html), `name`, `tint`, `ink`. |
| `kind` | yes | `Test`, `Study guide`, `Flash cards`, `Practice`, `Printable`, `Game`. |
| `tag` | no | Short extra label: "Topic 5", "Chapter 3", "geo · hydr". |
| `date` | yes | When it was made (`YYYY-MM-DD`). Sorts the cards; items from the last 7 days say New. |
| `testDate` | no | The real test's date. The soonest one still ahead shows as the big card at the top. |
| `url` | yes | `pages/<id>/`, or an outside link. |
| `thumb` | no | Image path, if not `thumbs/<id>.svg`. 1200×630 fits the card exactly. |
| `scoreKey` | no | The localStorage key the page saves tries under (an array of `{score, total, at}`). The hub reads it live on the same device. |
| `score` | no | Earlier tries from before the move (`{best, total, tries}`), added to the live ones. `{"tries": 0}` shows "Not tried yet" for a test with no `scoreKey` tries yet. |

## Scores

Scores live on the device that took the test (Zach's iPad), in localStorage, and the hub reads them each time it opens. They don't sync between devices.
