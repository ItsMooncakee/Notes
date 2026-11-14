import { Pressable, StyleSheet, Text } from 'react-native';
import type { Note } from '../../domain/note.entity';

interface Props {
  note: Note;
  onPress: () => void;
}

const MONTHS = [
  'Enero', 'Febrero', 'Marzo', 'Abril', 'Mayo', 'Junio',
  'Julio', 'Agosto', 'Septiembre', 'Octubre', 'Noviembre', 'Diciembre',
];

// "2026-11-03" → "3 Noviembre"
function formatDate(date: string): string {
  const [, month, day] = date.split('-').map(Number);
  if (!month || !day) return '';
  return `${day} ${MONTHS[month - 1]}`;
}

export function NoteCard({ note, onPress }: Props) {
  return (
    <Pressable style={styles.card} onPress={onPress}>
      <Text style={styles.title} numberOfLines={1}>{note.title}</Text>
      <Text style={styles.description} numberOfLines={1}>
        {note.description || 'Sin texto'}
      </Text>
      <Text style={styles.date}>{formatDate(note.date)}</Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: '#FFFFFF',
    borderRadius: 24,
    paddingVertical: 20,
    paddingHorizontal: 22,
    marginBottom: 14,
  },
  title: { fontSize: 20, fontWeight: '500', color: '#111' },
  description: { fontSize: 16, color: '#777', marginTop: 4 },
  date: { fontSize: 14, color: '#A0A0A0', marginTop: 10 },
});