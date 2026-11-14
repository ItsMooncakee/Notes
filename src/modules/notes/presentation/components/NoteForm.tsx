// componenete del formulario de notas para capturar / editar notas
// debe registrar o actualizar la nota en supabase y cerrar el modal al finalizar
//eliminar el modal al cancelar la operación
//debe notificar al componenete padre que la nota fue guardada o eliminada para que se actualice la lista de notas
// Formulario para crear o editar una nota (se muestra dentro del modal).
// Registra / actualiza / elimina en Supabase y avisa al padre con onSaved, onDeleted u onCancel.
import { useState } from 'react';
import {
    Alert,
    KeyboardAvoidingView,
    Platform,
    Pressable,
    StyleSheet,
    Text,
    TextInput,
    View,
} from 'react-native';

import type { Note } from '../../domain/note.entity';
import { create, deleteNote, update } from '../../infraestructure/note.datasource';

interface Props {
  note: Note | null; // null = nota nueva, con valor = editando
  onSaved: () => void;
  onDeleted: () => void;
  onCancel: () => void;
}

export function NoteForm({ note, onSaved, onDeleted, onCancel }: Props) {
  const [title, setTitle] = useState(note?.title ?? '');
  const [description, setDescription] = useState(note?.description ?? '');
  const [busy, setBusy] = useState(false);

  const handleSave = async () => {
    if (!title.trim()) {
      Alert.alert('Falta el título', 'Escribe un título para la nota.');
      return;
    }
    setBusy(true);
    try {
      if (note) {
        await update({ ...note, title: title.trim(), description: description.trim() });
      } else {
        await create(title.trim(), description.trim());
      }
      onSaved();
    } catch (e) {
      Alert.alert('No se pudo guardar', e instanceof Error ? e.message : 'Intenta de nuevo.');
      setBusy(false);
    }
  };

  const handleDelete = () => {
    if (!note) return;
    Alert.alert(
      'Eliminar nota',
      '¿Seguro que quieres eliminar esta nota? Esta acción no se puede deshacer.',
      [
        { text: 'Cancelar', style: 'cancel' },
        {
          text: 'Eliminar',
          style: 'destructive',
          onPress: async () => {
            setBusy(true);
            try {
              await deleteNote(note.id);
              onDeleted();
            } catch (e) {
              Alert.alert('No se pudo eliminar', e instanceof Error ? e.message : 'Intenta de nuevo.');
              setBusy(false);
            }
          },
        },
      ]
    );
  };

  return (
    <KeyboardAvoidingView
      style={styles.overlay}
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
    >
      <View style={styles.card}>
        <Text style={styles.heading}>{note ? 'Editar nota' : 'Nueva nota'}</Text>

        <TextInput
          style={styles.input}
          placeholder="Título"
          value={title}
          onChangeText={setTitle}
          maxLength={80}
        />
        <TextInput
          style={[styles.input, styles.multiline]}
          placeholder="Descripción"
          value={description}
          onChangeText={setDescription}
          multiline
          numberOfLines={6}
          textAlignVertical="top"
        />

        <View style={styles.row}>
          <Pressable style={[styles.btn, styles.cancel]} onPress={onCancel} disabled={busy}>
            <Text style={styles.cancelText}>Cancelar</Text>
          </Pressable>
          <Pressable style={[styles.btn, styles.save]} onPress={handleSave} disabled={busy}>
            <Text style={styles.saveText}>{busy ? 'Guardando...' : 'Guardar'}</Text>
          </Pressable>
        </View>

        {note && (
          <Pressable onPress={handleDelete} disabled={busy} style={styles.deleteBtn}>
            <Text style={styles.deleteText}>Eliminar nota</Text>
          </Pressable>
        )}
      </View>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.45)',
    justifyContent: 'center',
    padding: 24,
  },
  card: { backgroundColor: '#FFFFFF', borderRadius: 24, padding: 22 },
  heading: { fontSize: 22, fontWeight: '600', color: '#111', marginBottom: 16 },
  input: {
    backgroundColor: '#F3F3F3',
    borderRadius: 14,
    paddingHorizontal: 16,
    paddingVertical: 12,
    fontSize: 16,
    marginBottom: 12,
  },
  multiline: { minHeight: 130 },
  row: { flexDirection: 'row', gap: 12, marginTop: 4 },
  btn: { flex: 1, paddingVertical: 13, borderRadius: 14, alignItems: 'center' },
  cancel: { backgroundColor: '#EBEBEB' },
  cancelText: { fontSize: 16, color: '#333' },
  save: { backgroundColor: '#FFB81C' },
  saveText: { fontSize: 16, fontWeight: '600', color: '#111' },
  deleteBtn: { alignItems: 'center', marginTop: 16 },
  deleteText: { fontSize: 15, color: '#D93025' },
});