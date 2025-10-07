import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  SafeAreaView,
  ScrollView,
  Alert,
} from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { colors } from '../styles/colors';
import { globalStyles } from '../styles/globalStyles';

const HomeScreen = ({ navigation }) => {
  const [userData, setUserData] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadUserData();
  }, []);

  const loadUserData = async () => {
    try {
      const data = await AsyncStorage.getItem('userData');
      if (data) {
        setUserData(JSON.parse(data));
      }
    } catch (error) {
      console.error('Error loading user data:', error);
      Alert.alert('Erro', 'Não foi possível carregar seus dados.');
    } finally {
      setLoading(false);
    }
  };

  const resetData = () => {
    Alert.alert(
      'Confirmar',
      'Deseja refazer a avaliação? Todos os dados atuais serão perdidos.',
      [
        { text: 'Cancelar', style: 'cancel' },
        {
          text: 'Confirmar',
          style: 'destructive',
          onPress: async () => {
            await AsyncStorage.removeItem('userData');
            navigation.navigate('Assessment');
          },
        },
      ]
    );
  };

  if (loading) {
    return (
      <SafeAreaView style={[globalStyles.container, globalStyles.center]}>
        <Text style={globalStyles.bodyText}>Carregando...</Text>
      </SafeAreaView>
    );
  }

  if (!userData) {
    return (
      <SafeAreaView style={[globalStyles.container, globalStyles.center]}>
        <Text style={globalStyles.bodyText}>Nenhum dado encontrado</Text>
        <TouchableOpacity
          style={globalStyles.primaryButton}
          onPress={() => navigation.navigate('Assessment')}
        >
          <Text style={globalStyles.buttonText}>Fazer Avaliação</Text>
        </TouchableOpacity>
      </SafeAreaView>
    );
  }

  const { personalInfo, nutritionPlan, workoutPlan } = userData;

  return (
    <SafeAreaView style={globalStyles.container}>
      <ScrollView showsVerticalScrollIndicator={false}>
        {/* Header de boas-vindas */}
        <View style={styles.headerContainer}>
          <Text style={styles.welcomeText}>Olá, {personalInfo.name}! 👋</Text>
          <Text style={styles.subtitleText}>
            Aqui está seu plano personalizado
          </Text>
        </View>

        {/* Resumo rápido */}
        <View style={[globalStyles.sectionContainer, styles.summaryContainer]}>
          <Text style={globalStyles.sectionTitle}>📊 Resumo do seu plano</Text>
          
          <View style={styles.summaryGrid}>
            <View style={styles.summaryItem}>
              <Text style={styles.summaryNumber}>{nutritionPlan.targetCalories}</Text>
              <Text style={styles.summaryLabel}>Calorias/dia</Text>
            </View>
            
            <View style={styles.summaryItem}>
              <Text style={styles.summaryNumber}>{workoutPlan.daysPerWeek}</Text>
              <Text style={styles.summaryLabel}>Dias de treino</Text>
            </View>
            
            <View style={styles.summaryItem}>
              <Text style={styles.summaryNumber}>{nutritionPlan.waterNeeds}L</Text>
              <Text style={styles.summaryLabel}>Água/dia</Text>
            </View>
            
            <View style={styles.summaryItem}>
              <Text style={styles.summaryNumber}>{nutritionPlan.macros.protein}g</Text>
              <Text style={styles.summaryLabel}>Proteína/dia</Text>
            </View>
          </View>
        </View>

        {/* Cards principais */}
        <View style={styles.cardsContainer}>
          {/* Card Alimentação */}
          <TouchableOpacity
            style={[globalStyles.sectionContainer, globalStyles.cardNutrition, styles.mainCard]}
            onPress={() => navigation.navigate('NutritionPlan')}
            activeOpacity={0.8}
          >
            <View style={styles.cardHeader}>
              <Text style={styles.cardIcon}>🥗</Text>
              <View style={styles.cardTitleContainer}>
                <Text style={styles.cardTitle}>Plano Alimentar</Text>
                <Text style={styles.cardSubtitle}>Educativo e personalizado</Text>
              </View>
              <Text style={styles.cardArrow}>→</Text>
            </View>
            
            <View style={styles.cardContent}>
              <Text style={styles.cardDescription}>
                Cálculos de TMB, TDEE e distribuição de macronutrientes com explicações educativas.
              </Text>
              
              <View style={styles.cardStats}>
                <View style={styles.cardStat}>
                  <Text style={styles.cardStatNumber}>{nutritionPlan.macros.carbs}g</Text>
                  <Text style={styles.cardStatLabel}>Carboidratos</Text>
                </View>
                <View style={styles.cardStat}>
                  <Text style={styles.cardStatNumber}>{nutritionPlan.macros.fats}g</Text>
                  <Text style={styles.cardStatLabel}>Gorduras</Text>
                </View>
              </View>
            </View>
          </TouchableOpacity>

          {/* Card Treino */}
          <TouchableOpacity
            style={[globalStyles.sectionContainer, globalStyles.cardWorkout, styles.mainCard]}
            onPress={() => navigation.navigate('WorkoutPlan')}
            activeOpacity={0.8}
          >
            <View style={styles.cardHeader}>
              <Text style={styles.cardIcon}>🏋️</Text>
              <View style={styles.cardTitleContainer}>
                <Text style={styles.cardTitle}>Plano de Treino</Text>
                <Text style={styles.cardSubtitle}>Personalizado para você</Text>
              </View>
              <Text style={styles.cardArrow}>→</Text>
            </View>
            
            <View style={styles.cardContent}>
              <Text style={styles.cardDescription}>
                Treino {workoutPlan.type.replace('_', '/')} adaptado ao seu nível e equipamentos disponíveis.
              </Text>
              
              <View style={styles.cardStats}>
                <View style={styles.cardStat}>
                  <Text style={styles.cardStatNumber}>{workoutPlan.sessions.length}</Text>
                  <Text style={styles.cardStatLabel}>Sessões</Text>
                </View>
                <View style={styles.cardStat}>
                  <Text style={styles.cardStatNumber}>{personalInfo.timePerSession}min</Text>
                  <Text style={styles.cardStatLabel}>Por sessão</Text>
                </View>
              </View>
            </View>
          </TouchableOpacity>

          {/* Card Evolução */}
          <TouchableOpacity
            style={[globalStyles.sectionContainer, globalStyles.cardProgress, styles.mainCard]}
            onPress={() => navigation.navigate('Progress')}
            activeOpacity={0.8}
          >
            <View style={styles.cardHeader}>
              <Text style={styles.cardIcon}>📈</Text>
              <View style={styles.cardTitleContainer}>
                <Text style={styles.cardTitle}>Acompanhar Evolução</Text>
                <Text style={styles.cardSubtitle}>Registre seu progresso</Text>
              </View>
              <Text style={styles.cardArrow}>→</Text>
            </View>
            
            <View style={styles.cardContent}>
              <Text style={styles.cardDescription}>
                Registre peso, medidas e treinos para acompanhar sua evolução.
              </Text>
              
              <View style={styles.cardStats}>
                <View style={styles.cardStat}>
                  <Text style={styles.cardStatNumber}>{personalInfo.weight}kg</Text>
                  <Text style={styles.cardStatLabel}>Peso inicial</Text>
                </View>
                <View style={styles.cardStat}>
                  <Text style={styles.cardStatNumber}>{personalInfo.goal === 'lose' ? '📉' : personalInfo.goal === 'gain' ? '📈' : '➡️'}</Text>
                  <Text style={styles.cardStatLabel}>Objetivo</Text>
                </View>
              </View>
            </View>
          </TouchableOpacity>
        </View>

        {/* Disclaimer */}
        <View style={globalStyles.disclaimer}>
          <Text style={globalStyles.disclaimerText}>
            ⚠️ Este conteúdo é educativo e não substitui acompanhamento profissional de nutricionista ou educador físico.
          </Text>
        </View>

        {/* Botão para refazer avaliação */}
        <TouchableOpacity style={styles.resetButton} onPress={resetData}>
          <Text style={styles.resetButtonText}>🔄 Refazer Avaliação</Text>
        </TouchableOpacity>
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  headerContainer: {
    padding: 16,
    paddingBottom: 8,
  },
  welcomeText: {
    fontSize: 24,
    fontWeight: 'bold',
    color: colors.text.primary,
    marginBottom: 4,
  },
  subtitleText: {
    fontSize: 16,
    color: colors.text.secondary,
  },
  summaryContainer: {
    marginHorizontal: 16,
    marginBottom: 8,
  },
  summaryGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
  },
  summaryItem: {
    width: '48%',
    alignItems: 'center',
    marginBottom: 12,
  },
  summaryNumber: {
    fontSize: 20,
    fontWeight: 'bold',
    color: colors.primary,
  },
  summaryLabel: {
    fontSize: 12,
    color: colors.text.secondary,
    textAlign: 'center',
  },
  cardsContainer: {
    paddingHorizontal: 16,
  },
  mainCard: {
    marginBottom: 16,
  },
  cardHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 12,
  },
  cardIcon: {
    fontSize: 24,
    marginRight: 12,
  },
  cardTitleContainer: {
    flex: 1,
  },
  cardTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: colors.text.primary,
  },
  cardSubtitle: {
    fontSize: 14,
    color: colors.text.secondary,
  },
  cardArrow: {
    fontSize: 18,
    color: colors.text.hint,
  },
  cardContent: {
    marginTop: 8,
  },
  cardDescription: {
    fontSize: 14,
    color: colors.text.secondary,
    lineHeight: 20,
    marginBottom: 12,
  },
  cardStats: {
    flexDirection: 'row',
    justifyContent: 'space-around',
  },
  cardStat: {
    alignItems: 'center',
  },
  cardStatNumber: {
    fontSize: 16,
    fontWeight: 'bold',
    color: colors.text.primary,
  },
  cardStatLabel: {
    fontSize: 12,
    color: colors.text.hint,
  },
  resetButton: {
    margin: 16,
    padding: 12,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: colors.gray.main,
    alignItems: 'center',
    backgroundColor: colors.background.secondary,
  },
  resetButtonText: {
    fontSize: 14,
    color: colors.text.secondary,
  },
});

export default HomeScreen;