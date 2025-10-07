// Serviço para geração de treinos personalizados

// Base de dados de exercícios por grupo muscular
const exerciseDatabase = {
  chest: {
    bodyweight: ['Flexão de braço', 'Flexão inclinada', 'Flexão diamante'],
    dumbbell: ['Supino com halteres', 'Crucifixo', 'Pullover'],
    gym: ['Supino reto', 'Supino inclinado', 'Crucifixo na polia', 'Mergulho']
  },
  back: {
    bodyweight: ['Remada invertida', 'Superman', 'Prancha reversa'],
    dumbbell: ['Remada curvada', 'Remada unilateral', 'Pullover'],
    gym: ['Puxada frontal', 'Remada baixa', 'Remada alta', 'Barra fixa']
  },
  shoulders: {
    bodyweight: ['Pike push-up', 'Handstand push-up', 'Elevação lateral com peso corporal'],
    dumbbell: ['Desenvolvimento', 'Elevação lateral', 'Elevação frontal', 'Remada alta'],
    gym: ['Desenvolvimento militar', 'Elevação lateral na polia', 'Face pull', 'Arnold press']
  },
  arms: {
    bodyweight: ['Flexão fechada', 'Mergulho em cadeira', 'Flexão de tríceps'],
    dumbbell: ['Rosca direta', 'Rosca martelo', 'Tríceps testa', 'Rosca concentrada'],
    gym: ['Rosca barra', 'Tríceps pulley', 'Rosca scott', 'Tríceps francês']
  },
  legs: {
    bodyweight: ['Agachamento', 'Lunges', 'Agachamento búlgaro', 'Panturrilha em pé'],
    dumbbell: ['Agachamento goblet', 'Lunges com halteres', 'Stiff', 'Panturrilha com halter'],
    gym: ['Leg press', 'Cadeira extensora', 'Mesa flexora', 'Panturrilha no aparelho']
  },
  core: {
    bodyweight: ['Prancha', 'Abdominal', 'Prancha lateral', 'Mountain climber'],
    dumbbell: ['Russian twist', 'Abdominal com peso', 'Wood chop'],
    gym: ['Abdominal na polia', 'Prancha com peso', 'Elevação de pernas']
  }
};

// Modelos de treino por nível e frequência
const workoutTemplates = {
  beginner: {
    2: { // 2 dias por semana
      type: 'fullbody',
      sessions: [
        { name: 'Treino A', muscles: ['chest', 'back', 'legs', 'core'] },
        { name: 'Treino B', muscles: ['shoulders', 'arms', 'legs', 'core'] }
      ]
    },
    3: { // 3 dias por semana
      type: 'fullbody',
      sessions: [
        { name: 'Treino A', muscles: ['chest', 'back', 'core'] },
        { name: 'Treino B', muscles: ['legs', 'shoulders', 'arms'] },
        { name: 'Treino C', muscles: ['chest', 'back', 'legs', 'core'] }
      ]
    }
  },
  intermediate: {
    3: {
      type: 'fullbody',
      sessions: [
        { name: 'Treino A', muscles: ['chest', 'back', 'shoulders', 'core'] },
        { name: 'Treino B', muscles: ['legs', 'arms', 'core'] },
        { name: 'Treino C', muscles: ['chest', 'back', 'legs', 'shoulders'] }
      ]
    },
    4: {
      type: 'upper_lower',
      sessions: [
        { name: 'Superior A', muscles: ['chest', 'back', 'shoulders'] },
        { name: 'Inferior A', muscles: ['legs', 'core'] },
        { name: 'Superior B', muscles: ['chest', 'back', 'arms'] },
        { name: 'Inferior B', muscles: ['legs', 'core'] }
      ]
    },
    5: {
      type: 'ppl',
      sessions: [
        { name: 'Push (Empurrar)', muscles: ['chest', 'shoulders', 'arms'] },
        { name: 'Pull (Puxar)', muscles: ['back', 'arms'] },
        { name: 'Legs (Pernas)', muscles: ['legs', 'core'] },
        { name: 'Push B', muscles: ['chest', 'shoulders', 'arms'] },
        { name: 'Pull B', muscles: ['back', 'arms'] }
      ]
    }
  }
};

/**
 * Gera um treino personalizado baseado nos parâmetros do usuário
 * @param {object} userParams - Parâmetros do usuário
 * @returns {object} Treino personalizado
 */
export const generateWorkout = (userParams) => {
  const { level, daysPerWeek, equipment, goal, timePerSession } = userParams;
  
  // Seleciona o template apropriado
  const template = workoutTemplates[level]?.[daysPerWeek];
  if (!template) {
    throw new Error('Combinação de nível e frequência não suportada');
  }
  
  // Gera os treinos
  const workoutPlan = {
    type: template.type,
    daysPerWeek,
    level,
    equipment,
    sessions: template.sessions.map(session => generateSession(session, equipment, timePerSession, goal))
  };
  
  return workoutPlan;
};

