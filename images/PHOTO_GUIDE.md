# Photo guide: 15 facility photos (take these yourself)

The assignment asks for **your own photos where possible**. I cannot take photos of real buildings, and I will not label stock or unrelated images as if they were these clinics. So there are 15 slots ready for your own photos.

## How to do it (about 20 minutes during your field visits)
1. When you visit each place (you must visit anyway for `sources.md`), take ONE photo of the front/signboard from the street. Do not photograph patients or staff faces. Ask permission if someone is in the shot.
2. Resize each photo to about 800 px wide (phone "Edit > Resize", or squoosh.app). Keep each file under 150 KB so the page stays fast.
3. Save into this folder with these names (match `id` in `data.json`):

| id | file name |
|---:|---|
| 1 | `01-dental-imaging.jpg` |
| 2 | `02-dynasty-medical.jpg` |
| 3 | `03-bhawan-pharmacy.jpg` |
| 4 | `04-swochanda-pharmacy.jpg` |
| 5 | `05-rebate-pharmacy.jpg` |
| 6 | `06-sahamati-pharmacy.jpg` |
| 7 | `07-helping-hand-pharmacy.jpg` |
| 8 | `08-discount-pharmacy.jpg` |
| 9 | `09-century-pharmacy.jpg` |
| 10 | `10-samrat-pharmacy.jpg` |
| 11 | `11-gajur-mukhi.jpg` |
| 12 | `12-om-hospital.jpg` |
| 13 | `13-prime-health-care.jpg` |
| 14 | `14-samrat-polyclinic.jpg` |
| 15 | `15-dev-darshan-pharmacy.jpg` |

4. In `data.json`, add to each record (example for id 12, which currently hot-links a third-party photo; replace it with yours):
```json
"imageUrl": "images/12-om-hospital.jpg",
"imageAlt": "Front of Om Hospital and Research Centre on Chabahil Road",
"imageCredit": "Own photo, <your name>, <date>"
```
   Then delete the old `imageSource` line so the page no longer credits someone else.
5. Commit one or two photos at a time (`git add images/`, `git commit -m "Add own photos for 3 pharmacies"`). This also helps your commit count.

Cards with no `imageUrl` keep the honest "no photo yet" placeholder. Never leave a wrong photo on a card.
