# Pete Cutz

Website for Pete Cutz, a barbing shop at Osun State University, Osogbo.

Visitors can see the services, look at photos of recent work, check if the shop is open right now, and send a booking request straight to WhatsApp.

## What's on the site

- Hero with a dark, drawn background and an "Open now" badge (Nigeria time)
- Info bar with opening hours, address and phone number
- About, Services, Gallery, How it works and Contact sections
- Photo gallery that opens photos in a big view (arrow keys and Esc work too)
- Booking form that opens WhatsApp with the booking already written
- Hover animations, and items that fade in as you scroll

## Services

- Barbing and dyeing
- Shaving
- Hair carving
- Tinting of hair

## Opening hours

Every day, 10am to 6pm.

## Contact

- Phone and WhatsApp: +234 704 720 7829
- Address: Osun State University, Osogbo

## Project structure

```
pete-cutz/
├── index.html    page content
├── style.css     colours, fonts, layout and animations
├── script.js     open-now badge, booking form, gallery
├── README.md     this file
└── images/       gallery photos
    ├── cut-1.jpg   big tile, use your best work
    ├── cut-2.jpg
    ├── cut-3.jpg
    ├── cut-4.jpg
    └── cut-5.jpg
```

## Run it on your computer

1. Open the `pete-cutz` folder in VS Code.
2. Install the **Live Server** extension if you don't have it.
3. Right-click `index.html` and choose **Open with Live Server**.

You can also double-click `index.html` to open it in your browser.

## Check it on a phone

**On your computer:** press F12 in Chrome, then Ctrl+Shift+M, and pick a phone from the menu above the page.

**On your real phone:**
1. Connect your phone and laptop to the same Wi-Fi and keep Live Server running.
2. On the laptop, open Command Prompt and run `ipconfig`. Note the IPv4 Address, for example `192.168.1.5`.
3. On the phone, open `http://192.168.1.5:5500/index.html`, using your own address.

## How to change things

**Phone or WhatsApp number**
- In `script.js`, change `PHONE` at the top. Use the country code first, with no `+` or spaces.
- In `index.html`, search for `+2347047207829` and `+234 704 720 7829` and change them everywhere.

**Opening hours**
- In `script.js`, change `OPEN` and `CLOSE` at the top. They use the 24-hour clock, so 6pm is `18`.
- In `index.html`, search for `10am` and update the text wherever it appears.

**Address and map**
- In `index.html`, search for `Osun State University, Osogbo` and change each place it appears.
- For the "Open in Maps" button, search for `maps.app.goo.gl` and paste in a new Google Maps share link.

**Services**
- In `index.html`, each service is one `<article class="card">` block in the Services section. Copy a block to add one, or delete one to remove it.
- Also update the options inside `<select id="service">` in the booking form so the two lists match.

**Gallery photos**
- Put your photos in the `images` folder and name them `cut-1.jpg` to `cut-5.jpg`.
- To use other names or file types, edit the `data-img` values on the `<button class="tile">` lines in `index.html`.
- `cut-1.jpg` is the big tile, so use your best photo for it.
- Keep each photo under about 300KB so the page loads fast on phones.
- To add more photos, copy a `<button class="tile">` line and change the number and caption. Add them in fours to keep the grid neat.

**Colours and fonts**
- In `style.css`, change the values at the top inside `:root`. The yellow is `--yellow`.

## Put it online

Upload the whole folder to a free host such as Netlify (drag and drop the folder onto their site) or GitHub Pages. Keep the file and folder names exactly as they are, including capital letters.

## Notes

- The open-now badge and the booking times use Nigeria time (Africa/Lagos), whatever country the visitor is in.
- Bookings are requests only. Pete Cutz confirms the slot on WhatsApp.
- The fonts load from Google Fonts, so the page needs an internet connection to show them.