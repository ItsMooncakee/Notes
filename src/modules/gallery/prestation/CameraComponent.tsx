import { Ionicons } from '@expo/vector-icons';
import { CameraView, useCameraPermissions } from 'expo-camera';
import { useEffect, useRef, useState } from 'react';
import { Modal, Pressable, StyleSheet, Text, View } from 'react-native';

import { ImagePreview } from './ImagePreview';

type Props = {
  visible: boolean;
  onSave: (uri: string) => void; // foto aceptada con el ✔
  onClose: () => void;
};

// Todo lo de cámara: permiso, tomar la foto y su vista previa.
export function CameraComponent({ visible, onSave, onClose }: Props) {
  const cameraRef = useRef<CameraView>(null);
  const [permission, requestPermission] = useCameraPermissions();
  const [previewUri, setPreviewUri] = useState<string | null>(null);

  useEffect(() => {
    if (visible && permission && !permission.granted && permission.canAskAgain) {
      requestPermission();
    }
  }, [visible, permission]);

  const takePicture = async () => {
    const photo = await cameraRef.current?.takePictureAsync();
    if (photo) setPreviewUri(photo.uri);
  };

  const handleClose = () => {
    setPreviewUri(null);
    onClose();
  };

  const handleSave = () => {
    if (previewUri) onSave(previewUri);
    handleClose();
  };

  return (
    <Modal visible={visible} animationType="slide" onRequestClose={handleClose}>
      {previewUri ? (
        <ImagePreview
          uri={previewUri}
          onRetake={() => setPreviewUri(null)}
          onSave={handleSave}
          onDiscard={handleClose}
        />
      ) : !permission?.granted ? (
        <View style={[styles.container, styles.center]}>
          <Text style={styles.text}>Necesitamos acceso a la cámara</Text>
          <Pressable style={styles.permBtn} onPress={requestPermission}>
            <Text style={styles.text}>Dar permiso</Text>
          </Pressable>
          <Pressable onPress={handleClose} style={{ marginTop: 16 }}>
            <Text style={styles.text}>Volver</Text>
          </Pressable>
        </View>
      ) : (
        <View style={styles.container}>
          <CameraView ref={cameraRef} style={StyleSheet.absoluteFill} facing="back" />
          <View style={styles.bottomBar}>
            <Pressable onPress={handleClose} hitSlop={10}>
              <Ionicons name="arrow-back" size={34} color="#fff" />
            </Pressable>
            <Pressable style={styles.shutter} onPress={takePicture} />
            <View style={{ width: 34 }} />
          </View>
        </View>
      )}
    </Modal>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#666' },
  center: { alignItems: 'center', justifyContent: 'center' },
  text: { color: '#fff', fontSize: 16 },
  permBtn: { marginTop: 16, backgroundColor: '#0AA5DC', paddingHorizontal: 20, paddingVertical: 10, borderRadius: 10 },
  bottomBar: {
    position: 'absolute',
    bottom: 50,
    left: 0,
    right: 0,
    flexDirection: 'row',
    justifyContent: 'space-around',
    alignItems: 'center',
  },
  shutter: { width: 70, height: 70, borderRadius: 35, backgroundColor: '#fff', borderWidth: 5, borderColor: '#ccc' },
});