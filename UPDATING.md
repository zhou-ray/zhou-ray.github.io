# Updating rayzhou.me

Edit the HTML directly. No build or package installation is required.

- Writing goes in index.html under id="writing". Duplicate an article at the top, then edit its label, title, link and summary. Link directly to the original Substack post.
- Photography goes under id="photography". Link each cover to its own page. Copy dayton.html for a new series, updating the metadata, title and image links. The viewer follows the order of the photo links. Update the homepage count when adding photos. Save a resized WebP in assets, strip private location metadata and give the image descriptive alt text.
- Projects live in work.html. Duplicate an article in the selected projects grid. Keep stable section IDs for shared links. Change the homepage Work feature separately when you want a new highlight.
- Update the biography in index.html and professional details in resume.html.

Preview with python3 -m http.server 8766 --bind 127.0.0.1 and open http://127.0.0.1:8766/. Check phone and desktop layouts before publishing. Pushing to main publishes through GitHub Pages. Keep CNAME intact.
