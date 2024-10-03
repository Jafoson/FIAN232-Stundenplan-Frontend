# Stundenplan APP Frontent

## Voraussetzungen und Installation

Bevor Sie mit der Entwicklung beginnen, stellen Sie sicher, dass Sie Folgendes installiert haben:

1. [Node.js](https://nodejs.org/en) (neueste LTS-Version)
2. npm (kommt mit Node.js) oder Yarn
3. [Android Studio](https://developer.android.com/studio?hl=de) (für Android-Entwicklung und Emulation)
4. [Xcode](https://developer.apple.com/xcode/) (nur für macOS, für iOS-Entwicklung und Emulation)
5. Expo Go App [Android](https://play.google.com/store/apps/details?id=host.exp.exponent&hl=en-US) [IOS](https://apps.apple.com/us/app/expo-go/id982107779) auf Ihrem physischen Gerät (optional, für schnelles Testen)

## Projekt einrichten

1. Klonen Sie das Repository:

   ```
   git clone https://gitlab.com/pixel-disaster/Stundenplan_app.git
   ```

2. Navigieren Sie in das Projektverzeichnis:

   ```
   cd pd-stundenplan-app
   ```

3. Installieren Sie die Abhängigkeiten:

   ```
   npm install
   # oder
   yarn install
   ```

4. Starten Sie die App:
   ```
   npx expo start
   ```

## Projektstruktur

```
my-react-native-app/
├── .gitignore
├── app.json
├── App.tsx
├── babel.config.js
├── package.json
├── tsconfig.json
├── android/
├── ios/
├── src/
│   ├── api/
│   ├── assets/
│   │   ├── images/
│   │   └── fonts/
│   ├── components/
│   │   ├── common/
│   │   └── screens/
│   ├── constants/
│   ├── contexts/     
│   │   └── ThemeContext.tsx
│   ├── hooks/
│   ├── navigation/
│   ├── screens/
│   ├── services/
│   ├── store/
│   │   ├── actions/
│   │   ├── reducers/
│   │   └── index.js
│   ├── styles/
│   └── utils/
├── __tests__/
└── node_modules/
```

### Erklärung der Ordnerstruktur:

- `android/` und `ios/`: Plattformspezifischer nativer Code
- `src/`: Hauptordner für den React Native-Quellcode
  - `api/`: API-Aufrufe und -Konfigurationen
  - `assets/`: Statische Ressourcen wie Bilder und Schriftarten
  - `components/`: Wiederverwendbare React-Komponenten
  - `constants/`: App-weite Konstanten
  - `context/`: Contexte (z.B. ThemeContext)
  - `hooks/`: Benutzerdefinierte React Hooks
  - `navigation/`: Navigationslogik und -konfiguration
  - `screens/`: Hauptbildschirmkomponenten
  - `services/`: Verschiedene Dienste (z.B. Authentifizierung)
  - `store/`: State Management (z.B. Redux)
  - `styles/`: Globale Stile und Themes
  - `utils/`: Hilfsfunktionen und Utilities

## Komponenten und Screens

Für jede neue Komponente und jeden neuen Screen werden zwei Dateien erstellt:

1. Eine TypeScript JSX (.tsx) Datei
2. Eine SCSS Module (.module.scss) Datei

Beispiel:

```
components/
└── Button/
    ├── Button.tsx
    └── Button.module.scss
```

### Warum dieser Ansatz?

- **TypeScript (.tsx)**: Bietet Typsicherheit, bessere Autocompletion und erleichtert die Wartung des Codes.
- **SCSS Module (.module.scss)**: Ermöglicht lokales Styling, verhindert Styling-Konflikte und verbessert die Modularität.

Diese Struktur fördert die Wiederverwendbarkeit und Wartbarkeit der Komponenten.

## Häufige Probleme und Lösungen (Q&A)

1. **Metro Bundler startet nicht:**

   - Löschen Sie den Cache: `npx react-native start --reset-cache`

2. **Build-Fehler in Android:**

   - Überprüfen Sie die Gradle-Version
   - Führen Sie `cd android && ./gradlew clean` aus

3. **iOS Build schlägt fehl:**

   - Führen Sie `cd ios && pod install` aus
   - Löschen Sie den Derived Data-Ordner in Xcode

4. **"Unable to resolve module" Fehler:**

   - Überprüfen Sie die Import-Pfade
   - Führen Sie `npm install` erneut aus
   - Starten Sie den Metro Bundler neu

5. **Expo Go App kann das Projekt nicht finden:**
   - Stellen Sie sicher, dass Ihr Gerät und Computer im selben WLAN-Netzwerk sind
   - Überprüfen Sie die Firewall-Einstellungen

Bei anhaltenden Problemen konsultieren Sie die offizielle React Native-Dokumentation oder öffnen Sie ein Issue im Projekt-Repository.
