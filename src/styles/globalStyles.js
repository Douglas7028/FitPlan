import { StyleSheet } from 'react-native';
import { colors } from './colors';

export const globalStyles = StyleSheet.create({
  // Container principal
  container: {
    flex: 1,
    backgroundColor: colors.background.primary,
    padding: 16,
  },
  
  // Containers de seção
  sectionContainer: {
    backgroundColor: colors.background.card,
    borderRadius: 12,
    padding: 16,
    marginVertical: 8,
    shadowColor: colors.black,
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 3.84,
    elevation: 5,
  },
  
  // Cards coloridos por categoria
  cardNutrition: {
    backgroundColor: colors.green.background,
    borderLeftWidth: 4,
    borderLeftColor: colors.green.main,
  },
  
  cardWorkout: {
    backgroundColor: colors.blue.background,
    borderLeftWidth: 4,
    borderLeftColor: colors.blue.main,
  },
  
  cardProgress: {
    backgroundColor: colors.orange.background,
    borderLeftWidth: 4,
    borderLeftColor: colors.orange.main,
  },
  
  // Títulos
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    color: colors.text.primary,
    marginBottom: 8,
  },
  
  subtitle: {
    fontSize: 18,
    fontWeight: '600',
    color: colors.text.primary,
    marginBottom: 6,
  },
  
  sectionTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: colors.text.primary,
    marginBottom: 12,
  },
  
  // Textos
  bodyText: {
    fontSize: 14,
    color: colors.text.secondary,
    lineHeight: 20,
  },
  
  captionText: {
    fontSize: 12,
    color: colors.text.hint,
    fontStyle: 'italic',
  },
  
  // Botões
  primaryButton: {
    backgroundColor: colors.primary,
    paddingVertical: 12,
    paddingHorizontal: 24,
    borderRadius: 8,
    alignItems: 'center',
    marginVertical: 8,
  },
  
  secondaryButton: {
    backgroundColor: colors.secondary,
    paddingVertical: 12,
    paddingHorizontal: 24,
    borderRadius: 8,
    alignItems: 'center',
    marginVertical: 8,
  },
  
  outlineButton: {
    borderWidth: 2,
    borderColor: colors.primary,
    paddingVertical: 10,
    paddingHorizontal: 24,
    borderRadius: 8,
    alignItems: 'center',
    marginVertical: 8,
    backgroundColor: 'transparent',
  },
  
  buttonText: {
    color: colors.white,
    fontSize: 16,
    fontWeight: '600',
  },
  
  outlineButtonText: {
    color: colors.primary,
    fontSize: 16,
    fontWeight: '600',
  },
  
  // Inputs
  input: {
    borderWidth: 1,
    borderColor: colors.gray.main,
    borderRadius: 8,
    paddingVertical: 12,
    paddingHorizontal: 16,
    fontSize: 16,
    backgroundColor: colors.white,
    marginVertical: 6,
  },
  
  inputLabel: {
    fontSize: 14,
    fontWeight: '500',
    color: colors.text.primary,
    marginBottom: 4,
  },
  
  // Layout helpers
  row: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  
  spaceBetween: {
    justifyContent: 'space-between',
  },
  
  center: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  
  // Espaçamentos
  marginSmall: {
    margin: 8,
  },
  
  marginMedium: {
    margin: 16,
  },
  
  paddingSmall: {
    padding: 8,
  },
  
  paddingMedium: {
    padding: 16,
  },
  
  // Disclaimer
  disclaimer: {
    backgroundColor: colors.warning,
    padding: 12,
    borderRadius: 8,
    marginVertical: 16,
  },
  
  disclaimerText: {
    color: colors.white,
    fontSize: 12,
    textAlign: 'center',
    fontWeight: '500',
  },
});