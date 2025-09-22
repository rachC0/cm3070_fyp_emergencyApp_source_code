import { LinearGradient } from 'expo-linear-gradient';
import GradientHeader from '../components/gradientHeader';
import { useState, useEffect } from 'react';
import { View, Text, TouchableOpacity, StyleSheet, Platform, Alert, Linking, ScrollView, SafeAreaView } from 'react-native';
import * as Location from 'expo-location';
import * as Notifications from 'expo-notifications';
import { getDistance } from 'geolib';
import { Ionicons, MaterialIcons } from '@expo/vector-icons';

/** === CONFIGURE ZONES === */
const dangerZone = {
  latitude: 37.7749,
  longitude: -122.4194,
  radius: 500,
};
const NEAR_BUFFER_METERS = 200;

const getZoneStatus = (coords) => {
  const distance = getDistance(
    { latitude: coords.latitude, longitude: coords.longitude },
    { latitude: dangerZone.latitude, longitude: dangerZone.longitude }
  );
  if (distance <= dangerZone.radius) return { status: 'inside', distance };
  if (distance <= dangerZone.radius + NEAR_BUFFER_METERS) return { status: 'near', distance };
  return { status: 'safe', distance };
};

Notifications.setNotificationHandler({
  handleNotification: async () => ({
    shouldShowAlert: true,
    shouldPlaySound: true,
    shouldSetBadge: false,
  }),
});

async function ensureNotificationPermissions() {
  const { status } = await Notifications.requestPermissionsAsync();
  if (status !== 'granted') {
    Alert.alert('Notification permission not granted');
    return false;
  }
  if (Platform.OS === 'android') {
    await Notifications.setNotificationChannelAsync('default', {
      name: 'default',
      importance: Notifications.AndroidImportance.HIGH,
      sound: true,
    });
  }
  return true;
}

