import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  SafeAreaView,
  ScrollView,
  TouchableOpacity,
  TextInput,
  Alert,
  Modal,
} from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { colors } from '../styles/colors';
import { globalStyles } from '../styles/globalStyles';

const ProgressScreen = ({ navigation }) => {
  const [userData, setUserData] = useState(null);
  const [progressData, setProgressData] = useState({
    weightHistory: [],
    measurementsHistory: [],
    workoutHistory: [],
    nutritionHistory: []
  });
  const [showModal, setShowModal] = useState(false);
  const [modalType, setModalType] = useState('');
  const [newEntry, setNewEntry] = useState({});
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    try {
      const [userDataStr, progressDataStr] = await Promise.all([
        AsyncStorage.getItem('userData'),
        AsyncStorage.getItem('progressData')
      ]);
      
      if (userDataStr) {
        setUserData(JSON.parse(userDataStr));
      }
      
      if (progressDataStr) {
        setProgressData(JSON.parse(progressDataStr));
      }
    } catch (error) {
      console.error('Error loading data:', error);
      Alert.alert('Erro', 'Não foi possível carregar os dados.');
    } finally {
      setLoading(false);
    }
  };

  const saveProgressData = async (newProgressData) => {
    try {
      await AsyncStorage.setItem('progressData', JSON.stringify(newProgressData));
      setProgressData(newProgressData);
    } catch (error) {
      console.error('Error saving progress data:', error);
      Alert.alert('Erro', 'Não foi possível salvar os dados.');
    }
  };

  const openModal = (type) => {
    setModalType(type);
    setNewEntry({});
    setShowModal(true);
  };

  const closeModal = () => {
    setShowModal(false);
    setModalType('');
    setNewEntry({});
  };

  const addEntry = () => {
    const today = new Date().toISOString().split('T')[0];
    const updatedProgressData = { ...progressData };

    switch (modalType) {
      case 'weight':
        if (!newEntry.weight || isNaN(newEntry.weight)) {
          Alert.alert('Erro', 'Por favor, insira um peso válido.');
          return;
        }
        updatedProgressData.weightHistory.push({
          date: today,
          weight: parseFloat(newEntry.weight),
          id: Date.now().toString()
        });
        break;

      case 'measurements':
        if (!newEntry.chest && !newEntry.waist && !newEntry.hip && !newEntry.arm && !newEntry.thigh) {
          Alert.alert('Erro', 'Por favor, insira pelo menos uma medida.');
          return;
        }
        updatedProgressData.measurementsHistory.push({
          date: today,
          chest: parseFloat(newEntry.chest) || 0,
          waist: parseFloat(newEntry.waist) || 0,
          hip: parseFloat(newEntry.hip) || 0,
          arm: parseFloat(newEntry.arm) || 0,
          thigh: parseFloat(newEntry.thigh) || 0,
          id: Date.now().toString()
        });
        break;

      case 'workout':
        if (!newEntry.type) {
          Alert.alert('Erro', 'Por favor, selecione o tipo de treino.');
          return;
        }
        updatedProgressData.workoutHistory.push({
          date: today,
          type: newEntry.type,
          duration: parseInt(newEntry.duration) || 0,
          exercises: parseInt(newEntry.exercises) || 0,
          feeling: newEntry.feeling || 'Bom',
          id: Date.now().toString()
        });
        break;

      case 'nutrition':
        updatedProgressData.nutritionHistory.push({
          date: today,
          mealsLogged: parseInt(newEntry.mealsLogged) || 0,
          waterIntake: parseFloat(newEntry.waterIntake) || 0,
          feeling: newEntry.feeling || 'Bom',
          id: Date.now().toString()
        });
        break;
    }

    saveProgressData(updatedProgressData);
    closeModal();
  };

  const calculateStats = () => {
    const { weightHistory, workoutHistory, nutritionHistory } = progressData;
    
    // Estatísticas de peso
    const weightStats = {
      current: weightHistory.length > 0 ? weightHistory[weightHistory.length - 1].weight : userData?.bodyMeasurements?.weight || 0,
      initial: userData?.bodyMeasurements?.weight || 0,
      change: 0
    };
    
    if (weightHistory.length > 0 && userData?.bodyMeasurements?.weight) {
      weightStats.change = weightStats.current - weightStats.initial;
    }

    // Estatísticas de treino (últimos 30 dias)
    const thirtyDaysAgo = new Date();
    thirtyDaysAgo.setDate(thirtyDaysAgo.getDate() - 30);
    
    const recentWorkouts = workoutHistory.filter(workout => 
      new Date(workout.date) >= thirtyDaysAgo
    );
    
    const workoutStats = {
      totalWorkouts: recentWorkouts.length,
      averageDuration: recentWorkouts.length > 0 
        ? Math.round(recentWorkouts.reduce((sum, w) => sum + w.duration, 0) / recentWorkouts.length)
        : 0,
      consistency: Math.round((recentWorkouts.length / 30) * 100)
    };

    // Estatísticas de nutrição (últimos 7 dias)
    const sevenDaysAgo = new Date();
    sevenDaysAgo.setDate(sevenDaysAgo.getDate() - 7);
    
    const recentNutrition = nutritionHistory.filter(entry => 
      new Date(entry.date) >= sevenDaysAgo
    );
    
    const nutritionStats = {
      averageMeals: recentNutrition.length > 0
        ? Math.round(recentNutrition.reduce((sum, n) => sum + n.mealsLogged, 0) / recentNutrition.length)
        : 0,
      averageWater: recentNutrition.length > 0
        ? (recentNutrition.reduce((sum, n) => sum + n.waterIntake, 0) / recentNutrition.length).toFixed(1)
        : 0
    };

    return { weightStats, workoutStats, nutritionStats };
  };

  const renderModal = () => {
    const modalContent = {
      weight: {
        title: 'Registrar Peso',
        fields: [
          { key: 'weight', label: 'Peso (kg)', placeholder: '70.5', keyboardType: 'numeric' }
        ]
      },
      measurements: {
        title: 'Registrar Medidas',
        fields: [
          { key: 'chest', label: 'Peito (cm)', placeholder: '90', keyboardType: 'numeric' },
          { key: 'waist', label: 'Cintura (cm)', placeholder: '80', keyboardType: 'numeric' },
          { key: 'hip', label: 'Quadril (cm)', placeholder: '95', keyboardType: 'numeric' },
          { key: 'arm', label: 'Braço (cm)', placeholder: '35', keyboardType: 'numeric' },
          { key: 'thigh', label: 'Coxa (cm)', placeholder: '55', keyboardType: 'numeric' }
        ]
      },
      workout: {
        title: 'Registrar Treino',
        fields: [
          { key: 'type', label: 'Tipo de Treino', placeholder: 'Peito e Tríceps' },
          { key: 'duration', label: 'Duração (min)', placeholder: '45', keyboardType: 'numeric' },
          { key: 'exercises', label: 'Exercícios realizados', placeholder: '8', keyboardType: 'numeric' },
          { key: 'feeling', label: 'Como se sentiu?', placeholder: 'Ótimo' }
        ]
      },
      nutrition: {
        title: 'Registrar Alimentação',
        fields: [
          { key: 'mealsLogged', label: 'Refeições registradas', placeholder: '4', keyboardType: 'numeric' },
          { key: 'waterIntake', label: 'Água consumida (L)', placeholder: '2.5', keyboardType: 'numeric' },
          { key: 'feeling', label: 'Como se sentiu?', placeholder: 'Satisfeito' }
        ]
      }
    };

    const content = modalContent[modalType];
    if (!content) return null;

    return (
      <Modal
        visible={showModal}
        transparent={true}
        animationType="slide"
        onRequestClose={closeModal}
      >
        <View style={styles.modalOverlay}>
          <View style={styles.modalContent}>
            <Text style={styles.modalTitle}>{content.title}</Text>
            
            {content.fields.map((field) => (
              <View key={field.key} style={styles.inputContainer}>
                <Text style={styles.inputLabel}>{field.label}</Text>
                <TextInput
                  style={globalStyles.input}
                  placeholder={field.placeholder}
                  value={newEntry[field.key] || ''}
                  onChangeText={(text) => setNewEntry(prev => ({ ...prev, [field.key]: text }))}
                  keyboardType={field.keyboardType || 'default'}
                />
              </View>
            ))}
            
            <View style={styles.modalButtons}>
              <TouchableOpacity style={[globalStyles.button, styles.cancelButton]} onPress={closeModal}>
                <Text style={[globalStyles.buttonText, styles.cancelButtonText]}>Cancelar</Text>
              </TouchableOpacity>
              <TouchableOpacity style={globalStyles.button} onPress={addEntry}>
                <Text style={globalStyles.buttonText}>Salvar</Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </Modal>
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
      </SafeAreaView>
    );
  }

  const stats = calculateStats();

  return (
    <SafeAreaView style={globalStyles.container}>
      <ScrollView showsVerticalScrollIndicator={false}>
        {/* Resumo Geral */}
        <View style={[globalStyles.sectionContainer, globalStyles.cardProgress]}>
          <Text style={globalStyles.sectionTitle}>📊 Resumo do Progresso</Text>
          
          <View style={styles.statsGrid}>
            <View style={styles.statCard}>
              <Text style={styles.statNumber}>{stats.weightStats.current}kg</Text>
              <Text style={styles.statLabel}>Peso Atual</Text>
              {stats.weightStats.change !== 0 && (
                <Text style={[styles.statChange, {
                  color: stats.weightStats.change > 0 ? colors.red : colors.green.main
                }]}>
                  {stats.weightStats.change > 0 ? '+' : ''}{stats.weightStats.change.toFixed(1)}kg
                </Text>
              )}
            </View>
            
            <View style={styles.statCard}>
              <Text style={styles.statNumber}>{stats.workoutStats.totalWorkouts}</Text>
              <Text style={styles.statLabel}>Treinos (30d)</Text>
              <Text style={styles.statChange}>{stats.workoutStats.consistency}% consistência</Text>
            </View>
            
            <View style={styles.statCard}>
              <Text style={styles.statNumber}>{stats.workoutStats.averageDuration}min</Text>
              <Text style={styles.statLabel}>Duração Média</Text>
            </View>
            
            <View style={styles.statCard}>
              <Text style={styles.statNumber}>{stats.nutritionStats.averageWater}L</Text>
              <Text style={styles.statLabel}>Água Média (7d)</Text>
            </View>
          </View>
        </View>

        {/* Botões de Registro */}
        <View style={[globalStyles.sectionContainer, styles.actionsSection]}>
          <Text style={globalStyles.sectionTitle}>➕ Registrar Progresso</Text>
          
          <View style={styles.actionButtons}>
            <TouchableOpacity 
              style={[styles.actionButton, styles.weightButton]} 
              onPress={() => openModal('weight')}
            >
              <Text style={styles.actionButtonIcon}>⚖️</Text>
              <Text style={styles.actionButtonText}>Peso</Text>
            </TouchableOpacity>
            
            <TouchableOpacity 
              style={[styles.actionButton, styles.measureButton]} 
              onPress={() => openModal('measurements')}
            >
              <Text style={styles.actionButtonIcon}>📏</Text>
              <Text style={styles.actionButtonText}>Medidas</Text>
            </TouchableOpacity>
            
            <TouchableOpacity 
              style={[styles.actionButton, styles.workoutButton]} 
              onPress={() => openModal('workout')}
            >
              <Text style={styles.actionButtonIcon}>💪</Text>
              <Text style={styles.actionButtonText}>Treino</Text>
            </TouchableOpacity>
            
            <TouchableOpacity 
              style={[styles.actionButton, styles.nutritionButton]} 
              onPress={() => openModal('nutrition')}
            >
              <Text style={styles.actionButtonIcon}>🍎</Text>
              <Text style={styles.actionButtonText}>Alimentação</Text>
            </TouchableOpacity>
          </View>
        </View>

        {/* Histórico de Peso */}
        {progressData.weightHistory.length > 0 && (
          <View style={[globalStyles.sectionContainer, styles.historySection]}>
            <Text style={globalStyles.sectionTitle}>📈 Histórico de Peso</Text>
            
            {progressData.weightHistory.slice(-5).reverse().map((entry) => (
              <View key={entry.id} style={styles.historyItem}>
                <View style={styles.historyDate}>
                  <Text style={styles.historyDateText}>{new Date(entry.date).toLocaleDateString('pt-BR')}</Text>
                </View>
                <View style={styles.historyValue}>
                  <Text style={styles.historyValueText}>{entry.weight}kg</Text>
                </View>
              </View>
            ))}
          </View>
        )}

        {/* Histórico de Treinos */}
        {progressData.workoutHistory.length > 0 && (
          <View style={[globalStyles.sectionContainer, styles.historySection]}>
            <Text style={globalStyles.sectionTitle}>🏋️ Últimos Treinos</Text>
            
            {progressData.workoutHistory.slice(-5).reverse().map((entry) => (
              <View key={entry.id} style={styles.historyItem}>
                <View style={styles.historyInfo}>
                  <Text style={styles.historyTitle}>{entry.type}</Text>
                  <Text style={styles.historySubtitle}>
                    {new Date(entry.date).toLocaleDateString('pt-BR')} • {entry.duration}min • {entry.exercises} exercícios
                  </Text>
                </View>
                <View style={styles.historyFeeling}>
                  <Text style={styles.historyFeelingText}>{entry.feeling}</Text>
                </View>
              </View>
            ))}
          </View>
        )}

        {/* Motivação e Dicas */}
        <View style={[globalStyles.sectionContainer, styles.motivationSection]}>
          <Text style={globalStyles.sectionTitle}>🎯 Mantenha o Foco</Text>
          
          <View style={styles.motivationCard}>
            <Text style={styles.motivationIcon}>🔥</Text>
            <View style={styles.motivationContent}>
              <Text style={styles.motivationTitle}>Consistência é a chave!</Text>
              <Text style={styles.motivationText}>
                Pequenos progressos diários levam a grandes transformações. Continue registrando seu progresso!
              </Text>
            </View>
          </View>
          
          <View style={styles.motivationCard}>
            <Text style={styles.motivationIcon}>📊</Text>
            <View style={styles.motivationContent}>
              <Text style={styles.motivationTitle}>Acompanhe regularmente</Text>
              <Text style={styles.motivationText}>
                Registre seu peso semanalmente e suas medidas mensalmente para ver a evolução real.
              </Text>
            </View>
          </View>
          
          <View style={styles.motivationCard}>
            <Text style={styles.motivationIcon}>💪</Text>
            <View style={styles.motivationContent}>
              <Text style={styles.motivationTitle}>Celebre as vitórias</Text>
              <Text style={styles.motivationText}>
                Cada treino completado e cada meta alcançada merece ser celebrada!
              </Text>
            </View>
          </View>
        </View>

        {/* Disclaimer */}
        <View style={globalStyles.disclaimer}>
          <Text style={globalStyles.disclaimerText}>
            📝 O acompanhamento do progresso é uma ferramenta educativa. Para avaliação profissional, consulte um especialista.
          </Text>
        </View>
      </ScrollView>
      
      {renderModal()}
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  statsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    marginBottom: 16,
  },
  statCard: {
    width: '48%',
    alignItems: 'center',
    padding: 12,
    backgroundColor: colors.white,
    borderRadius: 8,
    marginBottom: 8,
    borderWidth: 1,
    borderColor: colors.orange.light,
  },
  statNumber: {
    fontSize: 20,
    fontWeight: 'bold',
    color: colors.orange.main,
  },
  statLabel: {
    fontSize: 12,
    color: colors.text.secondary,
    textAlign: 'center',
    marginTop: 4,
  },
  statChange: {
    fontSize: 10,
    marginTop: 2,
    fontWeight: '500',
  },
  actionsSection: {
    marginHorizontal: 16,
  },
  actionButtons: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
  },
  actionButton: {
    width: '48%',
    alignItems: 'center',
    padding: 16,
    borderRadius: 8,
    marginBottom: 8,
  },
  weightButton: {
    backgroundColor: colors.blue.background,
    borderColor: colors.blue.main,
    borderWidth: 1,
  },
  measureButton: {
    backgroundColor: colors.green.background,
    borderColor: colors.green.main,
    borderWidth: 1,
  },
  workoutButton: {
    backgroundColor: colors.orange.background,
    borderColor: colors.orange.main,
    borderWidth: 1,
  },
  nutritionButton: {
    backgroundColor: colors.primary + '20',
    borderColor: colors.primary,
    borderWidth: 1,
  },
  actionButtonIcon: {
    fontSize: 24,
    marginBottom: 8,
  },
  actionButtonText: {
    fontSize: 14,
    fontWeight: '600',
    color: colors.text.primary,
  },
  historySection: {
    marginHorizontal: 16,
    marginBottom: 16,
  },
  historyItem: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 12,
    backgroundColor: colors.background.secondary,
    borderRadius: 8,
    marginBottom: 8,
  },
  historyDate: {
    minWidth: 80,
  },
  historyDateText: {
    fontSize: 12,
    color: colors.text.hint,
  },
  historyValue: {
    flex: 1,
    alignItems: 'center',
  },
  historyValueText: {
    fontSize: 16,
    fontWeight: 'bold',
    color: colors.text.primary,
  },
  historyInfo: {
    flex: 1,
  },
  historyTitle: {
    fontSize: 14,
    fontWeight: '600',
    color: colors.text.primary,
  },
  historySubtitle: {
    fontSize: 12,
    color: colors.text.hint,
    marginTop: 2,
  },
  historyFeeling: {
    paddingHorizontal: 8,
    paddingVertical: 4,
    backgroundColor: colors.green.background,
    borderRadius: 12,
  },
  historyFeelingText: {
    fontSize: 11,
    color: colors.green.dark,
    fontWeight: '500',
  },
  motivationSection: {
    marginHorizontal: 16,
    marginBottom: 16,
  },
  motivationCard: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    padding: 12,
    backgroundColor: colors.background.secondary,
    borderRadius: 8,
    marginBottom: 12,
  },
  motivationIcon: {
    fontSize: 20,
    marginRight: 12,
    marginTop: 2,
  },
  motivationContent: {
    flex: 1,
  },
  motivationTitle: {
    fontSize: 14,
    fontWeight: '600',
    color: colors.text.primary,
    marginBottom: 4,
  },
  motivationText: {
    fontSize: 13,
    color: colors.text.secondary,
    lineHeight: 18,
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  modalContent: {
    backgroundColor: colors.white,
    borderRadius: 12,
    padding: 20,
    width: '90%',
    maxWidth: 400,
  },
  modalTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: colors.text.primary,
    textAlign: 'center',
    marginBottom: 20,
  },
  inputContainer: {
    marginBottom: 16,
  },
  inputLabel: {
    fontSize: 14,
    fontWeight: '500',
    color: colors.text.primary,
    marginBottom: 8,
  },
  modalButtons: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 20,
  },
  cancelButton: {
    backgroundColor: colors.background.secondary,
    marginRight: 8,
    flex: 1,
  },
  cancelButtonText: {
    color: colors.text.primary,
  },
});

export default ProgressScreen;