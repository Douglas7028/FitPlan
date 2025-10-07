# 🏋️‍♂️ FitPlan App

**Aplicativo de fitness completo com planos de treino e nutrição personalizados**

Desenvolvido com React Native e Expo SDK 54, o FitPlan oferece uma experiência completa para usuários que buscam melhorar sua forma física através de planos personalizados de exercícios e alimentação.

## 📱 Funcionalidades

- ✅ **Avaliação Física Completa**: Coleta de dados pessoais, objetivos e preferências
- ✅ **Planos de Treino Personalizados**: Geração automática baseada no perfil do usuário
- ✅ **Planos Nutricionais**: Cálculo de macronutrientes e sugestões de refeições
- ✅ **Acompanhamento de Progresso**: Registro e visualização da evolução
- ✅ **Interface Moderna**: Design responsivo e intuitivo
- ✅ **Armazenamento Local**: Dados salvos no dispositivo

## 🛠️ Tecnologias Utilizadas

- **React Native** - Framework para desenvolvimento mobile
- **Expo SDK 54** - Plataforma de desenvolvimento
- **AsyncStorage** - Armazenamento local
- **React Navigation** - Navegação entre telas
- **JavaScript ES6+** - Linguagem de programação

## 📋 Pré-requisitos

Antes de começar, certifique-se de ter instalado:

- **Node.js** (versão 18 ou superior)
- **npm** ou **yarn**
- **Git**
- **Expo CLI** (opcional, mas recomendado)

### Para desenvolvimento mobile:
- **Expo Go** (disponível na App Store/Google Play)
- **Android Studio** (para emulador Android)
- **Xcode** (para emulador iOS - apenas macOS)

## 🚀 Como Clonar e Executar o Projeto

### 1. Clone o Repositório

```bash
# Clone o repositório da organização FitPlan-Project
git clone https://github.com/FitPlan-Project/App-FitPlan.git

# Navegue para o diretório do projeto
cd App-FitPlan
```

### 2. Instale as Dependências

```bash
# Usando npm
npm install

# Ou usando yarn
yarn install
```

### 3. Execute o Projeto

```bash
# Inicie o servidor de desenvolvimento
npm start

# Ou usando yarn
yarn start

# Ou usando Expo CLI
npx expo start
```

### 4. Visualize o App

Após executar o comando acima, você verá:

- **QR Code** no terminal/navegador
- **URL local** (ex: exp://192.168.1.100:8081)

#### Opções para visualizar:

**📱 No Dispositivo Físico:**
1. Instale o **Expo Go** no seu smartphone
2. Escaneie o QR Code com a câmera (iOS) ou com o Expo Go (Android)

**💻 No Emulador:**
- Pressione `a` para abrir no emulador Android
- Pressione `i` para abrir no emulador iOS (apenas macOS)

**🌐 No Navegador:**
- Pressione `w` para abrir a versão web

## 📁 Estrutura do Projeto

```
FitPlanApp/
├── App.js                 # Componente principal
├── app.json               # Configurações do Expo
├── package.json           # Dependências e scripts
├── assets/                # Imagens e ícones
│   ├── icon.png
│   ├── splash-icon.png
│   └── ...
└── src/
    ├── screens/           # Telas do aplicativo
    │   ├── WelcomeScreen.js
    │   ├── AssessmentScreen.js
    │   ├── HomeScreen.js
    │   ├── WorkoutPlanScreen.js
    │   ├── NutritionPlanScreen.js
    │   └── ProgressScreen.js
    ├── services/          # Lógica de negócio
    │   ├── workoutGenerator.js
    │   └── nutritionCalculator.js
    └── styles/            # Estilos globais
        ├── globalStyles.js
        └── colors.js
```

## 🔧 Scripts Disponíveis

```bash
# Iniciar o servidor de desenvolvimento
npm start

# Executar no Android
npm run android

# Executar no iOS
npm run ios

# Executar na web
npm run web

# Limpar cache do Expo
npx expo start --clear
```

## 🤝 Como Contribuir

1. **Fork** o repositório
2. **Clone** seu fork localmente
3. **Crie** uma branch para sua feature (`git checkout -b feature/nova-feature`)
4. **Commit** suas mudanças (`git commit -m 'Adiciona nova feature'`)
5. **Push** para a branch (`git push origin feature/nova-feature`)
6. **Abra** um Pull Request

## 📝 Comandos Git Úteis

```bash
# Verificar status do repositório
git status

# Adicionar arquivos modificados
git add .

# Fazer commit das alterações
git commit -m "Descrição das alterações"

# Enviar para o repositório remoto
git push origin master

# Atualizar repositório local
git pull origin master
```

## 🐛 Solução de Problemas

### Erro de Porta em Uso
```bash
# Use uma porta específica
npx expo start --port 8082
```

### Cache do Expo
```bash
# Limpe o cache se houver problemas
npx expo start --clear
```

### Dependências Desatualizadas
```bash
# Atualize as dependências
npm update
# ou
yarn upgrade
```

## 📱 Telas do Aplicativo

1. **Tela de Boas-vindas** - Introdução ao app
2. **Avaliação Física** - Coleta de dados do usuário
3. **Home** - Dashboard principal
4. **Plano de Treino** - Exercícios personalizados
5. **Plano Nutricional** - Dieta e macronutrientes
6. **Progresso** - Acompanhamento da evolução

## 🎯 Funcionalidades Principais

### Gerador de Treinos
- Treinos baseados no objetivo (perda de peso, ganho de massa, resistência)
- Exercícios adaptados ao nível de experiência
- Progressão automática de cargas

### Calculadora Nutricional
- Cálculo de TMB (Taxa Metabólica Basal)
- Distribuição de macronutrientes
- Sugestões de refeições

### Sistema de Progresso
- Registro de peso e medidas
- Gráficos de evolução
- Histórico de treinos

## 📄 Licença

Este projeto está sob a licença MIT. Veja o arquivo [LICENSE](LICENSE) para mais detalhes.

## 👥 Equipe de Desenvolvimento

- **Brenno MS** - Desenvolvedor Principal
- **FitPlan-Project** - Organização

## 📞 Suporte

Para dúvidas ou suporte:
- Abra uma **Issue** no GitHub
- Entre em contato através da organização **FitPlan-Project**

---

**Desenvolvido com ❤️ para ajudar você a alcançar seus objetivos fitness!**

## 🔄 Atualizações Recentes

- ✅ Migração para Expo SDK 54
- ✅ Implementação completa de todas as telas
- ✅ Sistema de navegação otimizado
- ✅ Armazenamento local funcional
- ✅ Interface responsiva e moderna