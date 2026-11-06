import { Ionicons } from '@expo/vector-icons';
import { Image, Pressable, StyleSheet, View } from 'react-native';

type Props = {
  uri: string;
  onRetake: () => void;   // ← volver a la cámara
  onSave: () => void;     // ✔ guardar en la galería
  onDiscard: () => void;  // ✕ descartar
};

// Vista previa de la foto tomada: solo UI y callbacks.
export function ImagePreview({ uri, onRetake, onSave, onDiscard }: Props) {
  return (
    <View style={styles.container}>
      <Image source={{ uri }} style={StyleSheet.absoluteFill} resizeMode="contain" />
      <View style={styles.bottomBar}>
        <Pressable onPress={onRetake} hitSlop={10}>
          <Ionicons name="arrow-back" size={34} color="#fff" />
        </Pressable>
        <Pressable onPress={onSave} hitSlop={10}>
          <Ionicons name="checkmark-circle" size={44} color="#fff" />
        </Pressable>
        <Pressable onPress={onDiscard} hitSlop={10}>
          <Ionicons name="close-circle" size={34} color="#fff" />
        </Pressable>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#666' },
  bottomBar: {
    position: 'absolute',
    bottom: 50,
    left: 0,
    right: 0,
    flexDirection: 'row',
    justifyContent: 'space-around',
    alignItems: 'center',
  },
});