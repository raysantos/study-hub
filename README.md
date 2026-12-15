# Study Hub

One page with every practice test and study guide we've made, grouped by subject, with best scores. It's made to be saved to an iPad home screen (Safari › Share › Add to Home Screen).

Live: https://raysantos.github.io/study-hub/

No build step. The files are:

| File | What it is |
| --- | --- |
| `index.html` | The page: layout, styles, and the script that draws the cards. |
| `items.js` | **The data.** Every test and guide, plus the subject list. |
| `thumbs/<id>.svg` | One thumbnail per item, each its own picture (480×360). |
| `icons/` | Home-screen icon (`icon.svg` is the source; the PNGs are rendered from it). |
| `manifest.webmanifest` | Lets it open full screen like an app. |

## Adding a new test or study guide

1. Add one line at the **top** of `items` in `items.js`:

   ```js
   {"id": "fractions-test", "title": "Equivalent Fractions Practice Test", "subject": "math", "kind": "Test", "tag": "Topic 8", "date": "2027-01-12", "testDate": "2027-01-16", "url": "https://claude.ai/artifact/…", "scoresFrom": "<artifact slug>", "score": {"tries": 0}},
   ```

2. Draw `thumbs/<id>.svg` (480×360, the subject's tint as background, a picture of the topic). Every item gets its own picture.
3. Commit and push. GitHub Pages updates in a minute or two.

| Field | Required | Notes |
| --- | --- | --- |
| `id` | yes | Short, lowercase, dashes. Also the thumbnail's file name. |
| `title` | yes | Name the topic, not the kid ("Long Division Practice Test"). |
| `subject` | yes | A key from `subjects`: `math`, `science`, `social`, `words`, `writing`, `spanish`. Add a new subject there with `name`, `tint` (thumbnail background) and `ink` (label color). |
| `kind` | yes | `Test`, `Study guide`, `Flash cards`, `Practice`, `Printable`, `Game`. |
| `tag` | no | Short extra label: "Topic 5", "Chapter 3", "geo · hydr". |
| `date` | yes | When it was made (`YYYY-MM-DD`). Sorts the cards; items from the last 7 days say New. |
| `testDate` | no | The real test's date. The soonest one still ahead shows as the big card at the top. |
| `url` | yes | The artifact link (or any page). The artifact must be shared publicly so it opens on the iPad. |
| `thumb` | no | Another image path, if not `thumbs/<id>.svg`. |
| `scoresFrom` | no | The artifact slug whose database holds past tries (collection `attempts`). |
| `score` | no | `{"best", "total", "last", "tries", "lastDate"}`. Leave it out for items that don't keep scores; `{"tries": 0}` shows "Not tried yet". |

## Scores

The tests save past tries inside their own Claude artifact, which this page can't read directly. So `score` in `items.js` is a copy, refreshed by reading each `scoresFrom` artifact's `attempts` collection (best score, tries, last date) and pushing the new `items.js`.
