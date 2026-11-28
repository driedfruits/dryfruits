# Architecture rules

- Keep homepage title, description, and social metadata fallbacks in `index.html`; mark fallback meta tags with `data-rh="true"` so Helmet replaces them per route without duplicates and non-JavaScript readers still receive meaningful metadata.