import * as ExpoImagePicker from 'expo-image-picker';
import { useMemo, useState } from 'react';
import { Alert } from 'react-native';

import { CameraComponent } from './CameraComponent';
import { Album, GalleryTab, GalleryView, Photo } from './GalleryView';
import { ImagePickerComponent } from './ImagePickerComponent';
import { ImagePreview } from './ImagePreview';

// Contenedor: aquí vive TODO el estado y la lógica.
// Decide qué pantalla mostrar y conecta los componentes visuales.
export function ImagePicker() {
  const [photos, setPhotos] = useState<Photo[]>([]);
  const [tab, setTab] = useState<GalleryTab>('photos');
  const [originOpen, setOriginOpen] = useState(false);
  const [cameraOpen, setCameraOpen] = useState(false);
  const [previewUri, setPreviewUri] = useState<string | null>(null);

  // Álbumes calculados a partir de las fotos (solo existen los que tienen fotos)
  const albums = useMemo<Album[]>(() => {
    const map = new Map<string, Photo[]>();
    photos.forEach((p) => map.set(p.album, [...(map.get(p.album) ?? []), p]));
    return [...map].map(([name, items]) => ({
      id: name,
      name,
      cover: items[0].uri,
      count: items.length,
    }));
  }, [photos]);

  const addPhotos = (uris: string[], album: string) => {
    const nuevas = uris.map((uri, i) => ({ id: `${Date.now()}-${i}`, uri, album }));
    setPhotos((prev) => [...prev, ...nuevas]);
  };

  // ----- Origen -----
  const handleCamera = () => {
    setOriginOpen(false);
    setCameraOpen(true);
  };

  const handleGallery = async () => {
    setOriginOpen(false);
    const perm = await ExpoImagePicker.requestMediaLibraryPermissionsAsync();
    if (!perm.granted) {
      Alert.alert('Permiso denegado', 'Necesitamos acceso a tus fotos.');
      return;
    }
    const result = await ExpoImagePicker.launchImageLibraryAsync({
      mediaTypes: ['images'],
      allowsMultipleSelection: true,
      quality: 1,
    });
    if (!result.canceled) {
      addPhotos(result.assets.map((a) => a.uri), 'Galería');
    }
  };

  // ----- Cámara / Vista previa -----
  const handleCapture = (uri: string) => {
    setCameraOpen(false);
    setPreviewUri(uri);
  };

  const handleSave = () => {
    if (previewUri) addPhotos([previewUri], 'Camera');
    setPreviewUri(null);
  };

  const handleRetake = () => {
    setPreviewUri(null);
    setCameraOpen(true);
  };

  // ----- Qué pantalla mostrar -----
  if (cameraOpen) {
    return <CameraComponent onCapture={handleCapture} onClose={() => setCameraOpen(false)} />;
  }

  if (previewUri) {
    return (
      <ImagePreview
        uri={previewUri}
        onRetake={handleRetake}
        onSave={handleSave}
        onDiscard={() => setPreviewUri(null)}
      />
    );
  }

  return (
    <>
      <GalleryView
        photos={photos}
        albums={albums}
        tab={tab}
        onTabChange={setTab}
        onAddPress={() => setOriginOpen(true)}
      />
      <ImagePickerComponent
        visible={originOpen}
        onCamera={handleCamera}
        onGallery={handleGallery}
        onCancel={() => setOriginOpen(false)}
      />
    </>
  );
}