import { Modal, Pressable, StyleSheet, Text, View } from 'react-native';

type Props = {
  visible: boolean;
  onCamera: () => void;
  onGallery: () => void;
  onCancel: () => void;
};

// Pantalla "Origen": solo muestra los 3 botones y avisa qué se presionó.
export function ImagePickerComponent({ visible, onCamera, onGallery, onCancel }: Props) {
  return (
    <Modal visible={visible} transparent animationType="fade" onRequestClose={onCancel}>
      <View style={styles.overlay}>
        <View style={styles.box}>
          <Text style={styles.title}>Origen</Text>

          <Pressable style={[styles.btn, styles.blue]} onPress={onCamera}>
            <Text style={styles.btnText}>Cámara</Text>
          </Pressable>
          <Pressable style={[styles.btn, styles.blue]} onPress={onGallery}>
            <Text style={styles.btnText}>Galería</Text>
          </Pressable>
          <Pressable style={[styles.btn, styles.orange]} onPress={onCancel}>
            <Text style={styles.btnText}>Cancelar</Text>
          </Pressable>
        </View>
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.4)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  box: {
    width: 240,
    backgroundColor: '#BFE8EE',
    borderRadius: 10,
    padding: 16,
    borderWidth: 2,
    borderColor: '#4AB3C4',
  },
  title: { fontSize: 22, fontWeight: '600', textAlign: 'center', color: '#555', marginBottom: 12 },
  btn: { paddingVertical: 12, borderRadius: 10, marginBottom: 10, alignItems: 'center' },
  blue: { backgroundColor: '#3D8BF2' },
  orange: { backgroundColor: '#F2A56B' },
  btnText: { color: '#fff', fontSize: 16 },
});