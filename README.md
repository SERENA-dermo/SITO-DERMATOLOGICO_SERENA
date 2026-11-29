# Sito – Dott.ssa Serena Federico, Dermatologia

Sito statico (solo HTML e CSS), pensato per GitHub Pages. Non serve nessun programma per vederlo: basta aprire `index.html` nel browser.

Le indicazioni complete (testi approvati, stile, regole deontologiche) sono nel documento *indicazioni-sito-dermatologia-federico.md* del progetto Claude.

## Struttura

| File | Contenuto |
|---|---|
| `index.html` | Home: titolo, presentazione, prestazioni, prenotazioni, domanda frequente |
| `chi-sono.html` | Presentazione, formazione, esperienza, aree di interesse |
| `prestazioni.html` | Le sette prestazioni con le icone |
| `sedi-contatti.html` | Come prenotare, dove ricevo, domanda frequente |
| `privacy.html`, `cookie.html` | Da completare (vedi sotto) |
| `assets/css/style.css` | Colori, caratteri e impaginazione |
| `assets/js/contatti.js` | **Email, WhatsApp e telefono: si cambiano solo qui** |
| `assets/img/` | Foto (versione già ritoccata, non usare l'originale) |

## Cose da fare prima della pubblicazione ufficiale

- [ ] Inserire numero WhatsApp e telefono in `assets/js/contatti.js` e mettere `MODALITA_ANTEPRIMA = false`.
- [ ] Sostituire tutti i segnaposto `[—]`, `[anno]`, `[Ospedale]`, `[Nome struttura]`, `[Indirizzo]`, `[giorni]` (cercare `[` nei file .html).
- [ ] Testi di Privacy policy e Cookie policy (consulente o servizio tipo iubenda).
- [ ] Valutare di ospitare i caratteri (Cormorant Garamond, Lato) nel sito invece di caricarli da Google Fonts, per la privacy.
- [ ] Togliere la riga `<meta name="robots" content="noindex, nofollow">` da tutte le pagine e aggiornare `robots.txt`, così Google può indicizzare il sito.
- [ ] Dominio `.it` (es. `dermatologiafederico.it`) collegato a GitHub Pages.
- [ ] Parere/comunicazione all'Ordine dei Medici e verifica del regolamento aziendale sulla libera professione.

## Pubblicare con GitHub Pages

Repository → **Settings** → **Pages** → *Source*: "Deploy from a branch" → branch `main`, cartella `/ (root)` → **Save**. Dopo un minuto il sito è visibile all'indirizzo indicato in quella pagina.
