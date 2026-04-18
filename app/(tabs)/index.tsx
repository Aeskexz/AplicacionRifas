import React, { useState } from 'react';
import { 
  SafeAreaView, 
  StyleSheet, 
  Modal, 
  View, 
  Text, 
  TouchableOpacity,
  StatusBar
} from 'react-native';
import { ParticipantInput } from '../../components/ParticipantInput';
import { ParticipantList } from '../../components/ParticipantList';

export default function HomeScreen() {
  const [participants, setParticipants] = useState<string[]>([]);
  const [winner, setWinner] = useState<string | null>(null);
  const [modalVisible, setModalVisible] = useState(false);

  const addParticipant = (name: string) => {
    setParticipants(prev => [...prev, name]);
  };

  const selectWinner = () => {
    if (participants.length > 0) {
      const randomIndex = Math.floor(Math.random() * participants.length);
      setWinner(participants[randomIndex]);
      setModalVisible(true);
    }
  };

  const resetRaffle = () => {
    setParticipants([]);
    setWinner(null);
    setModalVisible(false);
  };

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="dark-content" />
      <Text style={styles.title}>Aplicación de Rifas</Text>
      
      <ParticipantInput onAddParticipant={addParticipant} />
      
      <ParticipantList 
        participants={participants}
        winner={winner}
        onSelectWinner={selectWinner}
        onResetRaffle={resetRaffle}
      />

      <Modal
        animationType="slide"
        transparent={true}
        visible={modalVisible}
        onRequestClose={() => setModalVisible(false)}
      >
        <View style={styles.modalOverlay}>
          <View style={styles.modalContent}>
            <Text style={styles.modalTitle}>¡Ganador!</Text>
            <Text style={styles.winnerText}>{winner}</Text>
            <TouchableOpacity style={styles.closeButton} onPress={() => setModalVisible(false)}>
              <Text style={styles.closeButtonText}>Cerrar</Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#f5f5f5', padding: 20, paddingTop: 40 },
  title: { fontSize: 24, fontWeight: 'bold', textAlign: 'center', marginBottom: 20, color: '#2c3e50' },
  modalOverlay: { flex: 1, justifyContent: 'center', alignItems: 'center', backgroundColor: 'rgba(0,0,0,0.5)' },
  modalContent: { width: 280, backgroundColor: 'white', borderRadius: 12, padding: 20, alignItems: 'center' },
  modalTitle: { fontSize: 20, fontWeight: 'bold', marginBottom: 10, color: '#2c3e50' },
  winnerText: { fontSize: 28, fontWeight: 'bold', color: '#e74c3c', marginVertical: 15 }, 
  closeButton: { backgroundColor: '#3498db', paddingVertical: 10, paddingHorizontal: 30, borderRadius: 8 },
  closeButtonText: { color: 'white', fontSize: 16, fontWeight: 'bold' }
});