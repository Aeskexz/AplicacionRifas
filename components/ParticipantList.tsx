import React from 'react';
import { View, FlatList, Text, TouchableOpacity, StyleSheet } from 'react-native';

interface ParticipantListProps {
  participants: string[];
  winner: string | null;
  onSelectWinner: () => void;
  onResetRaffle: () => void;
}

export const ParticipantList: React.FC<ParticipantListProps> = ({
  participants,
  winner,
  onSelectWinner,
  onResetRaffle,
}) => {
  const renderItem = ({ item }: { item: string }) => (
    <View style={[styles.item, winner === item && styles.winnerItem]}>
      <Text style={[styles.itemText, winner === item && styles.winnerTextItem]}>
        {item}
      </Text>
    </View>
  );

  return (
    <View style={styles.container}>
      <FlatList
        data={participants}
        keyExtractor={(item, index) => index.toString()}
        renderItem={renderItem}
        ListEmptyComponent={<Text style={styles.emptyText}>No hay participantes aún.</Text>}
        style={styles.list}
      />

      <View style={styles.buttonsContainer}>
        <TouchableOpacity
          style={[styles.actionButton, participants.length === 0 && styles.disabledButton]}
          onPress={onSelectWinner}
          disabled={participants.length === 0}
        >
          <Text style={styles.actionButtonText}>Seleccionar ganador</Text>
        </TouchableOpacity>

        <TouchableOpacity style={[styles.actionButton, styles.resetButton]} onPress={onResetRaffle}>
          <Text style={styles.actionButtonText}>Reiniciar rifa</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1 },
  list: { marginBottom: 20 },
  item: { padding: 12, backgroundColor: 'white', borderRadius: 6, marginBottom: 8, borderWidth: 1, borderColor: '#ddd' },
  winnerItem: { backgroundColor: '#fff3cd', borderColor: '#ffc107' },
  itemText: { fontSize: 16, color: '#333' },
  winnerTextItem: { fontWeight: 'bold', color: '#d35400' },
  emptyText: { textAlign: 'center', color: '#999', marginTop: 20, fontStyle: 'italic' },
  buttonsContainer: { gap: 10 },
  actionButton: { padding: 15, borderRadius: 8, alignItems: 'center', backgroundColor: '#0984e3' },
  actionButtonText: { color: 'white', fontSize: 16, fontWeight: 'bold' },
  disabledButton: { backgroundColor: '#95a5a6' },
  resetButton: { backgroundColor: '#e74c3c' },
});
