import { useState } from "react";
import { View, Text, StyleSheet, TouchableOpacity, FlatList } from "react-native";
import { LinearGradient } from "expo-linear-gradient";
import GradientHeader from "../components/gradientHeader";
import { useRewards } from "../contexts/RewardContext";

export default function RewardWallet() {
  const { rewards, updateRewardStatus } = useRewards(); //use updateRewardStatus

  // Tabs: active | redeemed | expired
  const [tab, setTab] = useState("active");

  // Filter rewards by selected tab
  const filteredRewards = rewards.filter((r) => r.status === tab);

  return (
    <View style={{ flex: 1 }}>
      <GradientHeader title="Rewards" colors={["#10b981", "#0d9488"]} />

      <LinearGradient colors={["#10b981", "#0d9488"]} style={styles.container}>
        {/* Tabs */}
        <View style={styles.tabContainer}>
          {["active", "redeemed", "expired"].map((t) => (
            <TouchableOpacity
              key={t}
              style={[styles.tab, tab === t && styles.activeTab]}
              onPress={() => setTab(t)}
            >
              <Text style={[styles.tabText, tab === t && styles.activeTabText]}>
                {t.charAt(0).toUpperCase() + t.slice(1)}
              </Text>
            </TouchableOpacity>
          ))}
        </View>

        {/* Section Title */}
        <Text style={styles.cardTitle}>
          {tab === "active"
            ? "🎁 Active Rewards:"
            : tab === "redeemed"
            ? "✅ Redeemed Rewards:"
            : "⌛ Expired Rewards:"}
        </Text>

        {/* Rewards List */}
        {filteredRewards.length > 0 ? (
          <FlatList
            data={filteredRewards}
            keyExtractor={(item) => item.id.toString()}
            renderItem={({ item }) => (
              <View style={styles.card}>
                <Text style={styles.rewardName}>{item.name}</Text>
                <Text style={styles.rewardCode}>Code: {item.code}</Text>
                <Text style={styles.rewardExpiry}>Expiry: {item.expiryDate}</Text>

                {/* ✅ Only show buttons if in active tab */}
                {tab === "active" && (
                  <View style={{ flexDirection: "row", marginTop: 8 }}>
                    <TouchableOpacity
                      style={[styles.actionButton, { backgroundColor: "#16a34a" }]}
                      onPress={() => updateRewardStatus(item.id, "redeemed")}
                    >
                      <Text style={styles.actionText}>Redeem</Text>
                    </TouchableOpacity>
                  </View>
                )}
              </View>
            )}
          />
        ) : (
          <Text style={styles.emptyText}>
            {tab === "active"
              ? "No active rewards yet. Take a quiz to earn some!"
              : tab === "redeemed"
              ? "No redeemed rewards."
              : "No expired rewards."}
          </Text>
        )}
      </LinearGradient>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
  },
  tabContainer: {
    flexDirection: "row",
    justifyContent: "space-around",
    marginBottom: 16,
    backgroundColor: "rgba(255,255,255,0.2)",
    borderRadius: 8,
    padding: 4,
  },
  tab: {
    flex: 1,
    paddingVertical: 10,
    borderRadius: 6,
    alignItems: "center",
  },
  activeTab: {
    backgroundColor: "#fff",
  },
  tabText: {
    fontSize: 14,
    fontWeight: "600",
    color: "#f1f5f9",
  },
  activeTabText: {
    color: "#0d9488",
  },
  card: {
    backgroundColor: "#ffffff",
    padding: 16,
    marginVertical: 8,
    borderRadius: 12,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.08,
    shadowRadius: 4,
    elevation: 2,
  },
  rewardName: {
    fontSize: 16,
    fontWeight: "700",
    color: "#1e293b",
    marginBottom: 4,
  },
  rewardCode: {
    fontSize: 14,
    color: "#374151",
  },
  rewardExpiry: {
    fontSize: 12,
    color: "#6b7280",
    marginTop: 4,
  },
  cardTitle: {
    fontSize: 16,
    fontWeight: "700",
    color: "white",
    marginBottom: 6,
  },
  emptyText: {
    fontSize: 14,
    color: "white",
    marginTop: 12,
    textAlign: "center",
  },
  actionButton: {
    flex: 1,
    paddingVertical: 8,
    marginHorizontal: 4,
    borderRadius: 6,
    alignItems: "center",
  },
  actionText: {
    color: "white",
    fontWeight: "600",
  },
});
