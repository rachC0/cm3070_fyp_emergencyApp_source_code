import { Text, Alert, TouchableOpacity, StyleSheet, Linking } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import * as Location from 'expo-location';

export default function SOSScreen() {
  const callHotline = () => {
    Linking.openURL('tel:995'); // Singapore emergency hotline
  };

  const sendSOS = async () => {
    try {
      // Request permissions
      const { status } = await Location.requestForegroundPermissionsAsync();
      if (status !== 'granted') {
        Alert.alert(
          '🚨 SOS Sent',
          'Help needed! Location unavailable (permission denied).\n\n👉 Please call the Singapore emergency hotline (995).',
          [{ text: '📞 Call 995', onPress: callHotline }, { text: 'OK' }]
        );
        return;
      }

      let loc;
      try {
        // Try to get current location
        loc = await Location.getCurrentPositionAsync({
          accuracy: Location.Accuracy.Balanced,
          timeout: 5000,
        });
      } catch (e) {
        // Fallback: last known location
        loc = await Location.getLastKnownPositionAsync();
      }

      if (loc) {
        Alert.alert(
          '🚨 SOS Sent',
          `Help needed! Location: https://maps.google.com/?q=${loc.coords.latitude},${loc.coords.longitude}`
        );
      } else {
        Alert.alert(
          '🚨 SOS Sent',
          'Help needed! Location unavailable.\n\n👉 Please call the Singapore emergency hotline (995).',
          [{ text: '📞 Call 995', onPress: callHotline }, { text: 'OK' }]
        );
      }
    } catch (error) {
      Alert.alert(
        'Error',
        'Something went wrong while trying to get your location.\n\n👉 Please call the Singapore emergency hotline (995).',
        [{ text: '📞 Call 995', onPress: callHotline }, { text: 'OK' }]
      );
    }
  };

  return (
    <LinearGradient colors={['#dc2626', '#7f1d1d']} style={styles.container}>
      <TouchableOpacity style={styles.sosBtn} onPress={sendSOS}>
        <Text style={styles.btnText}>🚨 SEND SOS</Text>
      </TouchableOpacity>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  btnText: {
    color: '#ffffff',
    fontWeight: '600',
    fontSize: 18,
    textAlign: 'center',
  },
  sosBtn: {
    flex: 1, 
    backgroundColor: '#dc2626',
    borderRadius: 0,
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#dc2626',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 6,
    elevation: 5,
  },
});