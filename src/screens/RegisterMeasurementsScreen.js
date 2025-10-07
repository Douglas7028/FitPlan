import React, { useState } from 'react';
import { View, Text, TextInput, StyleSheet, TouchableOpacity, ScrollView, SafeAreaView } from 'react-native';

const RegisterMeasurementsScreen = () => {
  const [peito, setPeito] = useState('');
  const [cintura, setCintura] = useState('');
  const [quadril, setQuadril] = useState('');
  const [braco, setBraco] = useState('');
  const [coxa, setCoxa] = useState('');

  const handleCancel = () => {
    console.log("Formulário cancelado!");
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <ScrollView contentContainerStyle={styles.container}>
        <Text style={styles.title}>Registrar Medidas</Text>

        <View style={styles.inputGroup}>
          <Text style={styles.label}>Peito (cm)</Text>
          <TextInput
            style={styles.input}
            onChangeText={setPeito}
            value={peito}
            placeholder="Ex: 90"
            keyboardType="numeric"
          />
        </View>

        <View style={styles.inputGroup}>
          <Text style={styles.label}>Cintura (cm)</Text>
          <TextInput
            style={styles.input}
            onChangeText={setCintura}
            value={cintura}
            placeholder="Ex: 80"
            keyboardType="numeric"
          />
        </View>

        <View style={styles.inputGroup}>
          <Text style={styles.label}>Quadril (cm)</Text>
          <TextInput
            style={styles.input}
            onChangeText={setQuadril}
            value={quadril}
            placeholder="Ex: 95"
            keyboardType="numeric"
          />
        </View>

        <View style={styles.inputGroup}>
          <Text style={styles.label}>Braço (cm)</Text>
          <TextInput
            style={styles.input}
            onChangeText={setBraco}
            value={braco}
            placeholder="Ex: 35"
            keyboardType="numeric"
          />
        </View>

        <View style={styles.inputGroup}>
          <Text style={styles.label}>Coxa (cm)</Text>
          <TextInput
            style={styles.input}
            onChangeText={setCoxa}
            value={coxa}
            placeholder="Ex: 55"
            keyboardType="numeric"
          />
        </View>

        <TouchableOpacity onPress={handleCancel}>
          <Text style={styles.cancelText}>Cancelar</Text>
        </TouchableOpacity>

      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#f5f5f5',
  },
  container: {
    padding: 20,
    backgroundColor: '#ffffff',
    borderRadius: 10,
    margin: 15,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  title: {
    fontSize: 22,
    fontWeight: 'bold',
    marginBottom: 20,
    textAlign: 'center',
    color: '#333',
  },
  inputGroup: {
    marginBottom: 15,
  },
  label: {
    fontSize: 16,
    marginBottom: 5,
    color: '#555',
  },
  input: {
    height: 50,
    borderColor: '#ddd',
    borderWidth: 1,
    borderRadius: 8,
    paddingHorizontal: 15,
    fontSize: 16,
    backgroundColor: '#fff',
  },
  cancelText: {
    marginTop: 10,
    fontSize: 16,
    color: '#888',
    textAlign: 'center',
  },
});

export default RegisterMeasurementsScreen;