import { NavigationContainer } from '@react-navigation/native';
import { createStackNavigator } from '@react-navigation/stack';
import { RewardProvider } from './contexts/RewardContext';// to pass reward codes object to other screens

//Import screens
import HomeScreen from './screens/homeScreen';
import QuizSelectionScreen from './screens/quizSelectionScreen';
import RewardWallet from './screens/rewardWalletScreen';
import QuizScreen from './screens/quizScreen';
import ChecklistScreen from './screens/checklistScreen';
import SOSScreen from './screens/sosScreen';
import ReportsScreen from './screens/reportsScreen';
import AIHazardMapScreen from './screens/AIHazardMapScreen';

const Stack = createStackNavigator();

export default function App() {
  return (
    <RewardProvider>
      <NavigationContainer>
        <Stack.Navigator initialRouteName="Home">
          <Stack.Screen name="Home" component={HomeScreen} />
          <Stack.Screen name="RewardWallet" component={RewardWallet} />
          <Stack.Screen name="QuizSelection" component={QuizSelectionScreen} />
          <Stack.Screen name="Quiz" component={QuizScreen} />
          <Stack.Screen name="Checklist" component={ChecklistScreen} />
          <Stack.Screen name="AIHazardMap" component={AIHazardMapScreen} />
          <Stack.Screen name="Reports" component={ReportsScreen} />
          <Stack.Screen name="SOS" component={SOSScreen} /> 
        </Stack.Navigator>
      </NavigationContainer>
    </RewardProvider>
    
  );
}


