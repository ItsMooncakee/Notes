import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { useMemo, useState } from 'react';
import {
  FlatList,
  Image,
  Pressable,
  StyleSheet,
  Text,
  View,
  useWindowDimensions,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { ImagePickerComponent } from './ImagePickerComponent';

const ACCENT = '#0AA5DC';
const CARD_BG = '#D9DCE1';
const GAP = 20;
const PADDING = 20;

type Photo = { id: string; uri: string; album: string };

// Pantalla principal (la que renderiza index.tsx).
// Solo se encarga de la galería: fotos, álbumes, tabs y el botón +.
export function GalleryView() {
  const [photos, setPhotos] = useState<Photo[]>([]);
  const [tab, setTab] = useState<'photos' | 'albums'>('photos');
  const [originOpen, setOriginOpen] = useState(false);

  const { width } = useWindowDimensions();
  const cardSize = (width - PADDING * 2 - GAP) / 2;

  // Álbumes calculados a partir de las fotos
  const albums = useMemo(() => {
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

  const empty = (
    <View style={styles.empty}>
      <Ionicons name="images-outline" size={64} color={ACCENT} />
      <Text style={styles.emptyText}>Aún no hay fotos.{'\n'}Presiona + para agregar.</Text>
    </View>
  );

  return (
    <>
      <LinearGradient colors={['#FFFFFF', '#F1F6FB', '#C9E8F5']} style={styles.container}>
        <SafeAreaView style={styles.safe} edges={['top']}>
          <View style={styles.header}>
            <Pressable hitSlop={10}>
              <Ionicons name="bookmark-outline" size={30} color={ACCENT} />
            </Pressable>
            <Text style={styles.title}>
              {tab === 'photos' ? `Fotos (${photos.length})` : 'Álbumes'}
            </Text>
            <Pressable hitSlop={10}>
              <Ionicons name="ellipsis-vertical" size={26} color={ACCENT} />
            </Pressable>
          </View>

          {tab === 'photos' ? (
            <FlatList
              key="photos"
              data={photos}
              keyExtractor={(item) => item.id}
              numColumns={2}
              columnWrapperStyle={{ gap: GAP }}
              contentContainerStyle={styles.grid}
              showsVerticalScrollIndicator={false}
              ListEmptyComponent={empty}
              renderItem={({ item }) => (
                <Image
                  source={{ uri: item.uri }}
                  style={[styles.card, { width: cardSize, height: cardSize }]}
                />
              )}
            />
          ) : (
            <FlatList
              key="albums"
              data={albums}
              keyExtractor={(item) => item.id}
              numColumns={2}
              columnWrapperStyle={{ gap: GAP }}
              contentContainerStyle={styles.grid}
              showsVerticalScrollIndicator={false}
              ListEmptyComponent={empty}
              renderItem={({ item }) => (
                <Pressable style={{ width: cardSize }}>
                  <Image
                    source={{ uri: item.cover }}
                    style={[styles.card, { width: cardSize, height: cardSize }]}
                  />
                  <Text style={styles.albumName}>
                    {item.name} ({item.count})
                  </Text>
                </Pressable>
              )}
            />
          )}
        </SafeAreaView>

        <Pressable style={styles.fab} onPress={() => setOriginOpen(true)}>
          <Ionicons name="add" size={34} color="#fff" />
        </Pressable>

        <View style={styles.tabBar}>
          <Pressable style={styles.tab} onPress={() => setTab('photos')}>
            <Text style={[styles.tabText, tab === 'photos' && styles.tabActive]}>Fotos</Text>
          </Pressable>
          <Pressable style={styles.tab} onPress={() => setTab('albums')}>
            <Text style={[styles.tabText, tab === 'albums' && styles.tabActive]}>Albums</Text>
          </Pressable>
        </View>
      </LinearGradient>

      <ImagePickerComponent
        visible={originOpen}
        onClose={() => setOriginOpen(false)}
        onAdd={addPhotos}
      />
    </>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  safe: { flex: 1 },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: PADDING,
    paddingVertical: 16,
  },
  title: { fontSize: 22, fontWeight: '500', color: ACCENT },
  grid: { flexGrow: 1, paddingHorizontal: PADDING, paddingTop: 16, paddingBottom: 100, gap: GAP },
  card: { backgroundColor: CARD_BG },
  albumName: { marginTop: 8, textAlign: 'center', fontSize: 15, color: '#333' },
  empty: { flex: 1, alignItems: 'center', justifyContent: 'center', marginTop: 120, gap: 12 },
  emptyText: { textAlign: 'center', fontSize: 16, color: '#666' },
  fab: {
    position: 'absolute',
    right: 24,
    bottom: 110,
    width: 60,
    height: 60,
    borderRadius: 30,
    backgroundColor: '#F06BA8',
    alignItems: 'center',
    justifyContent: 'center',
    elevation: 6,
  },
  tabBar: { flexDirection: 'row', backgroundColor: ACCENT, paddingBottom: 24, paddingTop: 16 },
  tab: { flex: 1, alignItems: 'center' },
  tabText: { fontSize: 20, fontWeight: '500', color: 'rgba(255,255,255,0.55)' },
  tabActive: { color: '#FFFFFF', fontWeight: '700' },
});