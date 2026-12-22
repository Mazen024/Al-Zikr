# Al-Zikr — Quran & Adhkar App

A React Native app for the Quran, prayer times, adhkar and hadith — built to work fully offline.

![demo](PUT-YOUR-DEMO-VIDEO-OR-GIF-LINK-HERE)

## Screenshots

| Home | Prayer times | Qibla |
|:---:|:---:|:---:|
| <img src="screenshots/01-home.png" width="220"> | <img src="screenshots/02-prayer-times.png" width="220"> | <img src="screenshots/03-qibla.png" width="220"> |

| Adhkar | Hadith library | Reading |
|:---:|:---:|:---:|
| <img src="screenshots/04-adhkar.png" width="220"> | <img src="screenshots/05-hadith-books.png" width="220"> | <img src="screenshots/06-reading.png" width="220"> |

## Features

- Quran reading with bookmarks
- Prayer times with a countdown to the next prayer and adhan alerts
- Qibla direction using the device compass
- Adhkar with a counter for each dhikr
- Hadith library organised by book (Sahih al-Bukhari, Sahih Muslim, Sunan Abi Dawud, and more)
- Light and dark theme, plus notification settings
- Works fully offline — all content is stored locally in SQLite

## Tech stack

React Native · Expo · SQLite · JavaScript

## What I built

Solo project. I designed and built the app end to end: the SQLite data model for the Quran, hadith and adhkar content, the reader and bookmarking flow, the prayer-times and qibla screens, and the theming and settings layer.

## Run it locally

```bash
git clone https://github.com/Mazen024/-AlZikr.git
cd AlZikr
npm install
npx expo start
```

## Status

Actively developed. Next up: search inside the Quran and adjustable font size.
