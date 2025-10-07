import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  SafeAreaView,
  ScrollView,
  Alert,
} from 'react-native';
import { colors } from '../styles/colors';
import { globalStyles } from '../styles/globalStyles';
import AsyncStorage from '@react-native-async-storage/async-storage';
import {
  calculateTMB,
  calculateTDEE,
  calculateTargetCalories,
  calculateMacros,
  calculateWaterNeeds,
  generateExplanations,
} from '../services/nutritionCalculator';
import { generateWorkout, generateWorkoutExplanations } from '../services/workoutGenerator';

const AssessmentScreen = ({ navigation }) => {
  const [currentStep, setCurrentStep] = useState(1);
  const [formData, setFormData] = useState({
    // Dados pessoais
    name: '',
    age: '',
    gender: '',
    weight: '',
    height: '',
    
    // Nível de atividade e objetivo
    activityLevel: '',
    goal: '',
    
    // Preferências de treino
    daysPerWeek: '',
    timePerSession: '',
    equipment: '',
    experience: '',
  });

  const totalSteps = 4;

  const updateFormData = (field, value) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const nextStep = () => {
    if (validateCurrentStep()) {
      if (currentStep < totalSteps) {
        setCurrentStep(currentStep + 1);
      } else {
        generatePlans();
      }
    }
  };

  const prevStep = () => {
    if (currentStep > 1) {
      setCurrentStep(currentStep - 1);
    }
  };

  const validateCurrentStep = () => {
    switch (currentStep) {
      case 1:
        if (!formData.name || !formData.age || !formData.gender) {
          Alert.alert('Erro', 'Por favor, preencha todos os campos.');
          return false;
        }
        if (isNaN(formData.age) || formData.age < 18 || formData.age > 80) {
          Alert.alert('Erro', 'Idade deve ser entre 18 e 80 anos.');
          return false;
        }
        return true;
      case 2:
        if (!formData.weight || !formData.height) {
          Alert.alert('Erro', 'Por favor, preencha peso e altura.');
          return false;
        }
        if (isNaN(formData.weight) || isNaN(formData.height)) {
          Alert.alert('Erro', 'Peso e altura devem ser números válidos.');
          return false;
        }
        return true;
      case 3:
        if (!formData.activityLevel || !formData.goal) {
          Alert.alert('Erro', 'Por favor, selecione nível de atividade e objetivo.');
          return false;
        }
        return true;
      case 4:
        if (!formData.daysPerWeek || !formData.timePerSession || !formData.equipment || !formData.experience) {
          Alert.alert('Erro', 'Por favor, preencha todas as preferências de treino.');
          return false;
        }
        return true;
      default:
        return true;
    }
  };

  const generatePlans = async () => {
    try {
      // Cálculos nutricionais
      const tmb = calculateTMB(
        parseFloat(formData.weight),
        parseFloat(formData.height),
        parseInt(formData.age),
        formData.gender
      );
      
      const tdee = calculateTDEE(tmb, formData.activityLevel);
      const targetCalories = calculateTargetCalories(tdee, formData.goal);
      const macros = calculateMacros(targetCalories, formData.goal);
      const waterNeeds = calculateWaterNeeds(parseFloat(formData.weight), formData.activityLevel);
      
      const nutritionResults = {
        tmb,
        tdee,
        targetCalories,
        macros,
        waterNeeds
      };
      
      const nutritionExplanations = generateExplanations(formData, nutritionResults);
      
      // Geração de treino
      const workoutPlan = generateWorkout({
        level: formData.experience,
        daysPerWeek: parseInt(formData.daysPerWeek),
        equipment: formData.equipment,
        goal: formData.goal,
        timePerSession: parseInt(formData.timePerSession)
      });
      
      const workoutExplanations = generateWorkoutExplanations(workoutPlan);
      
      // Salvar dados
      const userData = {
        personalInfo: formData,
        nutritionPlan: {
          ...nutritionResults,
          explanations: nutritionExplanations
        },
        workoutPlan: {
          ...workoutPlan,
          explanations: workoutExplanations
        },
        createdAt: new Date().toISOString()
      };
      
      await AsyncStorage.setItem('userData', JSON.stringify(userData));
      
      // Navegar para tela principal
      navigation.navigate('Home');
      
    } catch (error) {
      Alert.alert('Erro', 'Ocorreu um erro ao gerar seus planos. Tente novamente.');
      console.error('Error generating plans:', error);
    }
  };

  const renderProgressBar = () => (
    <View style={styles.progressContainer}>
      <View style={styles.progressBar}>
        <View 
          style={[
            styles.progressFill, 
            { width: `${(currentStep / totalSteps) * 100}%` }
          ]} 
        />
      </View>
      <Text style={styles.progressText}>{currentStep} de {totalSteps}</Text>
    </View>
  );

  const renderStep1 = () => (
    <View style={styles.stepContainer}>
      <Text style={globalStyles.title}>Informações Pessoais</Text>
      
      <Text style={globalStyles.inputLabel}>Nome</Text>
      <TextInput
        style={globalStyles.input}
        value={formData.name}
        onChangeText={(value) => updateFormData('name', value)}
        placeholder="Seu nome"
      />
      
      <Text style={globalStyles.inputLabel}>Idade</Text>
      <TextInput
        style={globalStyles.input}
        value={formData.age}
        onChangeText={(value) => updateFormData('age', value)}
        placeholder="Sua idade"
        keyboardType="numeric"
      />
      
      <Text style={globalStyles.inputLabel}>Sexo</Text>
      <View style={styles.optionsContainer}>
        <TouchableOpacity
          style={[
            styles.optionButton,
            formData.gender === 'male' && styles.optionButtonSelected
          ]}
          onPress={() => updateFormData('gender', 'male')}
        >
          <Text style={[
            styles.optionText,
            formData.gender === 'male' && styles.optionTextSelected
          ]}>Masculino</Text>
        </TouchableOpacity>
        
        <TouchableOpacity
          style={[
            styles.optionButton,
            formData.gender === 'female' && styles.optionButtonSelected
          ]}
          onPress={() => updateFormData('gender', 'female')}
        >
          <Text style={[
            styles.optionText,
            formData.gender === 'female' && styles.optionTextSelected
          ]}>Feminino</Text>
        </TouchableOpacity>
      </View>
    </View>
  );

  const renderStep2 = () => (
    <View style={styles.stepContainer}>
      <Text style={globalStyles.title}>Medidas Corporais</Text>
      
      <Text style={globalStyles.inputLabel}>Peso (kg)</Text>
      <TextInput
        style={globalStyles.input}
        value={formData.weight}
        onChangeText={(value) => updateFormData('weight', value)}
        placeholder="Ex: 70"
        keyboardType="numeric"
      />
      
      <Text style={globalStyles.inputLabel}>Altura (cm)</Text>
      <TextInput
        style={globalStyles.input}
        value={formData.height}
        onChangeText={(value) => updateFormData('height', value)}
        placeholder="Ex: 175"
        keyboardType="numeric"
      />
      
      <Text style={globalStyles.captionText}>
        💡 Essas medidas são usadas para calcular sua Taxa Metabólica Basal (TMB) - a energia que seu corpo gasta em repouso.
      </Text>
    </View>
  );

  const renderStep3 = () => (
    <View style={styles.stepContainer}>
      <Text style={globalStyles.title}>Atividade e Objetivo</Text>
      
      <Text style={globalStyles.inputLabel}>Nível de Atividade Atual</Text>
      <View style={styles.optionsContainer}>
        {[
          { key: 'sedentary', label: 'Sedentário', desc: 'Pouco ou nenhum exercício' },
          { key: 'light', label: 'Leve', desc: '1-3 dias/semana' },
          { key: 'moderate', label: 'Moderado', desc: '3-5 dias/semana' },
          { key: 'active', label: 'Ativo', desc: '6-7 dias/semana' },
        ].map((option) => (
          <TouchableOpacity
            key={option.key}
            style={[
              styles.optionButton,
              formData.activityLevel === option.key && styles.optionButtonSelected
            ]}
            onPress={() => updateFormData('activityLevel', option.key)}
          >
            <Text style={[
              styles.optionText,
              formData.activityLevel === option.key && styles.optionTextSelected
            ]}>{option.label}</Text>
            <Text style={styles.optionDesc}>{option.desc}</Text>
          </TouchableOpacity>
        ))}
      </View>
      
      <Text style={globalStyles.inputLabel}>Seu Objetivo</Text>
      <View style={styles.optionsContainer}>
        {[
          { key: 'lose', label: 'Perder Peso', desc: 'Déficit calórico' },
          { key: 'maintain', label: 'Manter Peso', desc: 'Equilíbrio calórico' },
          { key: 'gain', label: 'Ganhar Massa', desc: 'Superávit calórico' },
        ].map((option) => (
          <TouchableOpacity
            key={option.key}
            style={[
              styles.optionButton,
              formData.goal === option.key && styles.optionButtonSelected
            ]}
            onPress={() => updateFormData('goal', option.key)}
          >
            <Text style={[
              styles.optionText,
              formData.goal === option.key && styles.optionTextSelected
            ]}>{option.label}</Text>
            <Text style={styles.optionDesc}>{option.desc}</Text>
          </TouchableOpacity>
        ))}
      </View>
    </View>
  );

  const renderStep4 = () => (
    <View style={styles.stepContainer}>
      <Text style={globalStyles.title}>Preferências de Treino</Text>
      
      <Text style={globalStyles.inputLabel}>Dias por semana</Text>
      <View style={styles.optionsContainer}>
        {['2', '3', '4', '5'].map((days) => (
          <TouchableOpacity
            key={days}
            style={[
              styles.optionButton,
              formData.daysPerWeek === days && styles.optionButtonSelected
            ]}
            onPress={() => updateFormData('daysPerWeek', days)}
          >
            <Text style={[
              styles.optionText,
              formData.daysPerWeek === days && styles.optionTextSelected
            ]}>{days} dias</Text>
          </TouchableOpacity>
        ))}
      </View>
      
      <Text style={globalStyles.inputLabel}>Tempo por sessão</Text>
      <View style={styles.optionsContainer}>
        {[
          { key: '30', label: '30 min' },
          { key: '45', label: '45 min' },
          { key: '60', label: '60 min' },
        ].map((option) => (
          <TouchableOpacity
            key={option.key}
            style={[
              styles.optionButton,
              formData.timePerSession === option.key && styles.optionButtonSelected
            ]}
            onPress={() => updateFormData('timePerSession', option.key)}
          >
            <Text style={[
              styles.optionText,
              formData.timePerSession === option.key && styles.optionTextSelected
            ]}>{option.label}</Text>
          </TouchableOpacity>
        ))}
      </View>
      
      <Text style={globalStyles.inputLabel}>Equipamento disponível</Text>
      <View style={styles.optionsContainer}>
        {[
          { key: 'bodyweight', label: 'Peso Corporal', desc: 'Apenas o corpo' },
          { key: 'dumbbell', label: 'Halteres', desc: 'Halteres em casa' },
          { key: 'gym', label: 'Academia', desc: 'Equipamentos completos' },
        ].map((option) => (
          <TouchableOpacity
            key={option.key}
            style={[
              styles.optionButton,
              formData.equipment === option.key && styles.optionButtonSelected
            ]}
            onPress={() => updateFormData('equipment', option.key)}
          >
            <Text style={[
              styles.optionText,
              formData.equipment === option.key && styles.optionTextSelected
            ]}>{option.label}</Text>
            <Text style={styles.optionDesc}>{option.desc}</Text>
          </TouchableOpacity>
        ))}
      </View>
      
      <Text style={globalStyles.inputLabel}>Experiência com exercícios</Text>
      <View style={styles.optionsContainer}>
        {[
          { key: 'beginner', label: 'Iniciante', desc: '0-6 meses' },
          { key: 'intermediate', label: 'Intermediário', desc: '6+ meses' },
        ].map((option) => (
          <TouchableOpacity
            key={option.key}
            style={[
              styles.optionButton,
              formData.experience === option.key && styles.optionButtonSelected
            ]}
            onPress={() => updateFormData('experience', option.key)}
          >
            <Text style={[
              styles.optionText,
              formData.experience === option.key && styles.optionTextSelected
            ]}>{option.label}</Text>
            <Text style={styles.optionDesc}>{option.desc}</Text>
          </TouchableOpacity>
        ))}
      </View>
    </View>
  );

  const renderCurrentStep = () => {
    switch (currentStep) {
      case 1: return renderStep1();
      case 2: return renderStep2();
      case 3: return renderStep3();
      case 4: return renderStep4();
      default: return renderStep1();
    }
  };

  return (
    <SafeAreaView style={globalStyles.container}>
      {renderProgressBar()}
      
      <ScrollView style={styles.scrollContainer} showsVerticalScrollIndicator={false}>
        {renderCurrentStep()}
      </ScrollView>
      
      <View style={styles.buttonContainer}>
        {currentStep > 1 && (
          <TouchableOpacity style={globalStyles.outlineButton} onPress={prevStep}>
            <Text style={globalStyles.outlineButtonText}>Voltar</Text>
          </TouchableOpacity>
        )}
        
        <TouchableOpacity style={globalStyles.primaryButton} onPress={nextStep}>
          <Text style={globalStyles.buttonText}>
            {currentStep === totalSteps ? 'Gerar Planos' : 'Próximo'}
          </Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  scrollContainer: {
    flex: 1,
  },
  progressContainer: {
    paddingHorizontal: 16,
    paddingVertical: 16,
  },
  progressBar: {
    height: 4,
    backgroundColor: colors.gray.light,
    borderRadius: 2,
    marginBottom: 8,
  },
  progressFill: {
    height: '100%',
    backgroundColor: colors.primary,
    borderRadius: 2,
  },
  progressText: {
    fontSize: 12,
    color: colors.text.secondary,
    textAlign: 'center',
  },
  stepContainer: {
    padding: 16,
  },
  optionsContainer: {
    marginVertical: 8,
  },
  optionButton: {
    borderWidth: 1,
    borderColor: colors.gray.main,
    borderRadius: 8,
    padding: 12,
    marginVertical: 4,
    backgroundColor: colors.white,
  },
  optionButtonSelected: {
    borderColor: colors.primary,
    backgroundColor: colors.green.background,
  },
  optionText: {
    fontSize: 16,
    color: colors.text.primary,
    fontWeight: '500',
  },
  optionTextSelected: {
    color: colors.primary,
  },
  optionDesc: {
    fontSize: 12,
    color: colors.text.hint,
    marginTop: 2,
  },
  buttonContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    padding: 16,
    backgroundColor: colors.white,
    borderTopWidth: 1,
    borderTopColor: colors.gray.light,
  },
});

export default AssessmentScreen;