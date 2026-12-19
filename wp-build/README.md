# WordPress build

The site at https://ctd-entertainmentmanagement.com/new/ runs this app inside one WordPress page
("Home – New Design", page ID 273, slug `home-new`, template Elementor Canvas).

- `page.html` is the page's content: one Custom HTML block that maps media names to
  media-library URLs (`window.CTD_MEDIA`), holds the site details (`window.CTD_CONFIG`) and
  loads the app.
- `ctd-app.js` is the app, built with `cd app && npx vite build --mode wp`. WordPress refuses
  `.js` uploads, so it is uploaded to the media library as a `.txt` file and the page loads it
  with `fetch`.
- The contact form posts to an Elementor Pro form that lives on a separate draft page
  ("Website contact form", page ID 279, form ID `defb717`). That form emails the site's admin
  address and saves each message under Elementor > Submissions. Do not delete that page.
- In `window.CTD_CONFIG`, `email` and `socials` (`instagram`, `facebook`, `x`, `youtube`,
  `spotify`, `linkedin`) are empty, so the email row and social icons stay hidden until real
  values are filled in.

To ship a change: rebuild, upload the new `ctd-app.js` to the media library as a `.txt` file
with a new name (the page currently loads `ctd-app-v5.txt`), and point `var u` in the page at
the new file's URL.
