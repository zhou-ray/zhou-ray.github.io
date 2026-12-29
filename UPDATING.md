# Updating rayzhou.me

Edit the HTML directly. No build or package installation is required.

- When ready, create writing.html, link it from the main navigation on each page and feature one piece on the homepage.
- Photography goes in photography.html. Keep the six homepage photos in index.html under highlights fixed until explicitly changed. Add new covers to photography.html and update the next-album links to include the new gallery. Place the newest album first. For the same year, put the most recently added album first. Link each cover to its own page. Copy dayton.html for a new series, updating the metadata, title and image links. The viewer follows the order of the photo links. Save a resized WebP in assets, strip private location metadata and give the image descriptive alt text.
- Projects live in projects.html. Duplicate an article in the selected projects grid. Keep stable section IDs for shared links. Change the homepage project selection separately when you want a new highlight.
- Update the short introduction in index.html, personal biography in about.html, professional biography and social links in projects.html and professional details in resume.html.

Preview with python3 -m http.server 8766 --bind 127.0.0.1 and open http://127.0.0.1:8766/. Check phone and desktop layouts before publishing. Pushing to main publishes through GitHub Pages. Keep CNAME intact.
