import { useState, useEffect } from "react";
import { View, Text, StyleSheet, TouchableOpacity, Platform } from "react-native";
import { LinearGradient } from "expo-linear-gradient";
import GradientHeader from "../components/gradientHeader";
// import MapView, { Marker } from "react-native-maps";
import * as Location from "expo-location";
import { getDistance } from "geolib";
import { useRoute } from "@react-navigation/native";


let MapView, Marker;

if (Platform.OS !== "web") {
  const Maps = require("react-native-maps");
  MapView = Maps.default;
  Marker = Maps.Marker;
}

export default function AIHazardMap() {
  
  
  const route = useRoute();
  const { psiData = {}, quakes = [] } = route.params || {};

  const [region, setRegion] = useState(null);
  const [aiInsight, setAiInsight] = useState("Loading AI insights…");
  const [satellite, setSatellite] = useState(false);

  useEffect(() => {
    (async () => {
      try {
        const { status } = await Location.requestForegroundPermissionsAsync();
        if (status !== "granted") {
          setAiInsight("⚠️ Location permission denied.");
          return;
        }

        const loc = await Location.getCurrentPositionAsync({});
        setRegion({
          latitude: loc.coords.latitude,
          longitude: loc.coords.longitude,
          latitudeDelta: 0.1,
          longitudeDelta: 0.1,
        });

        // --- AI Insight ---
        let insight = "";

        if (psiData?.national > 100) {
          insight += "⚠️ PSI levels are unhealthy. ";
        } else {
          insight += "✅ Air quality is safe. ";
        }

        const nearbyQuake = quakes.find(
          (q) =>
            q.lat != null &&
            q.lon != null &&
            getDistance(
              { latitude: loc.coords.latitude, longitude: loc.coords.longitude },
              { latitude: q.lat, longitude: q.lon }
            ) < 500000
        );

        if (nearbyQuake) {
          insight += `⚠️ Recent earthquake detected near ${nearbyQuake.place}.`;
        }

        setAiInsight(insight || "✅ No immediate hazards detected.");
      } catch (err) {
        console.error("AI insight error:", err);
        setAiInsight("⚠️ Failed to load hazard insights.");
      }
    })();
  }, []);

  return (
    <View style={{ flex: 1 }}>
      <GradientHeader title="AI Hazard Map" colors={["#22d3ee", "#0e7490"]} />

      {Platform.OS === "web" ? (
        <View style={styles.webFallback}>
          <Text style={styles.webText}>🌍 Map only available on iOS/Android</Text>
        </View>
      ) : (
        region && (
          <MapView
            style={{ flex: 1 }}
            initialRegion={region}
            mapType={satellite ? "satellite" : "standard"}
          >
            {/* User Location */}
            {region?.latitude != null && region?.longitude != null && (
              <Marker
                coordinate={{
                  latitude: region.latitude,
                  longitude: region.longitude,
                }}
                title="You are here"
                pinColor="blue"
              />
            )}

            {/* Quake markers (skip if lat/lon missing) */}
            {Array.isArray(quakes) &&
              quakes.map((q, i) =>
                q.lat != null && q.lon != null ? (
                  <Marker
                    key={`quake-${i}`}
                    coordinate={{ latitude: q.lat, longitude: q.lon }}
                    title={`M${q.mag} Quake`}
                    description={q.place || "No location info"}
                    pinColor={q.mag >= 5 ? "red" : "orange"}
                  />
                ) : null
              )}

            {/* PSI markers (only if region defined) */}
            {psiData &&
              region?.latitude != null &&
              region?.longitude != null &&
              Object.entries(psiData).map(([area, value], i) => (
                <Marker
                  key={`psi-${i}`}
                  coordinate={{
                    latitude: region.latitude + (Math.random() * 0.05),
                    longitude: region.longitude + (Math.random() * 0.05),
                  }}
                  title={`PSI in ${area}`}
                  description={`Value: ${value}`}
                  pinColor={value > 100 ? "red" : value > 50 ? "orange" : "green"}
                />
              ))}
          </MapView>
        )
      )}

      {/* AI Insight Bar */}
      <LinearGradient colors={["#0f172a", "#1e293b"]} style={styles.insightBar}>
        <Text style={styles.insightText}>{aiInsight}</Text>
        <TouchableOpacity
          style={styles.toggleBtn}
          onPress={() => setSatellite((s) => !s)}
        >
          <Text style={styles.toggleText}>
            {satellite ? "🌍 Standard View" : "🛰 Satellite View"}
          </Text>
        </TouchableOpacity>
      </LinearGradient>
    </View>
  );
}

const styles = StyleSheet.create({
  insightBar: {
    padding: 12,
    position: "absolute",
    bottom: 0,
    width: "100%",
    borderTopLeftRadius: 12,
    borderTopRightRadius: 12,
  },
  insightText: {
    color: "#fff",
    fontWeight: "600",
    marginBottom: 6,
  },
  toggleBtn: {
    backgroundColor: "#3b82f6",
    padding: 10,
    borderRadius: 8,
    alignItems: "center",
  },
  toggleText: { 
    color: "#fff", 
    fontWeight: "600", 
  },
});
