import { Ionicons } from '@expo/vector-icons';
import { CameraView, useCameraPermissions } from 'expo-camera';
import { useEffect, useRef } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';

type Props = {
  onCapture: (uri: string) => void;
  onClose: () => void;
};

// Vista de cámara: maneja su propio permiso y la toma de la foto,
// y devuelve la uri al padre con onCapture.
export function CameraComponent({ onCapture, onClose }: Props) {
  const cameraRef = useRef<CameraView>(null);
  const [permission, requestPermission] = useCameraPermissions();

  useEffect(() => {
    if (permission && !permission.granted && permission.canAskAgain) {
      requestPermission();
    }
  }, [permission]);

  const takePicture = async () => {
    const photo = await cameraRef.current?.takePictureAsync();
    if (photo) onCapture(photo.uri);
  };

  if (!permission?.granted) {
    return (
      <View style={[styles.container, styles.center]}>
        <Text style={styles.text}>Necesitamos acceso a la cámara</Text>
        <Pressable style={styles.permBtn} onPress={requestPermission}>
          <Text style={styles.text}>Dar permiso</Text>
        </Pressable>
        <Pressable onPress={onClose} style={{ marginTop: 16 }}>
          <Text style={styles.text}>Volver</Text>
        </Pressable>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <CameraView ref={cameraRef} style={StyleSheet.absoluteFill} facing="back" />
      <View style={styles.bottomBar}>
        <Pressable onPress={onClose} hitSlop={10}>
          <Ionicons name="arrow-back" size={34} color="#fff" />
        </Pressable>
        <Pressable style={styles.shutter} onPress={takePicture} />
        <View style={{ width: 34 }} />
      </View>
    </View>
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