export default function HomeScreen({ navigation }) {
  const [location, setLocation] = useState(null);

  useEffect(() => {
    (async () => {
      const notifOk = await ensureNotificationPermissions();
      if (!notifOk) return;

      const { status } = await Location.requestForegroundPermissionsAsync();
      if (status !== 'granted') {
        Alert.alert('Permission denied', 'Location permission is required');
        return;
      }

      try {
        const loc = await Location.getCurrentPositionAsync({
          accuracy: Location.Accuracy.Balanced,
        });
        setLocation(loc.coords);

        const { status: zoneStatus } = getZoneStatus(loc.coords);
        let title, body;
        if (zoneStatus === 'inside') {
          title = '⚠️ Danger Zone Alert';
          body = 'You have entered a danger zone!';
        } else if (zoneStatus === 'near') {
          title = '⚠️ Near Danger Zone';
          body = 'You are near a danger zone. Stay alert.';
        } else {
          title = '✅ All Clear';
          body = 'You are currently in a safe area.';
        }

        await Notifications.scheduleNotificationAsync({
          content: { title, body },
          trigger: null,
        });
      } catch (e) {
        console.log('Location error:', e);
      }
    })();
  }, []);

  const guides = [
    {
      title: 'SCDF Emergency Preparedness',
      desc: 'Official SCDF guide for disaster readiness in Singapore.',
      link: 'https://www.scdf.gov.sg/home/community-and-volunteers/fire-emergency-guides/civil-defence-emergency--handbook---interactive-tools',
      icon: <MaterialIcons name="shield" size={24} color="#2563eb" />,
    },
    {
      title: 'First Aid by Singapore Red Cross',
      desc: 'Learn life-saving first aid techniques and CPR basics.',
      link: 'https://redcross.sg/firstaid',
      icon: <Ionicons name="medkit-outline" size={24} color="#2563eb" />,
    },
    {
      title: 'WHO: Emergency Preparedness',
      desc: 'Guidance from the World Health Organization.',
      link: 'https://www.who.int/emergencies',
      icon: <MaterialIcons name="public" size={24} color="#2563eb" />,
    },
    {
      title: 'Video: CPR Demonstration',
      desc: 'Watch a step-by-step CPR tutorial (YouTube).',
      link: 'https://www.youtube.com/watch?v=cosVBV96E2g',
      icon: <Ionicons name="ios-videocam-outline" size={24} color="#2563eb" />,
    },
  ];

  return (
    <SafeAreaView style={{ flex: 1 }}>
      <GradientHeader title="Home" colors={['#3b82f6', '#1e40af']} />
      <LinearGradient colors={['#e0f2fe', '#f8fafc']} style={styles.container}>
        <ScrollView contentContainerStyle={{ paddingBottom: 40, paddingTop: 20 }}>
          {/* Navigation Buttons */}
          <View style={styles.navBtnsContainer}>
            <TouchableOpacity onPress={() => navigation.navigate('Reports')} style={styles.navBtn}>
              <Text style={styles.btnText}>Reports</Text>
            </TouchableOpacity>
            <TouchableOpacity onPress={() => navigation.navigate('RewardWallet')} style={styles.navBtn}>
              <Text style={styles.btnText}>Reward Wallet</Text>
            </TouchableOpacity>
            <TouchableOpacity onPress={() => navigation.navigate('QuizSelection')} style={styles.navBtn}>
              <Text style={styles.btnText}>Quizzes</Text>
            </TouchableOpacity>
            <TouchableOpacity onPress={() => navigation.navigate('Checklist')} style={styles.navBtn}>
              <Text style={styles.btnText}>View Checklist</Text>
            </TouchableOpacity>
            <TouchableOpacity onPress={() => navigation.navigate('SOS')} style={styles.sosBtn}>
              <Text style={styles.btnText}>SOS</Text>
            </TouchableOpacity>
          </View>

          {/* Emergency Guides */}
          <View style={styles.emergencyGuides}>
            <Text style={styles.emergencyTitle}>Emergency Guides</Text>
            {guides.map((g, i) => (
              <View key={i} style={styles.guideCard}>
                <View style={styles.guideIconTitleRow}>
                  {g.icon}
                  <Text style={styles.guideTitle}>{g.title}</Text>
                </View>
                <Text style={styles.guideDesc}>{g.desc}</Text>
                <TouchableOpacity
                  style={styles.linkBtn}
                  onPress={() => Linking.openURL(g.link)}
                >
                  <Text style={styles.linkBtnText}>View Resource</Text>
                </TouchableOpacity>
              </View>
            ))}
          </View>
        </ScrollView>
      </LinearGradient>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20 },
  navBtnsContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    flexWrap: 'wrap',
    marginBottom: 20,
  },
  navBtn: {
    width: '48%',
    marginVertical: 6,
    backgroundColor: '#2563eb',
    paddingVertical: 14,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
    height: 70,
  },
  sosBtn: {
    width: '100%',
    marginVertical: 6,
    backgroundColor: '#dc2626',
    paddingVertical: 14,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
    height: 70,
  },
  btnText: { 
    color: '#fff', 
    fontWeight: '600', 
    fontSize: 15, 
  },
  emergencyGuides: { 
    marginTop: 10, 
  },
  emergencyTitle: { 
    fontSize: 18, 
    fontWeight: '700', 
    marginBottom: 10, 
    color: '#111827', 
  },
  guideCard: {
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 14,
    marginBottom: 12,
  },
  guideIconTitleRow: { 
    flexDirection: 'row', 
    alignItems: 'center', 
    marginBottom: 6, 
  },
  guideTitle: { 
    fontSize: 16, 
    fontWeight: '700', 
    marginLeft: 8, 
    color: '#1e293b', 
    flexShrink: 1, 
  },
  guideDesc: { 
    fontSize: 13, 
    color: '#374151', 
    marginVertical: 4, 
  },
  linkBtn: {
    marginTop: 6,
    backgroundColor: '#2563eb',
    paddingVertical: 8,
    borderRadius: 8,
    alignItems: 'center',
  },
  linkBtnText: { 
    color: '#fff', 
    fontWeight: '600', 
    fontSize: 14, 
  },
});
