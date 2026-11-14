import { supabase } from '@/lib/supabase';
import type { Note } from '../domain/note.entity';

const TABLE = 'notas';

// Fila tal como está en la tabla de Supabase (las columnas empiezan con mayúscula)
type NoteRow = { id: number; Title: string; Description: string | null; Date: string };


// Obtiene todas las notas, las más recientes primero
export async function getAllNotes(): Promise<Note[]> {
  const { data, error } = await supabase
    .from(TABLE)
    .select('*')
    .order('created_at', { ascending: false });

  if (error) throw new Error(error.message);
  return (data as NoteRow[]).map(toNote);
}

// Crea la nota (la fecha la toma el sistema) y devuelve la nota creada
export async function create(title: string, description: string): Promise<Note> {
  const { data, error } = await supabase
    .from(TABLE)
    .insert({ Title: title, Description: description, Date: today() })
    .select()
    .single();

  if (error) throw new Error(error.message);
  return toNote(data as NoteRow);
}

// Actualiza título y descripción (la fecha original se conserva) y devuelve la nota actualizada
export async function update(note: Note): Promise<Note> {
  const { data, error } = await supabase
    .from(TABLE)
    .update({ Title: note.title, Description: note.description })
    .eq('id', note.id)
    .select()
    .single();

  if (error) throw new Error(error.message);
  return toNote(data as NoteRow);
}

// Elimina la nota; si falla lanza un error
export async function deleteNote(id: string): Promise<void> {
  const { error } = await supabase.from(TABLE).delete().eq('id', id);
  if (error) throw new Error(error.message);
}
const toNote = (row: NoteRow): Note => ({
  id: String(row.id),
  title: row.Title,
  description: row.Description ?? '',
  date: row.Date,
});

// Fecha actual del dispositivo en formato YYYY-MM-DD
function today(): string {
  const d = new Date();
  const month = String(d.getMonth() + 1).padStart(2, '0');
  const day = String(d.getDate()).padStart(2, '0');
  return `${d.getFullYear()}-${month}-${day}`;
}