import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  SafeAreaView,
  ScrollView,
  TouchableOpacity,
  Alert,
} from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { colors } from '../styles/colors';
import { globalStyles } from '../styles/globalStyles';

const WorkoutPlanScreen = ({ navigation }) => {
  const [userData, setUserData] = useState(null);
  const [showExplanations, setShowExplanations] = useState({});
  const [expandedDays, setExpandedDays] = useState({});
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

  const toggleExplanation = (key) => {
    setShowExplanations(prev => ({
      ...prev,
      [key]: !prev[key]
    }));
  };

  const toggleDay = (dayIndex) => {
    setExpandedDays(prev => ({
      ...prev,
      [dayIndex]: !prev[dayIndex]
    }));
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
      </SafeAreaView>
    );
  }

  const { workoutPlan } = userData;
  const { plan, explanations } = workoutPlan;

  const renderExplanationButton = (key, title) => (
    <TouchableOpacity
      style={styles.explanationButton}
      onPress={() => toggleExplanation(key)}
    >
      <Text style={styles.explanationButtonText}>
        💡 Por que estou vendo {title}? {showExplanations[key] ? '▼' : '▶'}
      </Text>
    </TouchableOpacity>
  );

  const getMuscleGroupIcon = (muscleGroup) => {
    const icons = {
      'Peito': '💪',
      'Costas': '🏋️',
      'Ombros': '🤸',
      'Bíceps': '💪',
      'Tríceps': '💪',
      'Pernas': '🦵',
      'Glúteos': '🍑',
      'Abdômen': '🔥',
      'Cardio': '❤️',
      'Corpo todo': '🏃',
    };
    return icons[muscleGroup] || '💪';
  };

  const getDifficultyColor = (level) => {
    switch (level) {
      case 'Iniciante': return colors.green.main;
      case 'Intermediário': return colors.orange.main;
      case 'Avançado': return colors.red;
      default: return colors.blue.main;
    }
  };

  const renderExercise = (exercise, index) => (
    <View key={index} style={styles.exerciseCard}>
      <View style={styles.exerciseHeader}>
        <View style={styles.exerciseInfo}>
          <Text style={styles.exerciseName}>{exercise.name}</Text>
          <View style={styles.exerciseMeta}>
            <Text style={styles.muscleGroup}>
              {getMuscleGroupIcon(exercise.muscleGroup)} {exercise.muscleGroup}
            </Text>
            <View style={[styles.difficultyBadge, { backgroundColor: getDifficultyColor(exercise.difficulty) }]}>
              <Text style={styles.difficultyText}>{exercise.difficulty}</Text>
            </View>
          </View>
        </View>
      </View>
      
      <Text style={styles.exerciseDescription}>{exercise.description}</Text>
      
      <View style={styles.exerciseDetails}>
        <View style={styles.detailItem}>
          <Text style={styles.detailLabel}>Séries</Text>
          <Text style={styles.detailValue}>{exercise.sets}</Text>
        </View>
        <View style={styles.detailItem}>
          <Text style={styles.detailLabel}>Repetições</Text>
          <Text style={styles.detailValue}>{exercise.reps}</Text>
        </View>
        <View style={styles.detailItem}>
          <Text style={styles.detailLabel}>Descanso</Text>
          <Text style={styles.detailValue}>{exercise.rest}</Text>
        </View>
      </View>
      
      {exercise.tips && (
        <View style={styles.tipsContainer}>
          <Text style={styles.tipsTitle}>💡 Dicas:</Text>
          <Text style={styles.tipsText}>{exercise.tips}</Text>
        </View>
      )}
    </View>
  );

  const renderWorkoutDay = (day, index) => {
    const isExpanded = expandedDays[index];
    const dayNumber = index + 1;
    
    return (
      <View key={index} style={styles.dayContainer}>
        <TouchableOpacity
          style={styles.dayHeader}
          onPress={() => toggleDay(index)}
        >
          <View style={styles.dayInfo}>
            <Text style={styles.dayTitle}>Dia {dayNumber} - {day.name}</Text>
            <Text style={styles.daySubtitle}>{day.focus}</Text>
          </View>
          <View style={styles.dayMeta}>
            <Text style={styles.dayDuration}>⏱️ {day.duration}</Text>
            <Text style={styles.expandIcon}>{isExpanded ? '▼' : '▶'}</Text>
          </View>
        </TouchableOpacity>
        
        {isExpanded && (
          <View style={styles.dayContent}>
            {day.warmup && (
              <View style={styles.warmupSection}>
                <Text style={styles.sectionTitle}>🔥 Aquecimento (5-10 min)</Text>
                <Text style={styles.warmupText}>{day.warmup}</Text>
              </View>
            )}
            
            <View style={styles.exercisesSection}>
              <Text style={styles.sectionTitle}>💪 Exercícios Principais</Text>
              {day.exercises.map((exercise, exerciseIndex) => 
                renderExercise(exercise, exerciseIndex)
              )}
            </View>
            
            {day.cooldown && (
              <View style={styles.cooldownSection}>
                <Text style={styles.sectionTitle}>🧘 Alongamento (5-10 min)</Text>
                <Text style={styles.cooldownText}>{day.cooldown}</Text>
              </View>
            )}
          </View>
        )}
      </View>
    );
  };

  return (
    <SafeAreaView style={globalStyles.container}>
      <ScrollView showsVerticalScrollIndicator={false}>
        {/* Resumo do Plano */}
        <View style={[globalStyles.sectionContainer, globalStyles.cardWorkout]}>
          <Text style={globalStyles.sectionTitle}>🏋️ Seu Plano de Treino</Text>
          
          <View style={styles.planSummary}>
            <View style={styles.summaryItem}>
              <Text style={styles.summaryNumber}>{plan.length}</Text>
              <Text style={styles.summaryLabel}>Dias por semana</Text>
            </View>
            
            <View style={styles.summaryItem}>
              <Text style={styles.summaryNumber}>{plan[0]?.duration || '45min'}</Text>
              <Text style={styles.summaryLabel}>Duração média</Text>
            </View>
            
            <View style={styles.summaryItem}>
              <Text style={styles.summaryNumber}>{userData.workoutPreferences?.level || 'Iniciante'}</Text>
              <Text style={styles.summaryLabel}>Nível</Text>
            </View>
          </View>
          
          {renderExplanationButton('plan', 'este plano')}
          {showExplanations.plan && (
            <View style={styles.explanationBox}>
              <Text style={styles.explanationText}>{explanations.planType}</Text>
              <Text style={styles.explanationText}>{explanations.frequency}</Text>
              <Text style={styles.explanationText}>{explanations.progression}</Text>
            </View>
          )}
        </View>

        {/* Instruções Gerais */}
        <View style={[globalStyles.sectionContainer, styles.instructionsSection]}>
          <Text style={globalStyles.sectionTitle}>📋 Instruções Gerais</Text>
          
          <View style={styles.instruction}>
            <Text style={styles.instructionIcon}>⏰</Text>
            <Text style={styles.instructionText}>
              Faça o treino {plan.length}x por semana, com pelo menos 1 dia de descanso entre sessões.
            </Text>
          </View>
          
          <View style={styles.instruction}>
            <Text style={styles.instructionIcon}>💧</Text>
            <Text style={styles.instructionText}>
              Mantenha-se hidratado durante todo o treino. Beba água antes, durante e após.
            </Text>
          </View>
          
          <View style={styles.instruction}>
            <Text style={styles.instructionIcon}>🎯</Text>
            <Text style={styles.instructionText}>
              Foque na execução correta dos movimentos. Qualidade é mais importante que quantidade.
            </Text>
          </View>
          
          <View style={styles.instruction}>
            <Text style={styles.instructionIcon}>📈</Text>
            <Text style={styles.instructionText}>
              Aumente gradualmente a carga ou repetições quando o exercício ficar fácil.
            </Text>
          </View>
        </View>

        {/* Plano de Treino */}
        <Text style={[globalStyles.title, { paddingHorizontal: 16, marginTop: 8 }]}>📅 Cronograma Semanal</Text>
        
        {plan.map((day, index) => renderWorkoutDay(day, index))}

        {/* Dicas de Progressão */}
        <View style={[globalStyles.sectionContainer, styles.progressionSection]}>
          <Text style={globalStyles.sectionTitle}>📈 Como Progredir</Text>
          
          <View style={styles.progressionTip}>
            <Text style={styles.progressionTitle}>🔢 Semanas 1-2: Adaptação</Text>
            <Text style={styles.progressionText}>
              Foque em aprender os movimentos. Use cargas leves e priorize a técnica.
            </Text>
          </View>
          
          <View style={styles.progressionTip}>
            <Text style={styles.progressionTitle}>⚡ Semanas 3-4: Intensificação</Text>
            <Text style={styles.progressionText}>
              Aumente gradualmente a carga ou adicione 1-2 repetições por série.
            </Text>
          </View>
          
          <View style={styles.progressionTip}>
            <Text style={styles.progressionTitle}>🚀 Semanas 5+: Variação</Text>
            <Text style={styles.progressionText}>
              Varie exercícios, adicione novas técnicas ou aumente a frequência.
            </Text>
          </View>
          
          {renderExplanationButton('progression', 'estas progressões')}
          {showExplanations.progression && (
            <View style={styles.explanationBox}>
              <Text style={styles.explanationText}>
                A progressão gradual é essencial para evitar lesões e garantir resultados consistentes. 
                Seu corpo precisa de tempo para se adaptar aos estímulos do treino.
              </Text>
            </View>
          )}
        </View>

        {/* Sinais de Alerta */}
        <View style={[globalStyles.sectionContainer, styles.warningSection]}>
          <Text style={globalStyles.sectionTitle}>⚠️ Sinais de Alerta</Text>
          
          <View style={styles.warning}>
            <Text style={styles.warningIcon}>🛑</Text>
            <Text style={styles.warningText}>
              <Text style={styles.warningBold}>Pare imediatamente</Text> se sentir dor aguda, tontura ou falta de ar excessiva.
            </Text>
          </View>
          
          <View style={styles.warning}>
            <Text style={styles.warningIcon}>😴</Text>
            <Text style={styles.warningText}>
              <Text style={styles.warningBold}>Descanse adequadamente</Text> - o músculo cresce durante o descanso, não durante o treino.
            </Text>
          </View>
          
          <View style={styles.warning}>
            <Text style={styles.warningIcon}>🩺</Text>
            <Text style={styles.warningText}>
              <Text style={styles.warningBold}>Consulte um médico</Text> antes de iniciar se tiver problemas de saúde.
            </Text>
          </View>
        </View>

        {/* Disclaimer */}
        <View style={globalStyles.disclaimer}>
          <Text style={globalStyles.disclaimerText}>
            ⚠️ Este é um plano educativo baseado em diretrizes gerais. Para um programa personalizado e supervisão adequada, consulte um educador físico.
          </Text>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  planSummary: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    marginBottom: 16,
  },
  summaryItem: {
    alignItems: 'center',
  },
  summaryNumber: {
    fontSize: 24,
    fontWeight: 'bold',
    color: colors.blue.main,
  },
  summaryLabel: {
    fontSize: 12,
    color: colors.text.secondary,
    textAlign: 'center',
    marginTop: 4,
  },
  instructionsSection: {
    marginHorizontal: 16,
  },
  instruction: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    marginBottom: 12,
  },
  instructionIcon: {
    fontSize: 16,
    marginRight: 12,
    marginTop: 2,
  },
  instructionText: {
    flex: 1,
    fontSize: 14,
    color: colors.text.secondary,
    lineHeight: 20,
  },
  dayContainer: {
    marginHorizontal: 16,
    marginBottom: 12,
    backgroundColor: colors.white,
    borderRadius: 12,
    overflow: 'hidden',
    elevation: 2,
    shadowColor: colors.black,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
  },
  dayHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 16,
    backgroundColor: colors.blue.background,
  },
  dayInfo: {
    flex: 1,
  },
  dayTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: colors.text.primary,
  },
  daySubtitle: {
    fontSize: 13,
    color: colors.text.secondary,
    marginTop: 2,
  },
  dayMeta: {
    alignItems: 'flex-end',
  },
  dayDuration: {
    fontSize: 12,
    color: colors.text.hint,
    marginBottom: 4,
  },
  expandIcon: {
    fontSize: 16,
    color: colors.blue.main,
  },
  dayContent: {
    padding: 16,
  },
  sectionTitle: {
    fontSize: 14,
    fontWeight: '600',
    color: colors.text.primary,
    marginBottom: 8,
  },
  warmupSection: {
    marginBottom: 16,
    padding: 12,
    backgroundColor: colors.orange.background,
    borderRadius: 8,
  },
  warmupText: {
    fontSize: 13,
    color: colors.text.secondary,
    lineHeight: 18,
  },
  exercisesSection: {
    marginBottom: 16,
  },
  exerciseCard: {
    backgroundColor: colors.background.secondary,
    borderRadius: 8,
    padding: 12,
    marginBottom: 12,
    borderLeftWidth: 3,
    borderLeftColor: colors.blue.main,
  },
  exerciseHeader: {
    marginBottom: 8,
  },
  exerciseInfo: {
    flex: 1,
  },
  exerciseName: {
    fontSize: 15,
    fontWeight: '600',
    color: colors.text.primary,
    marginBottom: 4,
  },
  exerciseMeta: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  muscleGroup: {
    fontSize: 12,
    color: colors.text.secondary,
  },
  difficultyBadge: {
    paddingHorizontal: 8,
    paddingVertical: 2,
    borderRadius: 10,
  },
  difficultyText: {
    fontSize: 10,
    color: colors.white,
    fontWeight: '600',
  },
  exerciseDescription: {
    fontSize: 13,
    color: colors.text.secondary,
    lineHeight: 18,
    marginBottom: 12,
  },
  exerciseDetails: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    marginBottom: 8,
  },
  detailItem: {
    alignItems: 'center',
  },
  detailLabel: {
    fontSize: 11,
    color: colors.text.hint,
    marginBottom: 2,
  },
  detailValue: {
    fontSize: 14,
    fontWeight: 'bold',
    color: colors.text.primary,
  },
  tipsContainer: {
    marginTop: 8,
    padding: 8,
    backgroundColor: colors.green.background,
    borderRadius: 6,
  },
  tipsTitle: {
    fontSize: 12,
    fontWeight: '600',
    color: colors.green.dark,
    marginBottom: 4,
  },
  tipsText: {
    fontSize: 11,
    color: colors.text.secondary,
    lineHeight: 16,
  },
  cooldownSection: {
    padding: 12,
    backgroundColor: colors.green.background,
    borderRadius: 8,
  },
  cooldownText: {
    fontSize: 13,
    color: colors.text.secondary,
    lineHeight: 18,
  },
  progressionSection: {
    marginHorizontal: 16,
    marginBottom: 16,
  },
  progressionTip: {
    marginBottom: 12,
    padding: 12,
    backgroundColor: colors.background.secondary,
    borderRadius: 8,
  },
  progressionTitle: {
    fontSize: 14,
    fontWeight: '600',
    color: colors.text.primary,
    marginBottom: 4,
  },
  progressionText: {
    fontSize: 13,
    color: colors.text.secondary,
    lineHeight: 18,
  },
  warningSection: {
    marginHorizontal: 16,
    marginBottom: 16,
  },
  warning: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    marginBottom: 12,
    padding: 12,
    backgroundColor: colors.red + '10',
    borderRadius: 8,
    borderLeftWidth: 3,
    borderLeftColor: colors.red,
  },
  warningIcon: {
    fontSize: 16,
    marginRight: 12,
    marginTop: 2,
  },
  warningText: {
    flex: 1,
    fontSize: 13,
    color: colors.text.secondary,
    lineHeight: 18,
  },
  warningBold: {
    fontWeight: 'bold',
    color: colors.text.primary,
  },
  explanationButton: {
    paddingVertical: 8,
    paddingHorizontal: 12,
    backgroundColor: colors.background.secondary,
    borderRadius: 6,
    marginTop: 8,
  },
  explanationButtonText: {
    fontSize: 12,
    color: colors.primary,
    fontWeight: '500',
  },
  explanationBox: {
    backgroundColor: colors.background.secondary,
    padding: 12,
    borderRadius: 8,
    marginTop: 8,
    borderLeftWidth: 3,
    borderLeftColor: colors.primary,
  },
  explanationText: {
    fontSize: 13,
    color: colors.text.secondary,
    lineHeight: 18,
    marginBottom: 6,
  },
});

export default WorkoutPlanScreen;