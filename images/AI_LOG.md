# AI_LOG.md — honest record of AI assistance

This project was prepared with AI assistance. Edit this log so it accurately describes what you actually used, changed, tested and understood. The teacher asks for the five most important prompts, one AI mistake/unhelpful point and one feature you wrote or rewrote yourself.

## Five important prompts and what I did with the answers
1. **Prompt:** Help me choose one SDG topic for the area around Gopi Krishna Hall, Chabahil.  
   **Use of answer:** Used SDG 3 and a local health-services directory as the project direction. I must confirm the topic is not already taken by another student.
2. **Prompt:** Read my Web Technology assignment and list every required file and feature.  
   **Use of answer:** Used the assignment checklist to structure the project files and features.
3. **Prompt:** Identify nearby health-service candidates around Gopi Krishna Hall.  
   **Use of answer:** Used public directory listings to create a candidate verification list. These are not claimed as my own field data.
4. **Prompt:** Build a plain HTML, CSS and JavaScript directory that loads JSON and supports search, filter, sort and favourites.  
   **Use of answer:** Used the generated starter code, then I need to test and understand it.
5. **Prompt:** Help me prepare the source log and network-analysis template.  
   **Use of answer:** Used the templates, and I must fill them using my own fieldwork and DevTools screenshots.

## What AI did in the final completion session (20 December 2026)
Prompt: "Complete the remaining parts of the assignment, add photos, AI log, Lighthouse and everything else." What the AI did, and what it refused to do:
- Ran a real Lighthouse and a headless-browser test of search, filter, sort, favourites, form validation, no-results message and localStorage persistence on a local copy.
- Fixed a colour-contrast failure (Accessibility 96 to 100 locally), a sideways scroll at 360 px, and a bug where adding a place reset the category filter.
- Added a bar chart built only from HTML and CSS (stretch task) and a real figure (WHO doctor density) with its source link.
- Wrote `images/PHOTO_GUIDE.md` and `GIT_GUIDE.md`, and prepared `NETWORK.md`.
- **Did not** invent photos, visit records, DevTools screenshots, a live Lighthouse report or commit history, because those must come from me and my live site.

## One AI limitation / unhelpful point
Found in this session: the AI's own new headline figure ("8.7 doctors per 10,000 people") was too long for the old `white-space: nowrap` rule and made the page scroll sideways at 360 px. I only found it because the test measured page width at 360 px. Before that, the first Lighthouse run gave 96 because a green text colour was too light on the pale hero background.

## Older limitation (earlier session)
AI and public directory listings cannot prove that I personally visited a place or that every listing is current. I must verify each record myself and correct or remove outdated information.

## One feature I will write or rewrite myself
[Write the feature you personally changed or wrote, what you changed, and how you tested it. Do not leave this section blank in the final submission.]

## Viva preparation
I should be able to explain `fetch()`, `map()`, `filter()`, `reduce()`, event delegation, form validation, `localStorage`, URLSearchParams, responsive CSS and the difference between static hosting and client-side JavaScript.
