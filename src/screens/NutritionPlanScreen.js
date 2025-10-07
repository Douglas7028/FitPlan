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

const NutritionPlanScreen = ({ navigation }) => {
  const [userData, setUserData] = useState(null);
  const [showExplanations, setShowExplanations] = useState({});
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

  const { personalInfo, nutritionPlan } = userData;
  const { tmb, tdee, targetCalories, macros, waterNeeds, explanations } = nutritionPlan;

  const mealSuggestions = {
    breakfast: [
      {
        name: 'Aveia com frutas',
        calories: Math.round(targetCalories * 0.25),
        description: '60g aveia + 1 banana + 200ml leite desnatado + 1 colher mel',
        macros: { protein: Math.round(macros.protein * 0.2), carbs: Math.round(macros.carbs * 0.3), fats: Math.round(macros.fats * 0.15) }
      },
      {
        name: 'Omelete com pão integral',
        calories: Math.round(targetCalories * 0.25),
        description: '2 ovos + 2 fatias pão integral + 1 fatia queijo branco',
        macros: { protein: Math.round(macros.protein * 0.25), carbs: Math.round(macros.carbs * 0.25), fats: Math.round(macros.fats * 0.2) }
      }
    ],
    lunch: [
      {
        name: 'Prato balanceado',
        calories: Math.round(targetCalories * 0.35),
        description: '150g frango grelhado + 100g arroz integral + 100g feijão + salada',
        macros: { protein: Math.round(macros.protein * 0.4), carbs: Math.round(macros.carbs * 0.4), fats: Math.round(macros.fats * 0.3) }
      },
      {
        name: 'Peixe com batata doce',
        calories: Math.round(targetCalories * 0.35),
        description: '150g salmão + 150g batata doce + brócolis + azeite',
        macros: { protein: Math.round(macros.protein * 0.35), carbs: Math.round(macros.carbs * 0.35), fats: Math.round(macros.fats * 0.4) }
      }
    ],
    dinner: [
      {
        name: 'Jantar leve',
        calories: Math.round(targetCalories * 0.25),
        description: '120g peito de peru + salada verde + 1 fatia pão integral',
        macros: { protein: Math.round(macros.protein * 0.25), carbs: Math.round(macros.carbs * 0.2), fats: Math.round(macros.fats * 0.25) }
      },
      {
        name: 'Sopa nutritiva',
        calories: Math.round(targetCalories * 0.25),
        description: 'Sopa de legumes com frango desfiado + 1 pão francês',
        macros: { protein: Math.round(macros.protein * 0.2), carbs: Math.round(macros.carbs * 0.25), fats: Math.round(macros.fats * 0.2) }
      }
    ],
    snacks: [
      {
        name: 'Lanche proteico',
        calories: Math.round(targetCalories * 0.15),
        description: '1 iogurte grego + 1 colher granola + frutas vermelhas',
        macros: { protein: Math.round(macros.protein * 0.15), carbs: Math.round(macros.carbs * 0.15), fats: Math.round(macros.fats * 0.15) }
      },
      {
        name: 'Mix de castanhas',
        calories: Math.round(targetCalories * 0.15),
        description: '30g mix de castanhas + 1 fruta média',
        macros: { protein: Math.round(macros.protein * 0.1), carbs: Math.round(macros.carbs * 0.1), fats: Math.round(macros.fats * 0.25) }
      }
    ]
  };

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

  const renderMealSection = (mealKey, title, icon, meals) => (
    <View style={[globalStyles.sectionContainer, styles.mealSection]}>
      <View style={styles.mealHeader}>
        <Text style={styles.mealIcon}>{icon}</Text>
        <Text style={globalStyles.sectionTitle}>{title}</Text>
      </View>
      
      {meals.map((meal, index) => (
        <View key={index} style={styles.mealOption}>
          <View style={styles.mealInfo}>
            <Text style={styles.mealName}>{meal.name}</Text>
            <Text style={styles.mealDescription}>{meal.description}</Text>
            
            <View style={styles.mealMacros}>
              <View style={styles.macroItem}>
                <Text style={styles.macroValue}>{meal.macros.protein}g</Text>
                <Text style={styles.macroLabel}>Proteína</Text>
              </View>
              <View style={styles.macroItem}>
                <Text style={styles.macroValue}>{meal.macros.carbs}g</Text>
                <Text style={styles.macroLabel}>Carboidratos</Text>
              </View>
              <View style={styles.macroItem}>
                <Text style={styles.macroValue}>{meal.macros.fats}g</Text>
                <Text style={styles.macroLabel}>Gorduras</Text>
              </View>
            </View>
          </View>
          
          <View style={styles.mealCalories}>
            <Text style={styles.caloriesNumber}>{meal.calories}</Text>
            <Text style={styles.caloriesLabel}>kcal</Text>
          </View>
        </View>
      ))}
    </View>
  );

  return (
    <SafeAreaView style={globalStyles.container}>
      <ScrollView showsVerticalScrollIndicator={false}>
        {/* Resumo dos cálculos */}
        <View style={[globalStyles.sectionContainer, globalStyles.cardNutrition]}>
          <Text style={globalStyles.sectionTitle}>📊 Seus Cálculos Nutricionais</Text>
          
          <View style={styles.calculationsGrid}>
            <View style={styles.calculationItem}>
              <Text style={styles.calculationNumber}>{tmb}</Text>
              <Text style={styles.calculationLabel}>TMB (kcal)</Text>
              <Text style={styles.calculationDesc}>Taxa Metabólica Basal</Text>
            </View>
            
            <View style={styles.calculationItem}>
              <Text style={styles.calculationNumber}>{tdee}</Text>
              <Text style={styles.calculationLabel}>TDEE (kcal)</Text>
              <Text style={styles.calculationDesc}>Gasto Total Diário</Text>
            </View>
            
            <View style={styles.calculationItem}>
              <Text style={styles.calculationNumber}>{targetCalories}</Text>
              <Text style={styles.calculationLabel}>Meta (kcal)</Text>
              <Text style={styles.calculationDesc}>Calorias alvo</Text>
            </View>
            
            <View style={styles.calculationItem}>
              <Text style={styles.calculationNumber}>{waterNeeds}L</Text>
              <Text style={styles.calculationLabel}>Água</Text>
              <Text style={styles.calculationDesc}>Necessidade diária</Text>
            </View>
          </View>
          
          {renderExplanationButton('calculations', 'estes cálculos')}
          {showExplanations.calculations && (
            <View style={styles.explanationBox}>
              <Text style={styles.explanationText}>{explanations.tmb}</Text>
              <Text style={styles.explanationText}>{explanations.tdee}</Text>
              <Text style={styles.explanationText}>{explanations.targetCalories}</Text>
            </View>
          )}
        </View>

        {/* Distribuição de Macronutrientes */}
        <View style={[globalStyles.sectionContainer, styles.macrosSection]}>
          <Text style={globalStyles.sectionTitle}>🥄 Distribuição de Macronutrientes</Text>
          
          <View style={styles.macrosContainer}>
            <View style={[styles.macroCard, styles.proteinCard]}>
              <Text style={styles.macroCardNumber}>{macros.protein}g</Text>
              <Text style={styles.macroCardLabel}>Proteína</Text>
              <Text style={styles.macroCardPercent}>{Math.round((macros.protein * 4 / targetCalories) * 100)}%</Text>
            </View>
            
            <View style={[styles.macroCard, styles.carbCard]}>
              <Text style={styles.macroCardNumber}>{macros.carbs}g</Text>
              <Text style={styles.macroCardLabel}>Carboidratos</Text>
              <Text style={styles.macroCardPercent}>{Math.round((macros.carbs * 4 / targetCalories) * 100)}%</Text>
            </View>
            
            <View style={[styles.macroCard, styles.fatCard]}>
              <Text style={styles.macroCardNumber}>{macros.fats}g</Text>
              <Text style={styles.macroCardLabel}>Gorduras</Text>
              <Text style={styles.macroCardPercent}>{Math.round((macros.fats * 9 / targetCalories) * 100)}%</Text>
            </View>
          </View>
          
          {renderExplanationButton('macros', 'esta distribuição')}
          {showExplanations.macros && (
            <View style={styles.explanationBox}>
              <Text style={styles.explanationText}>{explanations.macros}</Text>
              <Text style={styles.explanationText}>
                💡 Proteínas: 4 kcal/g - Constroem e reparam músculos
              </Text>
              <Text style={styles.explanationText}>
                💡 Carboidratos: 4 kcal/g - Principal fonte de energia
              </Text>
              <Text style={styles.explanationText}>
                💡 Gorduras: 9 kcal/g - Hormônios e absorção de vitaminas
              </Text>
            </View>
          )}
        </View>

        {/* Sugestões de Refeições */}
        <Text style={[globalStyles.title, { paddingHorizontal: 16, marginTop: 8 }]}>🍽️ Sugestões de Refeições</Text>
        
        {renderMealSection('breakfast', 'Café da Manhã', '🌅', mealSuggestions.breakfast)}
        {renderMealSection('lunch', 'Almoço', '☀️', mealSuggestions.lunch)}
        {renderMealSection('snacks', 'Lanches', '🍎', mealSuggestions.snacks)}
        {renderMealSection('dinner', 'Jantar', '🌙', mealSuggestions.dinner)}

        {/* Dicas importantes */}
        <View style={[globalStyles.sectionContainer, styles.tipsSection]}>
          <Text style={globalStyles.sectionTitle}>💡 Dicas Importantes</Text>
          
          <View style={styles.tip}>
            <Text style={styles.tipIcon}>🥤</Text>
            <Text style={styles.tipText}>
              Beba {waterNeeds}L de água por dia. A hidratação adequada é essencial para o metabolismo.
            </Text>
          </View>
          
          <View style={styles.tip}>
            <Text style={styles.tipIcon}>⏰</Text>
            <Text style={styles.tipText}>
              Faça refeições regulares a cada 3-4 horas para manter o metabolismo ativo.
            </Text>
          </View>
          
          <View style={styles.tip}>
            <Text style={styles.tipIcon}>🔄</Text>
            <Text style={styles.tipText}>
              Varie os alimentos para garantir todos os nutrientes necessários.
            </Text>
          </View>
          
          <View style={styles.tip}>
            <Text style={styles.tipIcon}>📏</Text>
            <Text style={styles.tipText}>
              Use uma balança de alimentos para ser mais preciso nas porções inicialmente.
            </Text>
          </View>
        </View>

        {/* Disclaimer */}
        <View style={globalStyles.disclaimer}>
          <Text style={globalStyles.disclaimerText}>
            ⚠️ Estas são sugestões educativas baseadas em cálculos padrão. Para um plano alimentar específico, consulte um nutricionista.
          </Text>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  calculationsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    marginBottom: 16,
  },
  calculationItem: {
    width: '48%',
    alignItems: 'center',
    marginBottom: 16,
    padding: 12,
    backgroundColor: colors.white,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: colors.green.light,
  },
  calculationNumber: {
    fontSize: 20,
    fontWeight: 'bold',
    color: colors.green.dark,
  },
  calculationLabel: {
    fontSize: 14,
    fontWeight: '600',
    color: colors.text.primary,
    marginTop: 4,
  },
  calculationDesc: {
    fontSize: 11,
    color: colors.text.hint,
    textAlign: 'center',
  },
  macrosSection: {
    marginHorizontal: 16,
  },
  macrosContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 16,
  },
  macroCard: {
    flex: 1,
    alignItems: 'center',
    padding: 16,
    borderRadius: 8,
    marginHorizontal: 4,
  },
  proteinCard: {
    backgroundColor: colors.blue.background,
    borderColor: colors.blue.main,
    borderWidth: 1,
  },
  carbCard: {
    backgroundColor: colors.orange.background,
    borderColor: colors.orange.main,
    borderWidth: 1,
  },
  fatCard: {
    backgroundColor: colors.green.background,
    borderColor: colors.green.main,
    borderWidth: 1,
  },
  macroCardNumber: {
    fontSize: 18,
    fontWeight: 'bold',
    color: colors.text.primary,
  },
  macroCardLabel: {
    fontSize: 12,
    color: colors.text.secondary,
    marginTop: 4,
  },
  macroCardPercent: {
    fontSize: 10,
    color: colors.text.hint,
    marginTop: 2,
  },
  mealSection: {
    marginHorizontal: 16,
    marginBottom: 16,
  },
  mealHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 12,
  },
  mealIcon: {
    fontSize: 20,
    marginRight: 8,
  },
  mealOption: {
    flexDirection: 'row',
    backgroundColor: colors.background.secondary,
    borderRadius: 8,
    padding: 12,
    marginBottom: 8,
  },
  mealInfo: {
    flex: 1,
  },
  mealName: {
    fontSize: 16,
    fontWeight: '600',
    color: colors.text.primary,
    marginBottom: 4,
  },
  mealDescription: {
    fontSize: 13,
    color: colors.text.secondary,
    marginBottom: 8,
  },
  mealMacros: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  macroItem: {
    alignItems: 'center',
  },
  macroValue: {
    fontSize: 12,
    fontWeight: 'bold',
    color: colors.text.primary,
  },
  macroLabel: {
    fontSize: 10,
    color: colors.text.hint,
  },
  mealCalories: {
    alignItems: 'center',
    justifyContent: 'center',
    minWidth: 60,
  },
  caloriesNumber: {
    fontSize: 16,
    fontWeight: 'bold',
    color: colors.primary,
  },
  caloriesLabel: {
    fontSize: 10,
    color: colors.text.hint,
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
  tipsSection: {
    marginHorizontal: 16,
    marginBottom: 16,
  },
  tip: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    marginBottom: 12,
  },
  tipIcon: {
    fontSize: 16,
    marginRight: 12,
    marginTop: 2,
  },
  tipText: {
    flex: 1,
    fontSize: 14,
    color: colors.text.secondary,
    lineHeight: 20,
  },
});

export default NutritionPlanScreen;