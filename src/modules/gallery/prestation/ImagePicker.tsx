import * as ExpoImagePicker from 'expo-image-picker';
import { Alert } from 'react-native';


export async function pickImagesFromLibrary(): Promise<string[]> {
  const perm = await ExpoImagePicker.requestMediaLibraryPermissionsAsync();
  if (!perm.granted) {
    Alert.alert('Permiso denegado', 'Necesitamos acceso a tus fotos.');
    return [];
  }

  const result = await ExpoImagePicker.launchImageLibraryAsync({
    mediaTypes: ['images'],
    allowsMultipleSelection: true,
    quality: 1,
  });

  return result.canceled ? [] : result.assets.map((a) => a.uri);
}