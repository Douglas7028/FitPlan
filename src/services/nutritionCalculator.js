// Serviço para cálculos nutricionais educativos

/**
 * Calcula a Taxa Metabólica Basal (TMB) usando a fórmula de Mifflin-St Jeor
 * @param {number} weight - Peso em kg
 * @param {number} height - Altura em cm
 * @param {number} age - Idade em anos
 * @param {string} gender - 'male' ou 'female'
 * @returns {number} TMB em calorias
 */
export const calculateTMB = (weight, height, age, gender) => {
  let tmb;
  
  if (gender === 'male') {
    tmb = (10 * weight) + (6.25 * height) - (5 * age) + 5;
  } else {
    tmb = (10 * weight) + (6.25 * height) - (5 * age) - 161;
  }
  
  return Math.round(tmb);
};

/**
 * Calcula o Gasto Energético Total Diário (TDEE)
 * @param {number} tmb - Taxa Metabólica Basal
 * @param {string} activityLevel - Nível de atividade
 * @returns {number} TDEE em calorias
 */
export const calculateTDEE = (tmb, activityLevel) => {
  const activityMultipliers = {
    sedentary: 1.2,        // Pouco ou nenhum exercício
    light: 1.375,          // Exercício leve 1-3 dias/semana
    moderate: 1.55,        // Exercício moderado 3-5 dias/semana
    active: 1.725,         // Exercício intenso 6-7 dias/semana
    veryActive: 1.9        // Exercício muito intenso, trabalho físico
  };
  
  const multiplier = activityMultipliers[activityLevel] || 1.2;
  return Math.round(tmb * multiplier);
};

/**
 * Calcula as calorias alvo baseado no objetivo
 * @param {number} tdee - Gasto Energético Total Diário
 * @param {string} goal - Objetivo: 'lose', 'maintain', 'gain'
 * @returns {number} Calorias alvo
 */
export const calculateTargetCalories = (tdee, goal) => {
  switch (goal) {
    case 'lose':
      return Math.round(tdee - 500); // Déficit de 500 cal para perder ~0.5kg/semana
    case 'gain':
      return Math.round(tdee + 300); // Superávit de 300 cal para ganhar massa
    case 'maintain':
    default:
      return tdee;
  }
};

/**
 * Calcula a distribuição de macronutrientes
 * @param {number} targetCalories - Calorias alvo
 * @param {string} goal - Objetivo do usuário
 * @returns {object} Distribuição de macros em gramas
 */
export const calculateMacros = (targetCalories, goal) => {
  let proteinPercent, carbPercent, fatPercent;
  
  switch (goal) {
    case 'lose':
      proteinPercent = 0.30; // 30% proteína para preservar massa muscular
      carbPercent = 0.35;    // 35% carboidratos
      fatPercent = 0.35;     // 35% gorduras
      break;
    case 'gain':
      proteinPercent = 0.25; // 25% proteína
      carbPercent = 0.45;    // 45% carboidratos para energia
      fatPercent = 0.30;     // 30% gorduras
      break;
    case 'maintain':
    default:
      proteinPercent = 0.25; // 25% proteína
      carbPercent = 0.45;    // 45% carboidratos
      fatPercent = 0.30;     // 30% gorduras
      break;
  }
  
  // Conversão de calorias para gramas
  // 1g proteína = 4 cal, 1g carbo = 4 cal, 1g gordura = 9 cal
  const protein = Math.round((targetCalories * proteinPercent) / 4);
  const carbs = Math.round((targetCalories * carbPercent) / 4);
  const fats = Math.round((targetCalories * fatPercent) / 9);
  
  return {
    protein,
    carbs,
    fats,
    calories: targetCalories
  };
};

/**
 * Gera explicação educativa dos cálculos
 * @param {object} userData - Dados do usuário
 * @param {object} results - Resultados dos cálculos
 * @returns {object} Explicações educativas
 */
export const generateExplanations = (userData, results) => {
  const { weight, height, age, gender, activityLevel, goal } = userData;
  const { tmb, tdee, targetCalories, macros } = results;
  
  return {
    tmb: `Sua TMB é ${tmb} calorias. Isso representa a energia que seu corpo gasta em repouso para funções vitais como respiração, circulação e metabolismo celular.`,
    
    tdee: `Seu TDEE é ${tdee} calorias. Este valor considera sua TMB mais as calorias gastas em atividades físicas e termogênese dos alimentos.`,
    
    targetCalories: goal === 'lose' 
      ? `Para perder peso de forma saudável, sua meta é ${targetCalories} calorias/dia. Este déficit de 500 calorias pode resultar em perda de aproximadamente 0,5kg por semana.`
      : goal === 'gain'
      ? `Para ganhar massa muscular, sua meta é ${targetCalories} calorias/dia. Este superávit moderado favorece o ganho de massa magra.`
      : `Para manter seu peso atual, consuma aproximadamente ${targetCalories} calorias/dia.`,
    
    macros: `Distribuição recomendada: ${macros.protein}g de proteína (construção muscular), ${macros.carbs}g de carboidratos (energia), ${macros.fats}g de gorduras (hormônios e absorção de vitaminas).`
  };
};

/**
 * Calcula necessidade de água diária
 * @param {number} weight - Peso em kg
 * @param {string} activityLevel - Nível de atividade
 * @returns {number} Litros de água por dia
 */
export const calculateWaterNeeds = (weight, activityLevel) => {
  let baseWater = weight * 0.035; // 35ml por kg de peso corporal
  
  // Ajuste baseado na atividade física
  const activityAdjustment = {
    sedentary: 0,
    light: 0.3,
    moderate: 0.5,
    active: 0.7,
    veryActive: 1.0
  };
  
  const adjustment = activityAdjustment[activityLevel] || 0;
  return Math.round((baseWater + adjustment) * 10) / 10; // Arredonda para 1 casa decimal
};