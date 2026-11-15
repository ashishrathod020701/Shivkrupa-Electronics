# Shivkrupa Mobile & Electronics

Static, mobile-friendly website for Shivkrupa Mobile & Electronics in Pune. The deployed site uses HTML5, CSS3, and vanilla JavaScript only. It does not use Flask, Python, a database, or a server-side form handler.

## Pages

- `index.html` - Home page
- `services.html` - Repair and sales services
- `price-guide.html` - TV repair, installation, uninstallation, and accessory prices
- `about.html` - About the shop
- `book-home-visit.html` - Home visit booking
- `tv-service.html` - TV repair services
- `contact.html` - Phone, WhatsApp, address, and directions

## Static structure

```text
.
├── index.html
├── services.html
├── about.html
├── contact.html
├── book-home-visit.html
├── tv-service.html
├── price-guide.html
├── robots.txt
├── sitemap.xml
├── static/
│   ├── css/
│   ├── js/
│   └── images/
└── README.md
```

## Booking behavior

The booking form runs in the browser and opens a WhatsApp link with the booking details. No booking data is sent to or stored on a server.

## Render Static Site settings

Create or update the Render service with:

- **Branch:** `main`
- **Root Directory:** leave blank
- **Build Command:** leave blank
- **Publish Directory:** `.`

Do not configure Gunicorn, Python, Flask, or MySQL.

## Local verification

Open `index.html` directly in a browser, or use any static file server. Test all navigation links, the call button, WhatsApp buttons, Google Maps button, responsive hamburger menu, and repair form validation.

## Git commands

```powershell
git add .gitignore README.md index.html services.html price-guide.html about.html contact.html book-home-visit.html tv-service.html robots.txt sitemap.xml static/
git commit -m "Update static website"
git push origin main
```
