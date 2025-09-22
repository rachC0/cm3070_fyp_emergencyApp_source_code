import { useState, useEffect } from 'react';
import { View, Text, TouchableOpacity, StyleSheet, ScrollView } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import GradientHeader from '../components/gradientHeader';
import AsyncStorage from "@react-native-async-storage/async-storage";

export default function ChecklistScreen() {
  const items = [
    '🩹 First Aid Kit (bandages, antiseptic, medication)',
    '🔦 Flashlight & Extra Batteries',
    '📱 Fully Charged Power Bank',
    '💧 Bottled Water (at least 1L per person)',
    '🥫 Non-Perishable Food (canned food, energy bars)',
    '📻 Battery-Powered or Hand-Crank Radio',
    '🧥 Warm Clothing or Blanket',
    '🧼 Hygiene Supplies (wet wipes, sanitizer, masks)',
    '🗺️ Map & Emergency Contact List',
    '💵 Small Amount of Cash',
    '🔑 Spare Keys (home, vehicle)',
    '⚡ Multi-tool or Swiss Army Knife',
  ];

  const [checked, setChecked] = useState([]);

  // Load saved checklist
  useEffect(() => {
    const loadChecklist = async () => {
      try {
        const saved = await AsyncStorage.getItem("survivalChecklist");
        if (saved) {
          setChecked(JSON.parse(saved));
        }
      } catch (e) {
        console.log("Error loading checklist", e);
      }
    };
    loadChecklist();
  }, []);

  // Save checklist on change
  useEffect(() => {
    const saveChecklist = async () => {
      try {
        await AsyncStorage.setItem("survivalChecklist", JSON.stringify(checked));
      } catch (e) {
        console.log("Error saving checklist", e);
      }
    };
    saveChecklist();
  }, [checked]);

  const toggleItem = (item) => {
    setChecked((prev) =>
      prev.includes(item) ? prev.filter((i) => i !== item) : [...prev, item]
    );
  };

  const resetChecklist = async () => {
    setChecked([]);
    try {
      await AsyncStorage.removeItem("survivalChecklist");
    } catch (e) {
      console.log("Error resetting checklist", e);
    }
  };

  return (
    <View style={{ flex: 1 }}>
      <GradientHeader title="Checklist" colors={['#334155', '#0ea5e9']} />
      <LinearGradient colors={['#334155', '#0ea5e9']} style={styles.container}>
        <ScrollView>
          <Text style={styles.cardTitle}>
            Checklist Progress: {checked.length}/{items.length}
          </Text>

          {items.map((item) => {
            const done = checked.includes(item);
            return (
              <TouchableOpacity
                key={item}
                onPress={() => toggleItem(item)}
                style={[styles.checklistItem, done && styles.checklistItemDone]}
              >
                <Text style={[styles.cardText, done && styles.cardTextDone]}>{item}</Text>
              </TouchableOpacity>
            );
          })}

          {/* Reset Button */}
          <TouchableOpacity style={styles.resetBtn} onPress={resetChecklist}>
            <Text style={styles.resetBtnText}>Reset Checklist</Text>
          </TouchableOpacity>
        </ScrollView>
      </LinearGradient>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
  },
  cardTitle: {
    fontSize: 16,
    fontWeight: '700',
    color: 'white',
    marginBottom: 12,
  },
  cardText: {
    fontSize: 14,
    color: '#374151',
  },
  cardTextDone: {
    textDecorationLine: 'line-through',
    color: '#065f46',
  },
  checklistItem: {
    paddingVertical: 12,
    paddingHorizontal: 16,
    marginVertical: 6,
    backgroundColor: '#e0f2fe',
    borderRadius: 10,
  },
  checklistItemDone: {
    backgroundColor: '#d1fae5',
  },
  resetBtn: {
    marginTop: 20,
    backgroundColor: '#dc2626',
    paddingVertical: 12,
    borderRadius: 10,
    alignItems: 'center',
  },
  resetBtnText: {
    color: '#fff',
    fontWeight: '700',
    fontSize: 15,
  },
});
