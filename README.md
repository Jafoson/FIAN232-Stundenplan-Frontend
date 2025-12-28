# Stundenplan App - Frontend

Eine moderne React Native Mobile-App für die Verwaltung und Anzeige von Stundenplänen. Diese App wurde als Schulprojekt im 2. Lehrjahr entwickelt und ermöglicht es sowohl Schülern als auch Lehrern, Stundenpläne zu verwalten.

## 📱 Über das Projekt

Diese Stundenplan-App bietet zwei Hauptfunktionen:

- **Für Schüler**: Anzeige und Übersicht des persönlichen Stundenplans
- **Für Lehrer**: Bearbeitung und Verwaltung von Stundenplänen

Die App wurde mit React Native und Expo entwickelt und unterstützt sowohl Android als auch iOS.

## ✨ Features

- 📅 Tägliche und wöchentliche Stundenplanansicht
- 👥 Benutzerverwaltung (Schüler und Lehrer)
- 🔐 Authentifizierungssystem
- 🎨 Dark Mode und Light Mode Unterstützung
- 📱 Responsive Design für verschiedene Bildschirmgrößen
- 🔍 Suchfunktion für Kurse und Räume
- ✏️ Bearbeitungsfunktionen für Lehrer

## 🛠️ Technologie-Stack

- **React Native** - Mobile Framework
- **Expo** - Development Platform
- **TypeScript** - Typsicherheit
- **Expo Router** - Navigation
- **Axios** - HTTP Client
- **React Context** - State Management

## 📋 Voraussetzungen

Bevor Sie mit der Entwicklung beginnen, stellen Sie sicher, dass Sie Folgendes installiert haben:

1. [Node.js](https://nodejs.org/en) (neueste LTS-Version)
2. npm (kommt mit Node.js) oder Yarn
3. [Android Studio](https://developer.android.com/studio?hl=de) (für Android-Entwicklung und Emulation)
4. [Xcode](https://developer.apple.com/xcode/) (nur für macOS, für iOS-Entwicklung und Emulation)
5. Expo Go App [Android](https://play.google.com/store/apps/details?id=host.exp.exponent&hl=en-US) [iOS](https://apps.apple.com/us/app/expo-go/id982107779) auf Ihrem physischen Gerät (optional, für schnelles Testen)

## 🚀 Installation und Setup

1. **Repository klonen:**

   ```bash
   git clone https://github.com/[IHR-USERNAME]/FIAN232-Stundenplan-Frontend.git
   ```

2. **In das Projektverzeichnis navigieren:**

   ```bash
   cd FIAN232-Stundenplan-Frontend
   ```

3. **Abhängigkeiten installieren:**

   ```bash
   npm install
   # oder
   yarn install
   ```

4. **App starten:**

   ```bash
   npx expo start
   ```

5. **App auf Gerät/Emulator ausführen:**
   - Drücken Sie `a` für Android
   - Drücken Sie `i` für iOS
   - Scannen Sie den QR-Code mit der Expo Go App

## 📁 Projektstruktur

```
FIAN232-Stundenplan-Frontend/
├── src/
│   ├── api/              # API-Aufrufe und -Konfigurationen
│   ├── app/              # Expo Router Screens und Navigation
│   ├── assets/           # Statische Ressourcen (Bilder, Icons)
│   ├── components/       # Wiederverwendbare React-Komponenten
│   ├── config/           # App-Konfigurationen
│   ├── context/          # React Contexts (Auth, Theme, etc.)
│   ├── dto/              # Data Transfer Objects
│   ├── routes/           # Routen-Konfiguration
│   ├── screens/          # Hauptbildschirmkomponenten
│   ├── styles/           # Globale Stile und Themes
│   └── utils/            # Hilfsfunktionen und Utilities
├── App.tsx               # Haupt-App-Komponente
├── app.json              # Expo-Konfiguration
├── package.json          # Projekt-Abhängigkeiten
└── tsconfig.json         # TypeScript-Konfiguration
```

## 🏗️ Architektur

### Komponenten

Die App verwendet eine modulare Komponentenstruktur:

- **UI-Komponenten**: Buttons, Inputs, Chips, etc.
- **Layout-Komponenten**: AppBar, Lists, etc.
- **Feature-Komponenten**: ScheduleDay, WeekPicker, etc.

### State Management

Die App nutzt React Context für das State Management:

- `AuthContext` - Authentifizierung
- `ThemeContext` - Theme-Verwaltung (Dark/Light Mode)
- `DateContext` - Datumsverwaltung
- `NotificationContext` - Benachrichtigungen
- `ModalContext` - Modal-Dialoge
- `PopupContext` - Popup-Menüs

### API-Integration

Die API-Kommunikation ist in separate Module aufgeteilt:

- `authApi.ts` - Authentifizierung
- `scheduleApi.ts` - Stundenplan-Daten
- `userApi.ts` - Benutzerverwaltung
- `courseApi.ts` - Kursverwaltung
- `lessonApi.ts` - Unterrichtsstunden
- `roomApi.ts` - Raumverwaltung

## 🎨 Design

Die App unterstützt sowohl Dark Mode als auch Light Mode. Die Themes können in `src/styles/` konfiguriert werden.

## 🐛 Bekannte Probleme und Lösungen

### Metro Bundler startet nicht
```bash
npx expo start --clear
```

### Build-Fehler in Android
```bash
cd android && ./gradlew clean
```

### iOS Build schlägt fehl
```bash
cd ios && pod install
```

### "Unable to resolve module" Fehler
- Überprüfen Sie die Import-Pfade
- Führen Sie `npm install` erneut aus
- Starten Sie den Metro Bundler neu

### Expo Go App kann das Projekt nicht finden
- Stellen Sie sicher, dass Ihr Gerät und Computer im selben WLAN-Netzwerk sind
- Überprüfen Sie die Firewall-Einstellungen

## 📝 Entwicklung

Dieses Projekt wurde als Schulprojekt im 2. Lehrjahr entwickelt. Es dient als Lernprojekt und Demonstrationszweck.

### Code-Stil

- TypeScript für alle Komponenten
- Funktionale Komponenten mit Hooks
- Modulare Komponentenstruktur

## 📄 Lizenz

Dieses Projekt ist ein Schulprojekt und dient zu Lernzwecken.

## 🤝 Beitragen

Da dies ein Schulprojekt ist, sind Pull Requests willkommen, aber bitte beachten Sie, dass dies primär ein Lernprojekt ist.

## 📧 Kontakt

Bei Fragen oder Problemen können Sie ein Issue im Repository erstellen.

---

**Hinweis**: Dieses Projekt wurde im Rahmen einer schulischen Ausbildung entwickelt und dient primär zu Lernzwecken.
