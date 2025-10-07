import React from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  SafeAreaView,
  Image,
} from 'react-native';
import { colors } from '../styles/colors';
import { globalStyles } from '../styles/globalStyles';

const WelcomeScreen = ({ navigation }) => {
  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.content}>
        {/* Logo/Ícone do App */}
        <View style={styles.logoContainer}>
          <View style={styles.logo}>
            <Text style={styles.logoText}>💪</Text>
          </View>
          <Text style={styles.appName}>FitPlan</Text>
          <Text style={styles.tagline}>Seu guia educativo para saúde e fitness</Text>
        </View>

        {/* Descrição principal */}
        <View style={styles.descriptionContainer}>
          <Text style={styles.description}>
            Aprenda a calcular suas necessidades nutricionais e criar treinos personalizados de forma educativa e prática.
          </Text>
          
          <View style={styles.featuresContainer}>
            <View style={styles.feature}>
              <Text style={styles.featureIcon}>🥗</Text>
              <Text style={styles.featureText}>Planos alimentares educativos</Text>
            </View>
            
            <View style={styles.feature}>
              <Text style={styles.featureIcon}>🏋️</Text>
              <Text style={styles.featureText}>Treinos personalizados</Text>
            </View>
            
            <View style={styles.feature}>
              <Text style={styles.featureIcon}>📊</Text>
              <Text style={styles.featureText}>Acompanhamento de evolução</Text>
            </View>
          </View>
        </View>

        {/* Disclaimer */}
        <View style={globalStyles.disclaimer}>
          <Text style={globalStyles.disclaimerText}>
            ⚠️ Conteúdo educativo - Não substitui acompanhamento profissional
          </Text>
        </View>

        {/* Botão de início */}
        <TouchableOpacity
          style={styles.startButton}
          onPress={() => navigation.navigate('Assessment')}
          activeOpacity={0.8}
        >
          <Text style={styles.startButtonText}>Começar Avaliação</Text>
        </TouchableOpacity>

        {/* Informação adicional */}
        <Text style={styles.footerText}>
          Leva apenas 3 minutos para criar seu plano personalizado
        </Text>
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background.primary,
  },
  content: {
    flex: 1,
    paddingHorizontal: 24,
    justifyContent: 'space-between',
    paddingTop: 60,
    paddingBottom: 40,
  },
  logoContainer: {
    alignItems: 'center',
    marginBottom: 40,
  },
  logo: {
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: colors.primary,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 16,
    shadowColor: colors.black,
    shadowOffset: {
      width: 0,
      height: 4,
    },
    shadowOpacity: 0.3,
    shadowRadius: 4.65,
    elevation: 8,
  },
  logoText: {
    fontSize: 40,
  },
  appName: {
    fontSize: 32,
    fontWeight: 'bold',
    color: colors.text.primary,
    marginBottom: 8,
  },
  tagline: {
    fontSize: 16,
    color: colors.text.secondary,
    textAlign: 'center',
  },
  descriptionContainer: {
    flex: 1,
    justifyContent: 'center',
  },
  description: {
    fontSize: 18,
    color: colors.text.primary,
    textAlign: 'center',
    lineHeight: 26,
    marginBottom: 40,
  },
  featuresContainer: {
    marginBottom: 20,
  },
  feature: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 16,
    paddingHorizontal: 20,
  },
  featureIcon: {
    fontSize: 24,
    marginRight: 16,
  },
  featureText: {
    fontSize: 16,
    color: colors.text.primary,
    flex: 1,
  },
  startButton: {
    backgroundColor: colors.primary,
    paddingVertical: 16,
    paddingHorizontal: 32,
    borderRadius: 12,
    alignItems: 'center',
    marginBottom: 16,
    shadowColor: colors.black,
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
    elevation: 5,
  },
  startButtonText: {
    color: colors.white,
    fontSize: 18,
    fontWeight: 'bold',
  },
  footerText: {
    fontSize: 14,
    color: colors.text.hint,
    textAlign: 'center',
  },
});

export default WelcomeScreen;