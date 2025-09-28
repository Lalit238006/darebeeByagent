# Darebee Mobile App Prototype

This is a minimal Expo React Native app prototype for darebee.com.

## Features
- Home feed with featured tiles (Workout of the Day, Monthly Challenge, New Guides)
- Browse pages for Workouts, Plans, Programs, Challenges, Guides, Collections
- Workout detail page with title, image, steps, difficulty, duration, and bookmark toggle
- Offline caching for bookmarked workouts
- Donate screen linking to darebee.com/donate
- Search across workouts by title and tags
- Basic navigation (bottom tabs: Home, Browse, Bookmarks, Profile)

## Getting Started
1. Install [Node.js](https://nodejs.org/) and [Expo CLI](https://docs.expo.dev/get-started/installation/):
   ```sh
   npm install -g expo-cli
   ```
2. Install dependencies:
   ```sh
   npm install
   ```
3. Start the app:
   ```sh
   expo start
   ```
4. Scan the QR code with Expo Go app or run on simulator.

## Next Steps
- Replace mock data in `data/workouts.json` with live API data.
- Download assets (images, logos) from darebee.com and store in `assets/`.
- See code comments for integration points.
