// Pantalla principal de notas: lista, buscador, botón + y modal con el formulario.
import { Ionicons } from '@expo/vector-icons';
import { useCallback, useEffect, useMemo, useState } from 'react';
import { FlatList, Modal, Pressable, StyleSheet, Text, TextInput, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import type { Note } from '../domain/note.entity';
import { getAllNotes } from '../infraestructure/note.datasource';
import { NoteCard } from './components/NoteCard';
import { NoteForm } from './components/NoteForm';

export function NotesView() {
  const [notes, setNotes] = useState<Note[]>([]);
  const [noteSelected, setNoteSelected] = useState<Note | null>(null);
  const [formOpen, setFormOpen] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [query, setQuery] = useState('');

  // Obtiene las notas de Supabase y las guarda en el estado
  const loadNotes = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      setNotes(await getAllNotes());
    } catch (e) {
      setError(e instanceof Error ? e.message : 'No se pudieron cargar las notas.');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadNotes();
  }, [loadNotes]);

  // Notas que coinciden con lo escrito en el buscador
  const visibleNotes = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return notes;
    return notes.filter((n) => `${n.title} ${n.description}`.toLowerCase().includes(q));
  }, [notes, query]);

  // ----- Modal -----
  const onNewNote = () => {
    setNoteSelected(null);
    setFormOpen(true);
  };

  const onSelectNote = (note: Note) => {
    setNoteSelected(note);
    setFormOpen(true);
  };

  const closeForm = () => {
    setFormOpen(false);
    setNoteSelected(null);
  };

  // Se guardó o eliminó una nota: cerrar el modal y refrescar la lista
  const onChanged = () => {
    closeForm();
    loadNotes();
  };

  const empty = (
    <Text style={styles.emptyText}>No hay notas.{'\n'}Presiona + para crear una.</Text>
  );

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <Text style={styles.title}>Notas</Text>

      <View style={styles.search}>
        <Ionicons name="search-outline" size={22} color="#999" />
        <TextInput
          style={styles.searchInput}
          placeholder="Buscar notas"
          placeholderTextColor="#999"
          value={query}
          onChangeText={setQuery}
        />
      </View>

      {error && (
        <Pressable onPress={loadNotes}>
          <Text style={styles.errorText}>{error} (toca para reintentar)</Text>
        </Pressable>
      )}

      <FlatList
        data={visibleNotes}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => <NoteCard note={item} onPress={() => onSelectNote(item)} />}
        contentContainerStyle={styles.list}
        showsVerticalScrollIndicator={false}
        refreshing={loading}
        onRefresh={loadNotes}
        ListEmptyComponent={loading || error ? undefined : empty}
      />

      <Pressable style={styles.fab} onPress={onNewNote}>
        <Ionicons name="add" size={36} color="#fff" />
      </Pressable>

      <Modal visible={formOpen} transparent animationType="fade" onRequestClose={closeForm}>
        <NoteForm
          key={noteSelected?.id ?? 'new'}
          note={noteSelected}
          onSaved={onChanged}
          onDeleted={onChanged}
          onCancel={closeForm}
        />
      </Modal>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#F7F7F7', paddingHorizontal: 18 },
  title: { fontSize: 40, fontWeight: '500', color: '#111', marginTop: 16, marginBottom: 14, marginLeft: 6 },
  search: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#EBEBEB',
    borderRadius: 28,
    paddingHorizontal: 18,
    height: 52,
    gap: 10,
    marginBottom: 16,
  },
  searchInput: { flex: 1, fontSize: 17, color: '#111' },
  list: { paddingBottom: 120, flexGrow: 1 },
  emptyText: { textAlign: 'center', color: '#888', fontSize: 16, marginTop: 80 },
  errorText: { color: '#D93025', textAlign: 'center', marginBottom: 10 },
  fab: {
    position: 'absolute',
    right: 24,
    bottom: 40,
    width: 64,
    height: 64,
    borderRadius: 32,
    backgroundColor: '#FFB81C',
    alignItems: 'center',
    justifyContent: 'center',
    elevation: 6,
  },
});