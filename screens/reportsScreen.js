import { useEffect, useState } from "react";
import { View, Text, ActivityIndicator, ScrollView, StyleSheet, TouchableOpacity } from "react-native";
import { LinearGradient } from "expo-linear-gradient";
import GradientHeader from "../components/gradientHeader";
import { fetchPSI, fetchWeatherWarnings, fetchEarthquakes } from "../services/api";
import * as Location from "expo-location";
import DropDownPicker from "react-native-dropdown-picker";

// Turf helpers
import booleanPointInPolygon from "@turf/boolean-point-in-polygon";
import { point } from "@turf/helpers";

// Import bundled GeoJSON
import planningAreas from "../assets/planning_area.json";

function getPSIStatus(value) {
  if (value <= 50) return { label: "Good", color: "#22c55e" };
  if (value <= 100) return { label: "Moderate", color: "#eab308" };
  if (value <= 200) return { label: "Unhealthy", color: "#f97316" };
  return { label: "Very Unhealthy", color: "#dc2626" };
}

function getWeatherStatus(forecast) {
  const lower = forecast.toLowerCase();
  if (lower.includes("heavy") || lower.includes("thunder") || lower.includes("showers")) {
    return { label: "Rain Risk", color: "#f97316" };
  }
  return { label: "Safe", color: "#22c55e" };
}

function getQuakeStatus(mag) {
  if (mag >= 6.0) return { label: "Strong", color: "#dc2626" };
  if (mag >= 4.5) return { label: "Moderate", color: "#f97316" };
  return { label: "Minor", color: "#22c55e" };
}

// Match user location to planning area
function findPlanningArea(lat, lon) {
  const userPoint = point([lon, lat]);
  for (const feature of planningAreas.features) {
    if (booleanPointInPolygon(userPoint, feature)) {
      return feature.properties.Name || feature.properties.PLN_AREA_N;
    }
  }
  return null;
}

