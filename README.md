# TopKicks Collector (SvelteKit + MongoDB)

SvelteKit Prototyp für das Sammeln und Verwalten von „Top Kicks“-Karten mit MongoDB-Persistenz. Enthält Dashboard, Karten-Formulare, CRUD-API und Netlify-Adapter.

## Features
- Hauptworkflow: Karten anlegen, anzeigen, bearbeiten, löschen – persistiert in MongoDB.
- Seiten: Übersicht `/`, Anlegen `/cards/new`, Bearbeiten `/cards/[id]`.
- API: `GET/POST /api/cards`, `GET/PUT/DELETE /api/cards/[id]`.
- Komponenten: CardPreview, CardForm, RarityBadge, EmptyState.
- Deployment-Ready mit `@sveltejs/adapter-netlify`.

## Setup
1) Abhängigkeiten installieren  
```bash
npm install
```

2) Umgebungsvariablen setzen  
```
cp .env.example .env
# .env anpassen:
MONGODB_URI="dein MongoDB Connection String"
MONGODB_DB="topkicks"   # optional
```

3) Entwicklung starten  
```bash
npm run dev
```

4) Produktion bauen / testen  
```bash
npm run build
npm run preview
```

## Deployment (Netlify)
- Build Command: `npm run build`
- Publish Directory: `.netlify/static`
- Functions Directory: `.netlify/functions`
- Env Vars in Netlify hinterlegen: `MONGODB_URI`, `MONGODB_DB`
- Optional per CLI: `netlify deploy --build --prod`

## Datenmodell (Beispiel)
```json
{
  "name": "Spielername",
  "club": "Club/Team",
  "position": "Position",
  "rarity": "standard | rare | epic | legendary",
  "rating": 0-100,
  "notes": "Freitext"
}
```
