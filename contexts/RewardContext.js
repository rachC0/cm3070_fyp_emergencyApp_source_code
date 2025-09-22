import { createContext, useContext, useState, useEffect } from "react";
import AsyncStorage from "@react-native-async-storage/async-storage";

const RewardContext = createContext();

export function RewardProvider({ children }) {
  const [rewards, setRewards] = useState([]);

  // Load rewards when app starts
  useEffect(() => {
    (async () => {
      try {
        const saved = await AsyncStorage.getItem("rewards");
        if (saved) {
          let parsed = JSON.parse(saved);

          // Auto-expire any past rewards
          const today = new Date();
          parsed = parsed.map((r) => {
            if (r.status === "active" && new Date(r.expiryDate) < today) {
              return { ...r, status: "expired" };
            }
            return r;
          });

          setRewards(parsed);
        }
      } catch (e) {
        console.log("Failed to load rewards:", e);
      }
    })();
  }, []);

  // Save rewards whenever they change
  useEffect(() => {
    (async () => {
      try {
        await AsyncStorage.setItem("rewards", JSON.stringify(rewards));
      } catch (e) {
        console.log("Failed to save rewards:", e);
      }
    })();
  }, [rewards]);

  // Add a new reward (always active at first)
  const addReward = (reward) => {
    setRewards((prev) => [...prev, reward]);
  };

  //Redeem / Expire manually (For testing)
  const updateRewardStatus = (id, newStatus) => {
    setRewards((prev) =>
      prev.map((r) => (r.id === id ? { ...r, status: newStatus } : r))
    );
  };

  return (
    <RewardContext.Provider value={{ rewards, addReward, updateRewardStatus }}>
      {children}
    </RewardContext.Provider>
  );
}

export function useRewards() {
  return useContext(RewardContext);
}
