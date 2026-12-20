# NETWORK.md: Unit 1 analysis of my live site

> **Status: NOT FINISHED. Do not submit until every `[FILL]` is replaced with what YOU see in DevTools on YOUR live GitHub Pages site.** The explanations are written for you to learn from and to say in the viva. The values and screenshots must be your own. Invented network evidence is a plagiarism/honesty risk.

## How to collect everything (10 minutes)
1. Open your live site in Chrome. Press F12, open the **Network** tab, tick **Disable cache**, press Ctrl+R.
2. Click the first row (the page, `sdg-local-impact/` or `index.html`) and the `data.json` row. Use the **Headers** tab for each.
3. Take screenshots with the Windows Snipping Tool (Win+Shift+S) and save into `screenshots/` with the names below.

## 1. Live page request
- Live URL: `[FILL: https://YOUR-USERNAME.github.io/REPO-NAME/]`
- HTTP method: `[FILL: expect GET]` (GET means "give me this resource").
- Status code: `[FILL: expect 200]` (200 OK means the file was found and sent).
- Screenshot: `screenshots/page-request.png`

## 2. data.json request
- Method: `[FILL: expect GET]`  Status: `[FILL: expect 200]`
- Initiator: `script.js`, because `fetch("data.json")` in my code asks for it after the page loads.
- Screenshot: `screenshots/data-json-request.png`

## 3. Three response headers (copy the real value from your screenshot)
| Header | Value on my site | What it means |
|---|---|---|
| `content-type` | `[FILL]` | Tells the browser what kind of file it received (`text/html` or `application/json`) so it knows how to handle it. |
| `cache-control` | `[FILL]` | How long the browser may reuse the file without asking again (for example `max-age=600` is 10 minutes). |
| `etag` or `last-modified` | `[FILL]` | A version tag of the file. The browser sends it back next time to ask "has it changed?". |

Other headers you may choose instead: `server`, `content-length`, `content-encoding` (gzip), `strict-transport-security` (forces HTTPS), `x-served-by`. Whatever you choose, copy the real value.
Screenshot: `screenshots/response-headers.png`

## 4. Second load
- Reload normally with "Disable cache" **un-ticked**. What did the Status column show? `[FILL: 304, 200 (from memory cache), or 200 (from disk cache)]`
- My explanation: `[FILL in your words]`. Guide: **304 Not Modified** means the browser asked "has this changed?" using the ETag and the server answered "no", so no file body was downloaded again. "From cache" means the browser did not even ask because `cache-control` said the copy was still fresh.
- Screenshot: `screenshots/second-load-cache.png`

## 5. Anatomy of my URL
For `https://YOUR-USERNAME.github.io/REPO-NAME/` (replace with the real one):
- **Scheme:** `https`, meaning HTTP protected by TLS encryption.
- **Host:** `YOUR-USERNAME.github.io`, the server name that DNS turns into an IP address. `github.io` is the domain, `YOUR-USERNAME` is a subdomain.
- **Port:** 443 (default for https, not written).
- **Path:** `/REPO-NAME/`, which GitHub Pages maps to `index.html` in my repository.
- **Query** (only when I filter): `?type=Pharmacy`, which my JavaScript reads with `URLSearchParams`.

## 6. DNS
Run `nslookup YOUR-USERNAME.github.io` in the terminal and paste the real output here:
```
[FILL]
```
Screenshot: `screenshots/nslookup.png`. Explanation: `[FILL]`. Guide: DNS is the internet's phone book. Your computer asked a DNS resolver for the IP address of the host name and got back one or more addresses. GitHub Pages usually returns several addresses starting `185.199.` because many servers share the work. The same IPs serve many different GitHub sites, and the server picks my site from the host name in the request.

## 7. Static or dynamic?
This is a **static** website. The server only hands over ready-made files (`index.html`, `style.css`, `script.js`, `data.json`, images) and runs no code of its own. The page does change in the browser (search, filter, favourites), but that is JavaScript running on the visitor's device. Favourites and added places are saved in that browser's localStorage, not on a server, so other visitors never see them. A dynamic site would run server code and a database to build each page or store everyone's data.

## 8. What happens between typing the URL and seeing the page (viva question)
1. Browser reads the URL: scheme, host, path.
2. DNS lookup: host name to IP address.
3. TCP connection to the IP on port 443, then a TLS handshake (certificate check, encrypted channel).
4. Browser sends `GET /REPO-NAME/` with headers.
5. GitHub Pages replies `200 OK` with the HTML and headers.
6. Browser parses the HTML and finds `style.css` and `script.js`, and requests them.
7. `script.js` runs `fetch("data.json")`, another GET, and builds the cards in the DOM.
8. The browser paints the page. Later loads may use the cache (step 4 becomes a 304 or no request).
