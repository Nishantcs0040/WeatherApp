import { MaterialCommunityIcons } from "@expo/vector-icons";
import { StyleSheet, Text, View } from "react-native";

const WeatherCard = ({ temp, condition, humidity, windSpeed, location }) => {
    const getWeatherIcon = (condition) => {
        if (!condition) return "weather-partly-cloudy";
        switch (condition.toLowerCase()) {
            case "clear": return "weather-sunny";
            case "clouds": return "weather-cloudy";
            case "rain": return "weather-rainy";
            case "thunderstorm": return "weather-lightning";
            case "snow": return "weather-snowy";
            case "mist":
            case "fog": return "weather-fog";
            default: return "weather-partly-cloudy";
        }
    };

    return (
        <View style={styles.card}>
            <Text style={styles.location}>{location}</Text>
            <View style={styles.header}>
                <MaterialCommunityIcons
                    name={getWeatherIcon(condition)}
                    size={60}
                    color="#007AFF"
                />
                <Text style={styles.condition}>{condition}</Text>
            </View>

            <Text style={styles.temp}>{Math.round(temp)}°C</Text>
            <View style={styles.details}>
                <Text style={styles.detail}>💧 Humidity: {humidity}%</Text>
                <Text style={styles.detail}>🌬️ Wind: {windSpeed} m/s</Text>
            </View>
        </View>
    );
};

export default WeatherCard;

const styles = StyleSheet.create({
    card: {
        backgroundColor: "#fff",
        padding: 16,
        borderRadius: 16,
        shadowColor: "#000",
        shadowOpacity: 0.1,
        shadowRadius: 6,
        elevation: 4,
        marginVertical: 10,
        alignItems: "center",
    },
    header: {
        flexDirection: "row",
        alignItems: "center",
    },
    condition: {
        fontSize: 20,
        fontWeight: "600",
        marginLeft: 8,
        textTransform: "capitalize",
    },
    temp: {
        fontSize: 42,
        fontWeight: "bold",
        marginVertical: 10,
    },
    details: {
        marginTop: 10,
        alignItems: "center",
    },
    detail: {
        fontSize: 16,
        marginVertical: 2,
    },
    location: {
        fontSize: 24,
        fontWeight: "700",
        marginBottom: 8,
    },

});
