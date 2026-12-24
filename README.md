# Achyutamm — Shri Krishna Devotional Website

> || राधे राधे ||

**Live Website:** [https://achyutamm.vercel.app](https://achyutamm.vercel.app)

A peaceful, traditional Vrindavan-inspired devotional website dedicated to the life, divine leelas, Radha-Krishna bhakti, and timeless Bhagavad Gita wisdom of **Shri Krishna**.

Built purely with **HTML, CSS, and vanilla JavaScript** — no frameworks, no build step, and all artwork stored locally for fast, reliable loading.

## Pages

- **`index.html` — Home:** Hero section with subtle floating flower petals, welcoming devotional message, Radhe Radhe band, Krishna's early life (Gokul & Vrindavan), featured leelas, **Shloka of the Day**, daily devotional reflection, interactive **Naam Jaap Counter** (108-bead mala tracker), gallery preview, and the five sacred dhamas (Vrindavan, Gokul, Mathura, Barsana, and Dwarka).
- **`leelas.html` — Divine Leelas:** Twenty detailed Krishna stories from Janmashtami and childhood pastimes in Gokul through Kurukshetra and Dwarka — each with spiritual significance, moral lesson, respectful scriptural/tradition notes, era filters, expandable reading, and bookmarkable favourites.
- **`radha-krishna.html` — Radha & Krishna:** Dedicated sanctuary exploring the bond of Shri Radha Rani and Shri Krishna (*Hladini Shakti*), the meaning of *Prema*, the sweetness of *Radha Naam*, sacred Vrindavan leela places, and traditional paintings.
- **`sayings.html` — Wisdom & Sayings:** Twenty Bhagavad Gita shlokas with Devanagari Sanskrit, chapter/verse references, Roman transliteration, Hindi and English meanings, explanations, everyday life application, topic filters, copy & save controls, and a featured **Shloka of the Day**.
- **`gallery.html` — Devotional Art Gallery:** Sixteen curated traditional artworks and sacred site photographs with category filters and a keyboard-accessible lightbox viewer.

## Features

- Traditional dark forest green (`#1e3a24`), golden (`#FFC107`), ivory, and Georgia serif design
- Subtle reduced-motion-friendly animations (falling petals, scroll reveals, flute-inspired hero aura)
- Interactive **Naam Jaap Counter** (`राधे राधे`, `हरे कृष्ण`, `श्री कृष्ण शरणं मम`) with 108-bead mala tracking saved in `localStorage`
- Copyable **Shloka of the Day** and original **Daily Devotional Reflections** (clearly distinguished from Gita verses)
- Bookmarkable favourite leelas and saved Gita shlokas
- Optional offline ambient **Tanpura** drone synthesized via the Web Audio API
- Responsive layout across mobile, tablet, and desktop screens
- Ready for static hosting (includes the plain-HTML Vercel Web Analytics snippet)

## Running Locally

Open `index.html` directly in your browser, or serve the folder locally so `localStorage` stays unified across all pages:

```bash
python -m http.server 8000
```

Then visit `http://localhost:8000`.

## Artwork Attribution

Historical paintings and sacred place photographs in `assets/images/` are sourced from public-domain museum and heritage collections via Wikimedia Commons (including works by Raja Ravi Varma and the Kangra, Pahari, Bundi/Kota, Basohli, Jaipur, and Chamba traditions), alongside bespoke traditional devotional artwork.

---

*With love by Aakarsh — || राधे राधे ||*
