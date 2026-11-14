import { useState } from 'react';
import { Modal, Pressable, StyleSheet, Text, View } from 'react-native';

import { CameraComponent } from './CameraComponent';
import { pickImagesFromLibrary } from './ImagePicker';

type Props = {
  visible: boolean;
  onClose: () => void;
  onAdd: (uris: string[], album: string) => void; // le entrega las fotos a la galería
};

// Pantalla "Origen": decide de dónde viene la foto (cámara o galería del teléfono).
export function ImagePickerComponent({ visible, onClose, onAdd }: Props) {
  const [cameraOpen, setCameraOpen] = useState(false);

  const handleCamera = () => {
    onClose();
    setCameraOpen(true);
  };

  const handleGallery = async () => {
    onClose();
    const uris = await pickImagesFromLibrary();
    if (uris.length > 0) onAdd(uris, 'Galería');
  };

  return (
    <>
      <Modal visible={visible} transparent animationType="fade" onRequestClose={onClose}>
        <View style={styles.overlay}>
          <View style={styles.box}>
            <Text style={styles.title}>Origen</Text>

            <Pressable style={[styles.btn, styles.blue]} onPress={handleCamera}>
              <Text style={styles.btnText}>Cámara</Text>
            </Pressable>
            <Pressable style={[styles.btn, styles.blue]} onPress={handleGallery}>
              <Text style={styles.btnText}>Galería</Text>
            </Pressable>
            <Pressable style={[styles.btn, styles.orange]} onPress={onClose}>
              <Text style={styles.btnText}>Cancelar</Text>
            </Pressable>
          </View>
        </View>
      </Modal>

      <CameraComponent
        visible={cameraOpen}
        onSave={(uri) => onAdd([uri], 'Camera')}
        onClose={() => setCameraOpen(false)}
      />
    </>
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