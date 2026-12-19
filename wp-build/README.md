# WordPress build

The site at https://ctd-entertainmentmanagement.com/new/ runs this app inside one WordPress page
("Home – New Design", page ID 273, slug `home-new`, template Elementor Canvas).

- `page.html` is the page's content: one Custom HTML block that maps media names to
  media-library URLs (`window.CTD_MEDIA`) and loads the app.
- `ctd-app.js` is the app, built with `cd app && npx vite build --mode wp`. WordPress refuses
  `.js` uploads, so it is uploaded to the media library as `ctd-app.txt` and the page loads it
  with `fetch`.
- `ctd-scola-dinero-video-promo.mp4` is an H.264 720p copy of the promo video (the original is
  HEVC, which some browsers cannot play, and its 66 MB upload stalled).

To ship a change: rebuild, upload the new `ctd-app.js` to the media library as a `.txt` file,
and point `var u` in the page at the new file's URL.
