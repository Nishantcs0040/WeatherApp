import axios from "axios";
import * as Location from "expo-location";
import { API_KEY, BASE_URL } from "../utils/constants";


export const getWeatherByLocation = async () => {
  try {
    let { status } = await Location.requestForegroundPermissionsAsync();
    if (status !== "granted") {
      throw new Error("Location permission denied by user");
    }

    let location = await Location.getCurrentPositionAsync({});
    const { latitude, longitude } = location.coords;

    const response = await axios.get(`${BASE_URL}/weather`, {
      params: {
        lat: latitude,
        lon: longitude,
        units: "metric",
        appid: API_KEY,
      },
    });

    return response.data;
  } catch (error) {
    handleError(error);
  }
};


export const getForecastByCoords = async (lat, lon) => {
  const res = await axios.get(`${BASE_URL}/forecast`, {
    params: { lat, lon, units: "metric", appid: API_KEY },
  });
  return res.data;
};

export const getCitySuggestions = async (query) => {
  if (!query) return [];
  try {
    const response = await axios.get(
      `https://api.openweathermap.org/geo/1.0/direct`,
      {
        params: {
          q: query,
          limit: 5,
          appid: API_KEY,
        },
      }
    );
    return response.data;
  } catch (error) {
    return [];
  }
};

export const getWeatherByCity = async (city) => {
  try {
    if (!city) throw new Error("City name is required");

    const geoRes = await axios.get(
      `https://api.openweathermap.org/geo/1.0/direct`,
      {
        params: { q: city, limit: 1, appid: API_KEY },
      }
    );

    if (!geoRes.data.length) {
      throw new Error("Location not foun");
    }

    const { lat, lon } = geoRes.data[0];

    const response = await axios.get(`${BASE_URL}/weather`, {
      params: { lat, lon, units: "metric", appid: API_KEY },
    });

    return response.data;
  } catch (error) {
    handleError(error);
  }
};

export const getForecastByCity = async (city) => {
  try {
    if (!city) throw new Error("City name is required");

    const geoRes = await axios.get(
      `https://api.openweathermap.org/geo/1.0/direct`,
      {
        params: { q: city, limit: 1, appid: API_KEY },
      }
    );

    if (!geoRes.data.length) {
      throw new Error("User Location not found");
    }

    const { lat, lon } = geoRes.data[0];

    const response = await axios.get(`${BASE_URL}/forecast`, {
      params: { lat, lon, units: "metric", appid: API_KEY },
    });

    return response.data;
  } catch (error) {
    handleError(error);
  }
};

const handleError = (error) => {
  if (error.response) {
    throw new Error(`API Error: ${error.response.data.message}`);
  } else if (error.request) {
    throw new Error("Network Error, please check your internet.");
  } else {
    throw new Error(error.message);
  }
};
