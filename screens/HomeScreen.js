import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  Pressable,
  Alert,
} from 'react-native';

export default function HomeScreen() {
  const handleNotification = () => {
    Alert.alert(
      'Notifikasi',
      'Belum ada notifikasi baru.'
    );
  };

  return (
    <ScrollView
      style={styles.container}
      showsVerticalScrollIndicator={false}
    >
      {/* Header */}
      <View style={styles.header}>
        <View>
          <Text style={styles.smallText}>
            202413010
          </Text>
          <Text style={styles.title}>
            Dashboard
          </Text>S
        </View>

        <Pressable
          style={styles.notification}
          onPress={handleNotification}
        >
          <Text style={styles.notificationIcon}>🔔</Text>
        </Pressable>
      </View>

      {/* Welcome Card */}
      <View style={styles.welcomeCard}>
        <Text style={styles.welcome}>
          Halo, Fitri Amalia Ramadhani! 👋
        </Text>
        <Text style={styles.welcomeDescription}>
          Selamat datang di 202413010
          Management System.
        </Text>
      </View>

      {/* Ringkasan Gudang */}
      <Text style={styles.sectionTitle}>
        Ringkasan Gudang
      </Text>

      <View style={styles.statsContainer}>
        <View style={styles.statCard}>
          <Text style={styles.statIcon}>📦</Text>
          <Text style={styles.statNumber}>150</Text>
          <Text style={styles.statLabel}>Barang</Text>
        </View>

        <View style={styles.statCard}>
          <Text style={styles.statIcon}>📥</Text>
          <Text style={styles.statNumber}>40</Text>
          <Text style={styles.statLabel}>Barang Masuk</Text>
        </View>

        <View style={styles.statCard}>
          <Text style={styles.statIcon}>📤</Text>
          <Text style={styles.statNumber}>20</Text>
          <Text style={styles.statLabel}>Barang Keluar</Text>
        </View>
      </View>

      {/* Menu Utama */}
      <Text style={styles.sectionTitle}>
        Menu Utama
      </Text>

      <View style={styles.menuContainer}>
        <Pressable style={styles.menuCard}>
          <Text style={styles.menuIcon}>📦</Text>
          <View>
            <Text style={styles.menuTitle}>
              Data Barang
            </Text>
            <Text style={styles.menuDescription}>
              Kelola data barang gudang
            </Text>
          </View>
        </Pressable>

        <Pressable style={styles.menuCard}>
          <Text style={styles.menuIcon}>🔄</Text>
          <View>
            <Text style={styles.menuTitle}>
              Transaksi
            </Text>
            <Text style={styles.menuDescription}>
              Kelola barang masuk dan keluar
            </Text>
          </View>
        </Pressable>

        <Pressable style={styles.menuCard}>
          <Text style={styles.menuIcon}>📋</Text>
          <View>
            <Text style={styles.menuTitle}>
              Riwayat
            </Text>
            <Text style={styles.menuDescription}>
              Lihat riwayat transaksi
            </Text>
          </View>
        </Pressable>
      </View>

      {/* Informasi */}
      <View style={styles.infoCard}>
        <Text style={styles.infoTitle}>
          💡 Informasi
        </Text>
        <Text style={styles.infoText}>
          Gunakan aplikasi ini untuk mengelola
          data barang dan aktivitas gudang
          secara lebih terstruktur.
        </Text>
      </View>

      {/* Footer */}
      <Text style={styles.footer}>
        Mobile Warehouse Management System
      </Text>
      <Text style={styles.version}>
        Modul 2 • React Native + Expo
      </Text>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff1dc',
    paddingHorizontal: 20,
  },

  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: 55,
    marginBottom: 20,
  },

  smallText: {
    fontSize: 11,
    fontWeight: '700',
    color: '#8B6F52',
    letterSpacing: 1,
  },

  title: {
    fontSize: 28,
    fontWeight: '800',
    color: '#6B4F3A',
    marginTop: 3,
  },

  notification: {
    width: 45,
    height: 45,
    borderRadius: 23,
    backgroundColor: '#F5E6CC',
    alignItems: 'center',
    justifyContent: 'center',
  },

  notificationIcon: {
    fontSize: 20,
  },

  welcomeCard: {
    backgroundColor: '#6B4F3A',
    borderRadius: 18,
    padding: 22,
    marginBottom: 25,
  },

  welcome: {
    color: '#F5E6CC',
    fontSize: 20,
    fontWeight: '800',
    marginBottom: 8,
  },

  welcomeDescription: {
    color: '#F5E6CC',
    fontSize: 13,
    lineHeight: 20,
  },

  sectionTitle: {
    fontSize: 18,
    fontWeight: '800',
    color: '#6B4F3A',
    marginBottom: 14,
  },

  statsContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 28,
  },

  statCard: {
    width: '31%',
    backgroundColor: '#EBD8B7',
    borderRadius: 15,
    paddingVertical: 17,
    alignItems: 'center',
  },

  statIcon: {
    fontSize: 24,
    marginBottom: 6,
  },

  statNumber: {
    fontSize: 20,
    fontWeight: '800',
    color: '#6B4F3A',
  },

  statLabel: {
    fontSize: 11,
    color: '#8B6F52',
    marginTop: 4,
    textAlign: 'center',
  },

  menuContainer: {
    marginBottom: 20,
  },

  menuCard: {
    backgroundColor: '#F5E6CC',
    borderRadius: 15,
    padding: 17,
    marginBottom: 12,
    flexDirection: 'row',
    alignItems: 'center',
  },

  menuIcon: {
    fontSize: 27,
    marginRight: 15,
  },

  menuTitle: {
    fontSize: 15,
    fontWeight: '800',
    color: '#6B4F3A',
  },

  menuDescription: {
    fontSize: 12,
    color: '#8B6F52',
    marginTop: 3,
  },

  infoCard: {
    backgroundColor: '#DCC5A1',
    borderRadius: 15,
    padding: 18,
    marginBottom: 25,
  },

  infoTitle: {
    fontSize: 15,
    fontWeight: '800',
    color: '#6B4F3A',
    marginBottom: 8,
  },

  infoText: {
    fontSize: 13,
    color: '#8B6F52',
    lineHeight: 20,
  },

  footer: {
    textAlign: 'center',
    color: '#8B6F52',
    fontSize: 12,
  },

  version: {
    textAlign: 'center',
    color: '#8B6F52',
    fontSize: 11,
    marginTop: 5,
    marginBottom: 30,
  },
});
