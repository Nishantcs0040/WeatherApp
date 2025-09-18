import { useEffect, useState } from "react";
import {
  ActivityIndicator,
  FlatList,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";
import { useDispatch, useSelector } from "react-redux";
import WeatherCard from "../components/WeatherCard";
import { getCitySuggestions } from "../services/weatherService";
import { fetchWeather, setCity } from "../store/weatherSlice";

const HomeScreen = () => {
  const dispatch = useDispatch();
  const { data: weather, loading, error } = useSelector((state) => state.weather);

  const [city, setCityInput] = useState("");
  const [suggestions, setSuggestions] = useState([]);

  useEffect(() => {
    dispatch(fetchWeather()); 
  }, [dispatch]);

  const handleChangeText = async (text) => {
    setCityInput(text);
    if (text.length > 2) {
      const results = await getCitySuggestions(text);
      setSuggestions(results);
    } else {
      setSuggestions([]);
    }
  };

  const handleSelectCity = (item) => {
    const cityName = `${item.name}${item.state ? ", " + item.state : ""}, ${item.country}`;
    setCityInput(cityName);
    setSuggestions([]);
    dispatch(setCity(cityName));      
    dispatch(fetchWeather(item.name));
  };

  const handleSearch = () => {
    if (city.trim()) {
      dispatch(setCity(city));       
      dispatch(fetchWeather(city));  
      setSuggestions([]);
    }
  };

  return (
    <View style={styles.container}>
      <View style={styles.searchContainer}>
        <TextInput
          style={styles.input}
          placeholder="Search city..."
          value={city}
          onChangeText={handleChangeText}
        />
        <TouchableOpacity style={styles.searchBtn} onPress={handleSearch}>
          <Text style={styles.searchText}>Go</Text>
        </TouchableOpacity>
      </View>

      {suggestions.length > 0 && (
        <FlatList
          style={styles.dropdown}
          data={suggestions}
          keyExtractor={(item, index) => index.toString()}
          renderItem={({ item }) => (
            <TouchableOpacity
              style={styles.suggestionItem}
              onPress={() => handleSelectCity(item)}
            >
              <Text>{`${item.name}${item.state ? ", " + item.state : ""}, ${item.country}`}</Text>
            </TouchableOpacity>
          )}
        />
      )}

      {loading && <ActivityIndicator size="large" color="blue" />}
      {error && <Text style={styles.errorText}>{error}</Text>}

      {weather && (
        <>
          <WeatherCard
            location={weather.name}
            temp={weather.main.temp}
            condition={weather.weather[0].main}
            humidity={weather.main.humidity}
            windSpeed={weather.wind.speed}
          />
          <TouchableOpacity
            style={styles.button}
            onPress={() => dispatch(fetchWeather())}
          >
            <Text style={styles.buttonText}>Refresh (GPS)</Text>
          </TouchableOpacity>
        </>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#f2f2f2", padding: 20 },
  searchContainer: { flexDirection: "row", marginBottom: 8 },
  input: {
    flex: 1,
    borderWidth: 1,
    borderColor: "#ccc",
    borderRadius: 12,
    paddingHorizontal: 12,
    paddingVertical: 8,
    backgroundColor: "#fff",
  },
  searchBtn: {
    marginLeft: 8,
    backgroundColor: "#007AFF",
    paddingHorizontal: 16,
    justifyContent: "center",
    borderRadius: 12,
  },
  searchText: { color: "#fff", fontWeight: "600" },
  dropdown: {
    backgroundColor: "#fff",
    borderRadius: 8,
    borderWidth: 1,
    borderColor: "#ccc",
    maxHeight: 200,
    marginBottom: 10,
  },
  suggestionItem: {
    padding: 12,
    borderBottomWidth: 1,
    borderBottomColor: "#eee",
  },
  errorText: {
    color: "red",
    fontSize: 16,
    marginBottom: 10,
    textAlign: "center",
  },
  button: {
    backgroundColor: "#007AFF",
    paddingVertical: 12,
    paddingHorizontal: 24,
    borderRadius: 12,
    marginTop: 16,
    alignItems: "center",
  },
  buttonText: { color: "#fff", fontSize: 16, fontWeight: "600" },
});

export default HomeScreen;
