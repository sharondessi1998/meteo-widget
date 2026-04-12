# Widget Meteo ⛅

Un widget meteo costruito con **React** e **TypeScript** che mostra le condizioni climatiche per una località specificata.

---

## Tecnologie utilizzate

- [React](https://react.dev/) — libreria UI con componenti e hooks
- [TypeScript](https://www.typescriptlang.org/) — tipizzazione statica
- [Vite](https://vitejs.dev/) — bundler e dev server

---

## Struttura del progetto

```
src/
├── components/
│   └── WidgetWeather.tsx   # Componente principale del widget meteo
├── App.tsx                 # Componente root, monta il widget
├── App.css                 # Stili globali e animazioni
├── index.css               # Stili del widget (card, temperatura, icona)
└── main.tsx                # Entry point, rendering React
```

---

## Installazione e avvio

```bash
# Installa le dipendenze
npm install

# Avvia il server di sviluppo
npm run dev

# Build per produzione
npm run build
```

---

## Utilizzo del componente

Il componente `WidgetWeather` accetta una prop `location` con il nome della località:

```tsx
<WidgetWeather location="Porto Pino, Sardegna" />
```

---

## Stili principali

Il widget è una card con angoli smussati (`border-radius: 30px`) divisa in due blocchi:

- **Blocco sinistro** — temperatura e nome del luogo
- **Blocco destro** — icona meteo posizionata in modo assoluto

| Classe CSS | Descrizione |
|---|---|
| `.rettangolo-smussato` | card principale con ombra e bordi arrotondati |
| `.temperatura` | testo grande (60px) per la temperatura |
| `.luogo` | nome della località in grigio |
| `.primo-blocco` | contenitore del testo a sinistra |
| `.secondo-blocco` | contenitore dell'icona a destra (position absolute) |
| `.icona` | immagine meteo 150x150px |
