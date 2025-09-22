import { LinearGradient } from 'expo-linear-gradient';
import GradientHeader from '../components/gradientHeader';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import quizzes from '../data/quizzes';

export default function QuizSelectionScreen({ navigation }) {
  return (

    <View style={{flex:1}}>
      <GradientHeader title="Quizzes" colors={['#3730a3', '#2563eb']} />
      
      <LinearGradient colors={['#3730a3', '#2563eb']} style={styles.container}>
        <Text style={styles.cardTitle}>Select a Quiz:</Text>
        {Object.entries(quizzes).map(([key, quiz]) => (
          <TouchableOpacity
            key={key}
            style={styles.quizButton}
            onPress={() => navigation.navigate('Quiz', { quiz })}
          >
            <Text style={styles.quizButtonText}>{quiz.title}</Text>
          </TouchableOpacity>
        ))}
      </LinearGradient>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
  },
  quizButton: {
    padding: 14,
    marginVertical: 8,
    backgroundColor: '#a3f3ff',
    borderRadius: 10,
    textAlign: 'center',
  },
  quizButtonText: {
    color: 'black',
    fontWeight: '600',
    fontSize: 15,
  },
  cardTitle: {
    fontSize: 16,
    fontWeight: '700',
    color: 'white',
    marginBottom: 6,
  },
});