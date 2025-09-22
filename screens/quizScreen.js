import { useState } from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import GradientHeader from '../components/gradientHeader';
import { useRewards } from '../contexts/RewardContext';
import rewardCodes from '../data/rewardCodes';

export default function QuizScreen({ navigation, route }) {
  const { quiz } = route.params;
  const questions = quiz.questions;

  const [index, setIndex] = useState(0);
  const [score, setScore] = useState(0);
  const [feedback, setFeedback] = useState('');
  const [completed, setCompleted] = useState(false);
  const { addReward } = useRewards();
  const [rewardEarned, setRewardEarned] = useState(null);

  const handleAnswer = (option) => {
    const isCorrect = option === questions[index].answer;
    const nextScore = isCorrect ? score + 1 : score;

    setFeedback(isCorrect ? '✅ Correct!' : '❌ Wrong!');

    if (index + 1 < questions.length) {
      setScore(nextScore);
      setTimeout(() => {
        setIndex((i) => i + 1);
        setFeedback('');
      }, 600);
    } else {
      // quiz complete
      if (nextScore === questions.length) {
        const randomReward = rewardCodes[Math.floor(Math.random() * rewardCodes.length)];
        const expiryDate = new Date();
        expiryDate.setMonth(expiryDate.getMonth() + 3);
        const reward = {
          id: Date.now().toString(),
          code: randomReward.code,
          name: randomReward.name,
          status: "active",
          expiryDate: expiryDate.toISOString().split("T")[0],
        };
        addReward(reward);
        setRewardEarned(reward);
      }
      setScore(nextScore);
      setCompleted(true);
    }
  };

  const handleRetry = () => {
    setIndex(0);
    setScore(0);
    setFeedback('');
    setCompleted(false);
    setRewardEarned(null);
  };

  return (
    <View style={{ flex: 1 }}>
      <GradientHeader title="Quiz" colors={['#312e81', '#1e3a8a']} />
      <LinearGradient colors={['#312e81', '#1e3a8a']} style={styles.container}>
        <View style={styles.card}>
          <Text style={styles.cardTitle}>{quiz.title}</Text>

          {completed ? (
            <View>
              <Text style={styles.cardText}>
                Your score: {score} / {questions.length}
              </Text>

              {rewardEarned ? (
                <>
                  <Text style={styles.cardText}>🎉 You earned a reward!</Text>
                  <Text style={[styles.cardText, { fontWeight: '700', marginTop: 6 }]}>
                    Reward: {rewardEarned.name}
                  </Text>
                  <Text style={styles.cardText}>Code: {rewardEarned.code}</Text>
                  <TouchableOpacity style={styles.quizButton} onPress={() => navigation.navigate('RewardWallet')}>
                    <Text style={styles.quizButtonText}>Go to Reward Wallet</Text>
                  </TouchableOpacity>
                </>
              ) : (
                <>
                  <Text style={styles.cardText}>You must score full marks to earn a reward. Try again!</Text>
                  <TouchableOpacity style={styles.quizButton} onPress={handleRetry}>
                    <Text style={styles.quizButtonText}>Retry Quiz</Text>
                  </TouchableOpacity>
                </>
              )}

              <TouchableOpacity
                style={[styles.quizButton, { backgroundColor: '#64748b' }]}
                onPress={() => navigation.navigate('Home')}
              >
                <Text style={styles.quizButtonText}>Go Home</Text>
              </TouchableOpacity>
            </View>
          ) : (
            <View>
              <Text style={[styles.cardText, { marginBottom: 10 }]}>
                {questions[index].question}
              </Text>
              {questions[index].options.map((opt) => (
                <TouchableOpacity key={opt} style={styles.quizButton} onPress={() => handleAnswer(opt)}>
                  <Text style={styles.quizButtonText}>{opt}</Text>
                </TouchableOpacity>
              ))}
              {feedback !== '' && (
                <Text style={[styles.cardText, { marginTop: 10 }]}>{feedback}</Text>
              )}
            </View>
          )}
        </View>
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
    backgroundColor: '#1d4ed8',
    borderRadius: 10,
    textAlign: 'center',
  },
  quizButtonText: {
    color: '#ffffff',
    fontWeight: '600',
    fontSize: 15,
  },
  card: {
    backgroundColor: '#ffffff',
    padding: 16,
    marginVertical: 8,
    borderRadius: 12,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.08,
    shadowRadius: 4,
    elevation: 2,
  },
  cardTitle: {
    fontSize: 16,
    fontWeight: '700',
    color: 'white',
    marginBottom: 6,
  },
  cardText: {
    fontSize: 14,
    color: '#374151',
  },
});