export default function ReportsScreen({ navigation, route }) {
  const [loading, setLoading] = useState(true);
  const [psi, setPsi] = useState(null);
  const [forecasts, setForecasts] = useState([]);
  const [earthquakes, setEarthquakes] = useState([]);
  const [userForecast, setUserForecast] = useState(null);
  const [selectedRegion, setSelectedRegion] = useState(null);
  const [regionForecast, setRegionForecast] = useState(null);
  const [open, setOpen] = useState(false);
  const [items, setItems] = useState([]);

  useEffect(() => {
    (async () => {
      setLoading(true);
      const [psiData, forecastData, quakes] = await Promise.all([
        fetchPSI(),
        fetchWeatherWarnings(),
        fetchEarthquakes(),
      ]);
      setPsi(psiData);
      setForecasts(forecastData);
      setEarthquakes(quakes);

      // Detect user location → planning area
      const { status } = await Location.requestForegroundPermissionsAsync();
      if (status === "granted") {
        try {
          const loc = await Location.getCurrentPositionAsync({});
          const paName = findPlanningArea(loc.coords.latitude, loc.coords.longitude);
          if (paName) {
            const match = forecastData.find(
              (f) => f.area.toLowerCase() === paName.toLowerCase()
            );
            setUserForecast(match || { area: paName, forecast: "No forecast found" });
          } else {
            setUserForecast({ area: "Unknown Area", forecast: "No forecast available" });
          }
        } catch (e) {
          console.log("Location error:", e);
          setUserForecast({ area: "Location unavailable", forecast: "N/A" });
        }
      }
      setLoading(false);
    })();
  }, []);

  useEffect(() => {
    if (!selectedRegion || forecasts.length === 0) return;
    const found = forecasts.find(
      (f) => f.area.toLowerCase() === selectedRegion.toLowerCase()
    );
    setRegionForecast(found || { area: selectedRegion, forecast: "No forecast found" });
  }, [selectedRegion, forecasts]);

  // when forecasts load
  useEffect(() => {
    if (forecasts.length > 0) {
      setItems(forecasts.map(f => ({ label: f.area, value: f.area })));
    }
  }, [forecasts]);

  if (loading) {
    return (
      <View style={styles.center}>
        <ActivityIndicator size="large" color="#2563eb" />
        <Text>Loading environment reports…</Text>
      </View>
    );
  }

  return (
    <View style={{ flex: 1 }}>
      <GradientHeader title="Environment Reports" colors={["#0ea5e9", "#1e3a8a"]} />

      <LinearGradient colors={["#e0f2fe", "#f8fafc"]} style={styles.container}>
        <ScrollView contentContainerStyle={{ paddingBottom: 30 }}>
          <TouchableOpacity style={styles.mapBtnWrapper} onPress={() => navigation.navigate("AIHazardMap", { psiData: psi, quakes: earthquakes,})}>
            <LinearGradient colors={["#ef4444", "#b91c1c"]} style={styles.mapBtn}>
              <Text style={styles.mapBtnText}>🌍 View Hazard Map</Text>
            </LinearGradient>
          </TouchableOpacity>
          {/* PSI Section */}
          <View style={[styles.card, { zIndex: 1 }]}>
            <Text style={styles.cardTitle}>Haze (PSI)</Text>
            {psi ? (
              Object.entries(psi).map(([region, value]) => {
                const status = getPSIStatus(value);
                return (
                  <View key={region} style={styles.rowBetween}>
                    <Text style={styles.cardText}>
                      {region.toUpperCase()}: {value}
                    </Text>
                    <Text style={[styles.badge, { backgroundColor: status.color }]}>
                      {status.label}
                    </Text>
                  </View>
                );
              })
            ) : (
              <Text style={styles.cardText}>No data available</Text>
            )}
          </View>

          {/* Weather Section */}
          <View style={[styles.card, { zIndex: 5000 }]}>
            <Text style={styles.cardTitle}>Weather (2hr Forecast)</Text>

            {userForecast && !selectedRegion && (
              <View style={styles.rowBetween}>
                <Text style={styles.cardText}>
                  📍 Current Area ({userForecast.area}): {userForecast.forecast}
                </Text>
                <Text
                  style={[
                    styles.badge,
                    { backgroundColor: getWeatherStatus(userForecast.forecast).color },
                  ]}
                >
                  {getWeatherStatus(userForecast.forecast).label}
                </Text>
              </View>
            )}

            {/* Region Picker */}
            <View style={{ marginTop: 12, zIndex: 2000, elevation: 2000, position: "relative" }}>
              <Text style={{ marginBottom: 6, fontWeight: "600" }}>
                Check another region:
              </Text>
              <DropDownPicker
                open={open}
                value={selectedRegion}
                items={items}
                setOpen={setOpen}
                setValue={setSelectedRegion}
                setItems={setItems}
                placeholder="Select a region..."
                style={{
                  borderColor: "#ccc",
                  borderRadius: 8,
                }}
                dropDownContainerStyle={{
                  borderColor: "#ccc",
                  borderRadius: 8,
                }}
              />
            </View>

            {regionForecast && (
              <>
                <View style={styles.rowBetween}>
                  <Text style={styles.cardText}>
                    {regionForecast.area}: {regionForecast.forecast}
                  </Text>
                  <Text
                    style={[
                      styles.badge,
                      { backgroundColor: getWeatherStatus(regionForecast.forecast).color },
                    ]}
                  >
                    {getWeatherStatus(regionForecast.forecast).label}
                  </Text>
                </View>
                <TouchableOpacity
                  style={styles.backBtnWrapper}
                  onPress={() => {
                    setSelectedRegion(null);
                    setRegionForecast(null); //Clear region result text
                  }}
                >
                  <LinearGradient
                    colors={["#3b82f6", "#1e40af"]}
                    style={styles.backBtn}
                  >
                    <Text style={styles.backBtnText}>Back to My Location</Text>
                  </LinearGradient>
                </TouchableOpacity>
              </>
            )}
          </View>

          {/* Earthquakes */}
          <View style={[styles.card, { zIndex: 1 }]}>
            <Text style={styles.cardTitle}>Recent Earthquakes (SE Asia)</Text>
            {earthquakes.length > 0 ? (
              earthquakes.map((q, i) => {
                const status = getQuakeStatus(q.mag);
                return (
                  <View key={i} style={styles.quakeCard}>
                    <View style={{ flex: 1 }}>
                      <Text style={styles.quakePlace}>🌍 {q.place}</Text>
                      <Text style={styles.quakeMagnitude}>Magnitude {q.mag}</Text>
                      <Text style={styles.quakeTime}>{q.time}</Text>
                    </View>
                    <View style={styles.quakeBadgeWrapper}>
                      <Text style={[styles.badge, { backgroundColor: status.color }]}>
                        {status.label} Earthquake
                      </Text>
                    </View>
                  </View>
                );
              })
            ) : (
              <Text style={styles.cardText}>No recent quakes</Text>
            )}
          </View>
        </ScrollView>
      </LinearGradient>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 16 },
  center: { flex: 1, justifyContent: "center", alignItems: "center" },
  card: {
    backgroundColor: "#fff",
    padding: 16,
    marginBottom: 16,
    borderRadius: 12,
    shadowColor: "#000",
    shadowOpacity: 0.1,
    shadowRadius: 6,
    shadowOffset: { width: 0, height: 3 },
  },
  cardTitle: {
    fontSize: 18,
    fontWeight: "700",
    marginBottom: 8,
    color: "#1e293b",
  },
  cardText: {
    fontSize: 14,
    color: "#374151",
    marginBottom: 4,
    flex: 1,
  },
  rowBetween: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginBottom: 6,
  },
  badge: {
    color: "#fff",
    fontWeight: "700",
    fontSize: 12,
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 8,
    overflow: "hidden",
  },
  backBtnWrapper: {
    marginTop: 12,
    borderRadius: 10,
    overflow: "hidden",
  },
  backBtn: {
    paddingVertical: 12,
    alignItems: "center",
    borderRadius: 10,
  },
  backBtnText: {
    color: "#fff",
    fontWeight: "700",
    fontSize: 15,
  },
  quakeCard: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingVertical: 8,
    borderBottomWidth: 1,
    borderBottomColor: "#e5e7eb",
  },
  quakeMagnitude: {
    fontSize: 16,
    fontWeight: "700",
    color: "#111827",
  },
  quakePlace: {
    fontSize: 14,
    color: "#374151",
  },
  quakeTime: {
    fontSize: 12,
    color: "#6b7280",
    marginTop: 2,
  },
  quakeBadgeWrapper: {
    marginLeft: 12,
  },
  mapBtnWrapper: {
    marginTop: 20,
    borderRadius: 10,
    overflow: "hidden",
  },
  mapBtn: {
    paddingVertical: 14,
    alignItems: "center",
    borderRadius: 10,
  },
  mapBtnText: {
    color: "#fff",
    fontWeight: "700",
    fontSize: 16,
  },
});
