# Einstufungsassistent Stadt Zürich

Moderner, interaktiver Browser-Prototyp für eine nachvollziehbare Einstufung eines Mitarbeitenden anhand eines Stellenbeschriebs und der nutzbaren Erfahrung.

## Funktionen

- Live-Cockpit: Die Einstufung aktualisiert sich beim Tippen, beim Verschieben der nE und beim Ändern von Nachweisen.
- Freitextanalyse des Stellenbeschriebs mit nachvollziehbaren Schlüsselwortregeln.
- Manuelle Feinjustierung von sechs Dimensionen: Fachwissen, Komplexität, Handlungsspielraum, Verantwortung, Führung und Kommunikation.
- Eingabe der nutzbaren Erfahrung im offiziellen Bereich von 0 bis 25.
- Vorschlag für Funktionsstufe 1 bis 18 inklusive Lohnband-Lage, Richtwert und nE-Sensitivität.
- Interaktive Tabs für Cockpit, Dimensionen und HR-Prüfung.
- Visuelles Profil-Radar auf Canvas sowie Score-Balken je Bewertungsdimension.
- Quellenbereich mit Links zu Personalrecht, AB PR und SLS-Lohnskala der Stadt Zürich.
- Visuelle Gestaltung angelehnt an das digitale Erscheinungsbild der Stadt Zürich: klare Typografie, viel Weissraum, Schwarz/Weiss und blauer Akzent.

## Datenstand

Die Anwendung ist als Entscheidungsunterstützung gebaut. Rechtlich verbindlich sind weiterhin die offiziellen Dokumente der Stadt Zürich. Die Lohnband-Daten sind im Code als wartbare Tabelle `SALARY_BANDS_2026` hinterlegt und sollten bei neuen Stadtratsbeschlüssen bzw. einer neuen SLS-Lohnskala aktualisiert werden.

## Lokal starten

```bash
npm start
```

Danach `http://localhost:4173` im Browser öffnen.

## Tests

```bash
npm test
```
