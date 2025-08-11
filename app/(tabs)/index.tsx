import { Image } from 'expo-image';
import { ActivityIndicator, Button, ScrollView, StyleSheet } from 'react-native';

import ParallaxScrollView from '@/components/ParallaxScrollView';
import { ThemedText } from '@/components/ThemedText';
import { ThemedView } from '@/components/ThemedView';

import * as DocumentPicker from 'expo-document-picker';
import * as FileSystem from 'expo-file-system';
import { useState } from 'react';

export default function HomeScreen() {
    const [status, setStatus] = useState('');
    const [content, setContent] = useState(null);
    const [loading, setLoading] = useState(false);

    const pickFile = async () => {
      try {
        setLoading(true);
        setStatus('');
        setContent(null);

        const {assets, canceled} = await DocumentPicker.getDocumentAsync({
          type: 'text/csv',            // prova 'text/csv' ma se non trovi nulla usa '*/*' o 'text/*'
          copyToCacheDirectory: true, // utile su Android per ottenere un URI leggibile
        });

        if (canceled) {
          setStatus('Selezione annullata');
          setLoading(false);
          return;
        }

        const res = assets[0];

        setStatus(`Selezionato: ${res.name} (${res.size ?? 'size n/d'})`);

        // Leggi come testo (UTF-8)
        const text = await FileSystem.readAsStringAsync(res.uri, {
          encoding: FileSystem.EncodingType.UTF8,
        });

        // Per sicurezza non mostriamo tutto se è grande
        setContent(text);
      } catch (err) {
        setStatus('Errore: ' + (err.message ?? String(err)));
      } finally {
        setLoading(false);
      }
    };
  return (
    <ParallaxScrollView
      headerBackgroundColor={{ light: '#A1CEDC', dark: '#1D3D47' }}
      headerImage={
        <Image
          source={require('@/assets/images/partial-react-logo.png')}
          style={styles.reactLogo}
        />
      }>
      <ThemedView style={styles.titleContainer}>
        <ThemedText type="title">HELLO!</ThemedText>
      </ThemedView>
       <Button title="Scegli file CSV" onPress={pickFile} />

      {loading && <ActivityIndicator style={{ marginTop: 12 }} />}

      <ThemedText style={{ marginTop: 12 }}>{status}</ThemedText>

      {content && (
        <ScrollView style={{ marginTop: 12, maxHeight: 400 }}>
          <ThemedText>{content.slice(0, 2000)}</ThemedText>
        </ScrollView>
      )}
    </ParallaxScrollView>
  );
}

const styles = StyleSheet.create({
  titleContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  stepContainer: {
    gap: 8,
    marginBottom: 8,
  },
  reactLogo: {
    height: 178,
    width: 290,
    bottom: 0,
    left: 0,
    position: 'absolute',
  },
});