/**
 * Gera uma sessão de treino específica
 * @param {object} sessionTemplate - Template da sessão
 * @param {string} equipment - Equipamento disponível
 * @param {number} timePerSession - Tempo disponível em minutos
 * @param {string} goal - Objetivo do usuário
 * @returns {object} Sessão de treino
 */
const generateSession = (sessionTemplate, equipment, timePerSession, goal) => {
  const { name, muscles } = sessionTemplate;
  const exercises = [];
  
  // Determina número de exercícios baseado no tempo disponível
  const exercisesPerMuscle = timePerSession <= 30 ? 1 : timePerSession <= 45 ? 2 : 3;
  const totalExercises = Math.min(muscles.length * exercisesPerMuscle, Math.floor(timePerSession / 5));
  
  // Seleciona exercícios para cada grupo muscular
  muscles.forEach(muscle => {
    const availableExercises = exerciseDatabase[muscle][equipment] || exerciseDatabase[muscle].bodyweight;
    const selectedExercises = getRandomExercises(availableExercises, exercisesPerMuscle);
    
    selectedExercises.forEach(exercise => {
      exercises.push({
        name: exercise,
        muscle,
        sets: getSetsForGoal(goal),
        reps: getRepsForGoal(goal, muscle),
        rest: getRestForGoal(goal),
        tips: getExerciseTips(exercise)
      });
    });
  });
  
  return {
    name,
    muscles,
    exercises: exercises.slice(0, totalExercises),
    estimatedTime: exercises.length * 5,
    warmup: generateWarmup(),
    cooldown: generateCooldown()
  };
};

/**
 * Seleciona exercícios aleatórios de uma lista
 */
const getRandomExercises = (exercises, count) => {
  const shuffled = [...exercises].sort(() => 0.5 - Math.random());
  return shuffled.slice(0, count);
};

/**
 * Determina número de séries baseado no objetivo
 */
const getSetsForGoal = (goal) => {
  switch (goal) {
    case 'lose': return '3-4';
    case 'gain': return '3-5';
    case 'maintain': return '2-3';
    default: return '3';
  }
};

/**
 * Determina repetições baseado no objetivo e grupo muscular
 */
const getRepsForGoal = (goal, muscle) => {
  if (muscle === 'core') return '30-60s'; // Exercícios isométricos
  
  switch (goal) {
    case 'lose': return '12-15';
    case 'gain': return '8-12';
    case 'maintain': return '10-12';
    default: return '10-12';
  }
};

/**
 * Determina tempo de descanso baseado no objetivo
 */
const getRestForGoal = (goal) => {
  switch (goal) {
    case 'lose': return '30-45s';
    case 'gain': return '60-90s';
    case 'maintain': return '45-60s';
    default: return '60s';
  }
};

/**
 * Gera dicas para execução do exercício
 */
const getExerciseTips = (exercise) => {
  const tips = {
    'Flexão de braço': 'Mantenha o corpo alinhado, desça até o peito quase tocar o chão',
    'Agachamento': 'Desça até as coxas ficarem paralelas ao chão, joelhos alinhados com os pés',
    'Prancha': 'Mantenha o corpo reto, contraia o abdômen e respire normalmente',
    'Remada curvada': 'Mantenha as costas retas, puxe os cotovelos para trás'
  };
  
  return tips[exercise] || 'Execute o movimento de forma controlada, focando na técnica';
};

/**
 * Gera aquecimento padrão
 */
const generateWarmup = () => {
  return {
    duration: '5-10 min',
    exercises: [
      'Movimentos articulares (ombros, quadril)',
      'Caminhada no lugar - 2 min',
      'Alongamento dinâmico'
    ]
  };
};

/**
 * Gera relaxamento padrão
 */
const generateCooldown = () => {
  return {
    duration: '5-10 min',
    exercises: [
      'Caminhada leve - 2 min',
      'Alongamento estático dos músculos trabalhados',
      'Respiração profunda'
    ]
  };
};

/**
 * Gera explicações educativas sobre o treino
 */
export const generateWorkoutExplanations = (workoutPlan) => {
  const { type, level, daysPerWeek } = workoutPlan;
  
  const explanations = {
    fullbody: 'Treino Full Body trabalha todos os grupos musculares em cada sessão. Ideal para iniciantes e quem tem pouco tempo.',
    upper_lower: 'Divisão Superior/Inferior permite maior volume por grupo muscular. Recomendado para intermediários.',
    ppl: 'Push/Pull/Legs é uma divisão avançada que agrupa músculos por movimento. Permite alta frequência e volume.'
  };
  
  return {
    workoutType: explanations[type],
    frequency: `${daysPerWeek} dias por semana é adequado para seu nível ${level}. Permite recuperação adequada entre as sessões.`,
    progression: 'Aumente gradualmente a carga, repetições ou séries a cada 2-3 semanas para continuar progredindo.'
  };
};