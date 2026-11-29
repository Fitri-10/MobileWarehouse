
import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  Pressable,
  Alert,
} from 'react-native';

export default function App() {
  const handlePress = () => {
    Alert.alert(
      'Mobile Warehouse',
      'Selamat datang di Fitri Warehouse!'
    );
  };

  return (
    <View style={styles.container}>

      <Text style={styles.icon}>📦</Text>

      <Text style={styles.title}>
        Mobile Warehouse
      </Text>

      <Text style={styles.subtitle}>
        Management System
      </Text>

      <View style={styles.warehouseCard}>
        <Text style={styles.statText}>
          Gudang Simulasi 
        </Text>
        
        <Text style={styles.warehouseTitle}>
          Fitri Warehouse
        </Text>

        <Text style={styles.statNumber}>
          120
        </Text>

        <Text style={styles.statText}>
          Barang Aktif
        </Text>
      </View>

      <View style={styles.identityCard}>
        <Text style={styles.identityTitle}>
          Identitas Mahasiswa
        </Text>

        <Text style={styles.identityText}>
          Nama: Fitri Amalia Ramadhani
        </Text>

        <Text style={styles.identityText}>
          NIM: 202413010
        </Text>

        <Text style={styles.identityText}>
          Program Studi: Sistem Informasi
        </Text>
      </View>

      <Pressable
        style={styles.button}
        onPress={handlePress}
      >
        <Text style={styles.buttonText}>
          Mulai Aplikasi
        </Text>
      </Pressable>

      <Text style={styles.footer}>
        Modul 1 - Project Initialization
      </Text>

    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F5EBDD',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 24,
  },

  icon: {
    fontSize: 55,
    marginBottom: 10,
  },

  title: {
    fontSize: 27,
    fontWeight: '800',
    color: '#594331',
  },

  subtitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#A47C55',
    marginTop: 5,
  },

  warehouseCard: {
    width: '100%',
    backgroundColor: '#FFFCF7',
    padding: 20,
    borderRadius: 15,
    alignItems: 'center',
    marginTop: 25,
    marginBottom: 18,
    borderWidth: 1,
    borderColor: '#E5D5BF',
  },

  warehouseTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#594331',
  },

  statNumber: {
    fontSize: 36,
    fontWeight: 'bold',
    color: '#A47C55',
    marginTop: 10,
  },

  statText: {
    fontSize: 14,
    color: '#806B58',
  },

  identityCard: {
    width: '100%',
    backgroundColor: '#FFFCF7',
    padding: 18,
    borderRadius: 15,
    marginBottom: 20,
    borderWidth: 1,
    borderColor: '#E5D5BF',
  },

  identityTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#594331',
    marginBottom: 12,
  },

  identityText: {
    fontSize: 13,
    color: '#806B58',
    marginBottom: 8,
  },

  button: {
    width: '100%',
    height: 52,
    borderRadius: 12,
    backgroundColor: '#8B674A',
    alignItems: 'center',
    justifyContent: 'center',
  },

  buttonText: {
    color: '#FFFFFF',
    fontSize: 15,
    fontWeight: 'bold',
  },

  footer: {
    marginTop: 20,
    fontSize: 12,
    color: '#A18C76',
  },
});
