# Web3-NFT-AI-Generator-2026 – oversikt

> **Status: tidlig prototype / plassholderkode.** Repoet inneholder ikke et fungerende produkt ennå.
> Denne filen er lagt til 2026-12-08 som standarddokumentasjon. Den beskriver hva som faktisk finnes i koden, ikke hva README-en lover.

## Hva repoet er ment å bli

Modern Web3 NFT generator with AI integration - Built for 2026 trends

Se `README.md` for den opprinnelige produktbeskrivelsen. Funksjonene og prisene der er planer.

## Hva koden gjør i dag

`index.js` skriver en statuslinje og definerer `generateNFT(prompt)` som skriver en melding og returnerer `{ success: true, tx: '0x...' }`. Ingen NFT blir laget og ingen transaksjon sendes.

## Kjente mangler

- README nevner Solidity 0.8.26 og Next.js 15, men ingen slik kode finnes i repoet.
- Det finnes ingen avhengigheter i package.json.
- Ingen testdekning av logikk (bare syntakssjekk, se under).

## Slik kjører du

```bash
node index.js
```

## Struktur

```
├── index.js
├── package.json
│
├── .github/workflows/ci.yml   (ny, standardfil)
├── docs/OVERSIKT.md   (ny, standardfil)
├── tests/smoke.js   (ny, standardfil)
├── .gitignore   (ny, standardfil)
└── LICENSE   (ny, standardfil)
```

## Tester og CI

Røyktesten sjekker bare at filene har gyldig syntaks. Den kjører ikke koden.

```bash
node tests/smoke.js
```

GitHub Actions kjører det samme ved hver push og pull request (`.github/workflows/ci.yml`).

## Veikart

- [ ] Avklare om prosjektet skal ha en smartkontrakt og et grensesnitt
- [ ] Lage en ekte (testnett) mint-funksjon
- [ ] Legge til tester

## Lisens

MIT. Se `LICENSE`.
