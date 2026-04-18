import React, { useState } from 'react';
import { View, TextInput, TouchableOpacity, Text, StyleSheet } from 'react-native';

interface ParticipantInputProps {
  onAddParticipant: (name: string) => void;
}

export const ParticipantInput: React.FC<ParticipantInputProps> = ({ onAddParticipant }) => {
  const [inputName, setInputName] = useState('');

  const handleAddPress = () => {
    if (inputName.trim() !== '') {
      onAddParticipant(inputName.trim());
      setInputName('');
    }
  };

  return (
    <View style={styles.inputContainer}>
      <TextInput
        style={styles.input}
        placeholder="Escribe el nombre del participante"
        value={inputName}
        onChangeText={setInputName}
      />
      <TouchableOpacity style={styles.addButton} onPress={handleAddPress}>
        <Text style={styles.addButtonText}>Agregar</Text>
      </TouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create({
  inputContainer: { flexDirection: 'row', marginBottom: 20, gap: 10 },
  input: { flex: 1, backgroundColor: 'white', padding: 12, borderRadius: 8, borderWidth: 1, borderColor: '#ccc' },
  addButton: { backgroundColor: '#27ae60', justifyContent: 'center', alignItems: 'center', borderRadius: 8, paddingHorizontal: 20 },
  addButtonText: { color: 'white', fontWeight: 'bold' },
});
