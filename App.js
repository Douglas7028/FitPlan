import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createStackNavigator } from '@react-navigation/stack';
import { StatusBar } from 'expo-status-bar';
import { colors } from './src/styles/colors';



// Importar telas (serão criadas em seguida)
import WelcomeScreen from './src/screens/WelcomeScreen';
import AssessmentScreen from './src/screens/AssessmentScreen';
import HomeScreen from './src/screens/HomeScreen';
import NutritionPlanScreen from './src/screens/NutritionPlanScreen';
import WorkoutPlanScreen from './src/screens/WorkoutPlanScreen';
import ProgressScreen from './src/screens/ProgressScreen';
import RegisterMeasurementsScreen from './src/screens/RegisterMeasurementsScreen';

const Stack = createStackNavigator();

export default function App() {
  return (
    <NavigationContainer>
      <StatusBar style="dark" backgroundColor={colors.background.primary} />
      <Stack.Navigator
        initialRouteName="Welcome"
        screenOptions={{
          headerStyle: {
            backgroundColor: colors.primary,
          },
          headerTintColor: colors.white,
          headerTitleStyle: {
            fontWeight: 'bold',
          },
        }}
      >
        <Stack.Screen 
          name="Welcome" 
          component={WelcomeScreen} 
          options={{ headerShown: false }}
        />
        <Stack.Screen 
          name="Assessment" 
          component={AssessmentScreen} 
          options={{ title: 'Avaliação Física' }}
        />
        <Stack.Screen 
          name="Home" 
          component={HomeScreen} 
          options={{ 
            title: 'FitPlan',
            headerLeft: null, // Remove botão voltar
          }}
        />
        <Stack.Screen 
          name="NutritionPlan" 
          component={NutritionPlanScreen} 
          options={{ title: 'Plano Alimentar' }}
        />
        <Stack.Screen 
          name="WorkoutPlan" 
          component={WorkoutPlanScreen} 
          options={{ title: 'Plano de Treino' }}
        />
        <Stack.Screen 
          name="Progress" 
          component={ProgressScreen} 
          options={{ title: 'Evolução' }}
        />
        <Stack.Screen
          name="RegisterMeasurements"
          component={RegisterMeasurementsScreen}
          options={{ tittle: 'Registro de Medidas'}}
        />
      </Stack.Navigator>
    </NavigationContainer>
  );
}
