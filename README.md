# WeatherApp

Project Name:WeatherApp

I built a Weather App in React Native using Expo.It shows you the current weather (by GPS), lets you search cities, and also has a 5-day forecast. Threw in some icons + gradients to make it look less boring.

What it does
* Gets weather of your current location (if you give permission, ofc).
* Search by city name.
* Shows temp, condition, humidity, wind, etc.
* 5-day forecast (one entry per day).
* Fancy gradients + weather icons.
* Handles errors (like no internet, no GPS permission).

Tech stack
* React Native (Expo)
* Redux Toolkit
* Axios
* Expo Location (GPS)
* Expo Linear Gradient
* OpenWeatherMap API

Project structure (kinda clean)

src/
  components/      -> small reusable stuff
  navigation/      -> all navigation setup
  screens/         -> Home, Forecast, etc.
  services/        -> API calls
  store/           -> redux slices
  utils/           -> helpers
App.tsx

Setup
1. Clone this repo()
2. Install deps(npm install)
3. Install Expo CLI globally if you don’t have it:
(npm install -g expo-cli)
4. Get yourself an API key from OpenWeatherMap
export const OPEN_WEATHER_API_KEY = "your_api_key_here";

5. Run it: npm start


Some notes:

-If you don’t search any city, Forecast screen falls back to your current location.
-Forecast only shows 5 days (kept it simple).
-App language will auto-match your device language.

Future stuff I might add:
-Hourly forecast
-Push notifications for weather alerts
-Dark mode

Author
Made by Your Nishant Kumar Singh.







