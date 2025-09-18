import { useEffect, useState } from "react";
import {
  ActivityIndicator,
  FlatList,
  StyleSheet,
  Text,
  View,
  Dimensions,
} from "react-native";
import { useSelector } from "react-redux";
import * as Location from "expo-location";
import { Ionicons } from "@expo/vector-icons";
import { LinearGradient } from "expo-linear-gradient";
import { getForecastByCity, getForecastByCoords } from "../services/weatherService";

const { width } = Dimensions.get("window");

const ForecastScreen = () => {
  const selectedCity = useSelector((state) => state.weather.city);
  const [forecast, setForecast] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  useEffect(() => {
    if (selectedCity) {
      fetchForecastByCity(selectedCity);
    } else {
      fetchForecastByLocation();
    }
  }, [selectedCity]);

  const fetchForecastByCity = async (city) => {
    try {
      setLoading(true);
      setError(null);
      const data = await getForecastByCity(city);
      setForecast(processForecast(data));
    } catch (err) {
      setError(err.message || "Failed to load forecast");
    } finally {
      setLoading(false);
    }
  };

  const fetchForecastByLocation = async () => {
    try {
      setLoading(true);
      setError(null);
      const { status } = await Location.requestForegroundPermissionsAsync();
      if (status !== "granted") {
        throw new Error("Location permission denied");
      }
      const loc = await Location.getCurrentPositionAsync({});
      const data = await getForecastByCoords(loc.coords.latitude, loc.coords.longitude);
      setForecast(processForecast(data));
    } catch (err) {
      setError(err.message || "Failed to load forecast");
    } finally {
      setLoading(false);
    }
  };

  const processForecast = (data) => {
    const daily = [];
    const seenDates = new Set();
    data.list.forEach((item) => {
      const date = item.dt_txt.split(" ")[0];
      if (!seenDates.has(date)) {
        daily.push(item);
        seenDates.add(date);
      }
    });
    return { city: data.city, list: daily.slice(0, 5) };
  };

  const getWeatherIcon = (condition) => {
    switch (condition) {
      case "Clear":
        return <Ionicons name="sunny" size={50} color="#FFD93D" />;
      case "Clouds":
        return <Ionicons name="cloud" size={50} color="#B0BEC5" />;
      case "Rain":
        return <Ionicons name="rainy" size={50} color="#4FC3F7" />;
      case "Snow":
        return <Ionicons name="snow" size={50} color="#81D4FA" />;
      case "Thunderstorm":
        return <Ionicons name="thunderstorm" size={50} color="#FF7043" />;
      case "Drizzle":
        return <Ionicons name="cloud-drizzle" size={50} color="#64B5F6" />;
      case "Mist":
      case "Fog":
      case "Haze":
        return <Ionicons name="cloudy" size={50} color="#90A4AE" />;
      default:
        return <Ionicons name="partly-sunny" size={50} color="#FFD93D" />;
    }
  };

  if (loading) return <ActivityIndicator size="large" style={{ flex: 1 }} />;
  if (error) return <Text style={styles.error}>{error}</Text>;

  return (
    <LinearGradient colors={["#89f7fe", "#66a6ff"]} style={styles.container}>
      {forecast ? (
        <>
          <Text style={styles.title}>
            5-Day Forecast • {forecast.city.name}
          </Text>
          <FlatList
            data={forecast.list}
            keyExtractor={(item, index) => index.toString()}
            numColumns={2}
            columnWrapperStyle={{ justifyContent: "space-between" }}
            renderItem={({ item }) => (
              <LinearGradient
                colors={["rgba(255,255,255,0.3)", "rgba(255,255,255,0.1)"]}
                style={styles.card}
              >
                <Text style={styles.date}>
                  {item.dt_txt.split(" ")[0]}
                </Text>
                {getWeatherIcon(item.weather[0].main)}
                <Text style={styles.temp}>
                  {Math.round(item.main.temp)} °C
                </Text>
                <Text style={styles.condition}>
                  {item.weather[0].main}
                </Text>
              </LinearGradient>
            )}
          />
        </>
      ) : (
        <Text style={styles.noData}>No forecast yet</Text>
      )}
    </LinearGradient>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, padding: 16 },
  title: {
    fontSize: 22,
    fontWeight: "700",
    color: "#fff",
    marginBottom: 16,
    textAlign: "center",
  },
  card: {
    width: width / 2 - 24,
    padding: 16,
    borderRadius: 20,
    marginBottom: 16,
    paddingTop:25,
    alignItems: "center",
    backdropFilter: "blur(10px)",
    shadowColor: "#000",
    shadowOpacity: 0.2,
    shadowRadius: 8,
    elevation: 5,
  },
  date: { fontSize: 14, color: "#fff", marginBottom: 8 },
  temp: { fontSize: 22, fontWeight: "800", color: "#fff", marginTop: 8 },
  condition: { fontSize: 16, color: "#eee", marginTop: 4 },
  error: { color: "red", fontSize: 16, textAlign: "center", marginTop: 20 },
  noData: { fontSize: 16, textAlign: "center", marginTop: 20, color: "#fff" },
});

export default ForecastScreen;
