// TimeGarden – first development version (0.1.0)
import React, { useEffect, useState } from 'react';
import { View, Text, StyleSheet, Pressable, Modal, StatusBar, ScrollView } from 'react-native';
import { SafeAreaProvider, SafeAreaView } from 'react-native-safe-area-context';
import { getTimePeriod, getSeason } from './timeUtils';

const skies = { Morning: '#F8C471', Afternoon: '#87CEEB', Evening: '#E59866', Night: '#14213D' };
const grounds = { Spring: '#8BC34A', Summer: '#388E3C', Autumn: '#A67C52', Winter: '#E8E8E8' };

function GardenScreen() {
  // State stores the live device time and help window visibility.
  const [currentTime, setCurrentTime] = useState(() => new Date());
  const [helpVisible, setHelpVisible] = useState(false);
  useEffect(() => {
    const timer = setInterval(() => setCurrentTime(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);
  const period = getTimePeriod(currentTime.getHours());
  const season = getSeason(currentTime.getMonth() + 1);
  const night = period === 'Night';
  return (
    <SafeAreaView style={styles.safe}>
      <StatusBar barStyle="light-content" backgroundColor="#264D36" />
      <ScrollView contentContainerStyle={styles.container}>
        <View style={styles.header}>
          <Text style={styles.title}>TimeGarden</Text>
          <Text style={styles.subtitle}>Experience Time Through Nature</Text>
        </View>
        <View style={[styles.sky, { backgroundColor: skies[period] }]}>
          <View accessibilityLabel={night ? 'Moon' : 'Sun'} accessible style={[styles.orb, { backgroundColor: night ? '#F4F4F4' : '#FFD700' }]} />
          <Text style={[styles.clock, { color: night ? '#FFFFFF' : '#17202A' }]}>{currentTime.toLocaleTimeString('en-GB', { hour12: false })}</Text>
        </View>
        <View style={[styles.ground, { backgroundColor: grounds[season] }]}>
          <View style={styles.tree}>
            <View style={styles.leaves} />
            <View style={styles.trunk} />
          </View>
        </View>
        <View style={styles.info}>
          <Text style={styles.infoText}>Date: {currentTime.toLocaleDateString('en-GB')}</Text>
          <Text style={styles.infoText}>Time period: {period}</Text>
          <Text style={styles.infoText}>Season: {season}</Text>
          <Text style={styles.live}>Live Time Mode</Text>
        </View>
        <Pressable style={styles.button} accessibilityRole="button" onPress={() => setHelpVisible(true)}><Text style={styles.buttonText}>Help</Text></Pressable>
        <Modal visible={helpVisible} transparent animationType="fade" onRequestClose={() => setHelpVisible(false)}>
          <View style={styles.overlay}><View style={styles.modal}>
            <Text style={styles.modalTitle}>Welcome to TimeGarden</Text>
            <Text style={styles.modalText}>The garden changes according to your device's local time, date and season. This first version uses fixed time bands and UK meteorological seasons.</Text>
            <Pressable style={styles.button} accessibilityRole="button" onPress={() => setHelpVisible(false)}><Text style={styles.buttonText}>Close</Text></Pressable>
          </View></View>
        </Modal>
      </ScrollView>
    </SafeAreaView>
  );
}
export default function App() {
  return <SafeAreaProvider><GardenScreen /></SafeAreaProvider>;
}
const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: '#264D36' },
  container: { flexGrow: 1, backgroundColor: '#FFFFFF' },
  header: { padding: 18, backgroundColor: '#264D36', alignItems: 'center' },
  title: { fontSize: 32, fontWeight: 'bold', color: '#FFFFFF' },
  subtitle: { fontSize: 14, color: '#FFFFFF', marginTop: 5 },
  sky: { flexGrow: 3, minHeight: 180, alignItems: 'center', justifyContent: 'center' },
  orb: { width: 80, height: 80, borderRadius: 40, marginBottom: 15 },
  clock: { fontSize: 34, fontWeight: 'bold' },
  ground: { flexGrow: 2, minHeight: 165, alignItems: 'center', justifyContent: 'flex-end' },
  tree: { alignItems: 'center', marginBottom: 10 },
  leaves: { width: 90, height: 90, borderRadius: 45, backgroundColor: '#26734D' },
  trunk: { width: 22, height: 50, backgroundColor: '#795548' },
  info: { padding: 15, alignItems: 'center' },
  infoText: { fontSize: 17, color: '#17202A', marginBottom: 5 },
  live: { fontSize: 16, fontWeight: 'bold', color: '#26734D' },
  button: { backgroundColor: '#264D36', padding: 15, borderRadius: 10, margin: 12, alignItems: 'center' },
  buttonText: { color: '#FFFFFF', fontSize: 16, fontWeight: 'bold' },
  overlay: { flex: 1, backgroundColor: 'rgba(0,0,0,0.6)', justifyContent: 'center', padding: 25 },
  modal: { backgroundColor: '#FFFFFF', padding: 20, borderRadius: 15 },
  modalTitle: { fontSize: 24, fontWeight: 'bold', textAlign: 'center' },
  modalText: { fontSize: 16, lineHeight: 24, marginTop: 15 }
});
