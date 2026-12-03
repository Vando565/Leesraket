# Leesraket

Leesapp voor het eerste leerjaar: flitswoorden, woordenrace, zinnen lezen en hardop lezen,
met sterren om een figuurtje en een kamer mee aan te kleden.

Alles draait in de browser. Er wordt niets naar een server gestuurd; de voortgang staat in
de localStorage van het toestel zelf.

## Bestanden
- `index.html` — de volledige app (één bestand)
- `manifest.webmanifest` — maakt installeren op tablet/telefoon mogelijk
- `sw.js` — service worker, zorgt dat de app ook zonder internet werkt
- `icon-192.png`, `icon-512.png`, `icon-maskable-512.png` — app-icoon

## Online zetten
Elke statische https-host werkt. Met GitHub Pages: zet deze map in een repository en
schakel Pages in (branch `main`, map `/`).
