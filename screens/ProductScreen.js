
import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  FlatList,
  Pressable,
  Alert,
  TextInput,
} from 'react-native';

// Data barang
const products = [
  {
    id: '1',
    code: 'BRG001',
    name: 'Laptop Lenovo',
    category: 'Elektronik',
    stock: 15,
  },
  {
    id: '2',
    code: 'BRG002',
    name: 'Keyboard Mechanical',
    category: 'Aksesoris',
    stock: 30,
  },
  {
    id: '3',
    code: 'BRG003',
    name: 'Mouse Wireless',
    category: 'Aksesoris',
    stock: 45,
  },
  {
    id: '4',
    code: 'BRG004',
    name: 'Monitor 24 Inch',
    category: 'Elektronik',
    stock: 12,
  },
  {
    id: '5',
    code: 'BRG005',
    name: 'Printer Epson',
    category: 'Elektronik',
    stock: 10,
  },
  {
    id: '6',
    code: 'BRG006',
    name: 'Kertas A4',
    category: 'ATK',
    stock: 100,
  },
  {
    id: '7',
    code: 'BRG007',
    name: 'Pulpen',
    category: 'ATK',
    stock: 150,
  },
  {
    id: '8',
    code: 'BRG008',
    name: 'Flashdisk 64GB',
    category: 'Aksesoris',
    stock: 25,
  },
  {
    id: '9',
    code: 'BRG009',
    name: 'Scanner Canon',
    category: 'Elektronik',
    stock: 8,
  },
  {
    id: '10',
    code: 'BRG010',
    name: 'Proyektor Epson',
    category: 'Elektronik',
    stock: 12,
  },
  {
    id: '11',
    code: 'BRG011',
    name: 'Flashdisk Sandisk',
    category: 'Aksesoris',
    stock: 25,
  },
  {
    id: '12',
    code: 'BRG012',
    name: 'Mouse Logitech',
    category: 'Aksesoris',
    stock: 18,
  },
  {
    id: '13',
    code: 'BRG013',
    name: 'Stapler',
    category: 'Peralatan Kantor',
    stock: 15,
  },
  {
    id: '14',
    code: 'BRG014',
    name: 'Gunting',
    category: 'Peralatan Kantor',
    stock: 40,
  },
  {
    id: '15',
    code: 'BRG015',
    name: 'Kursi Kantor',
    category: 'Furniture',
    stock: 10,
  },
];

// Daftar kategori
const categories = [
  'Semua',
  'Elektronik',
  'Aksesoris',
  'ATK',
  'Furniture',
  'Peralatan Kantor',
];

// Daftar filter kondisi stok
const stockFilters = [
  'Semua Stok',
  'Stok Tersedia',
  'Stok Menipis',
  'Stok Habis',
];

export default function ProductScreen() {
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState('Semua');
  const [selectedStock, setSelectedStock] = useState('Semua Stok');

  // Pencarian dan filter barang
  const filteredProducts = products.filter((item) => {
    const keyword = search.toLowerCase();

    const matchesSearch =
      item.name.toLowerCase().includes(keyword) ||
      item.code.toLowerCase().includes(keyword);

    const matchesCategory =
      category === 'Semua' ||
      item.category === category;

    const matchesStock =
      selectedStock === 'Semua Stok' ||
      (selectedStock === 'Stok Tersedia' && item.stock > 10) ||
      (selectedStock === 'Stok Menipis' &&
        item.stock >= 1 && item.stock <= 10) ||
      (selectedStock === 'Stok Habis' && item.stock === 0);

    return matchesSearch && matchesCategory && matchesStock;
  });

  // Menampilkan detail barang
  const handleDetail = (item) => {
    Alert.alert(
      'Detail Barang',
      `Kode Barang : ${item.code}\n\n` +
      `Nama Barang : ${item.name}\n\n` +
      `Kategori : ${item.category}\n\n` +
      `Stok : ${item.stock}`
    );
  };

  // Tampilan setiap barang
  const renderItem = ({ item }) => (
    <Pressable
      style={styles.card}
      onPress={() => handleDetail(item)}
    >
      <View style={styles.iconContainer}>
        <Text style={styles.icon}>📦</Text>
      </View>

      <View style={styles.info}>
        <Text style={styles.code}>
          {item.code}
        </Text>

        <Text style={styles.name}>
          {item.name}
        </Text>

        <Text style={styles.categoryText}>
          {item.category}
        </Text>
      </View>

      <View style={styles.stockBox}>
        <Text style={styles.stockNumber}>
          {item.stock}
        </Text>

        <Text style={styles.stockText}>
          stok
        </Text>
      </View>
    </Pressable>
  );

  return (
    <View style={styles.container}>
      {/* Judul halaman */}
      <Text style={styles.title}>
        Data Barang
      </Text>

      <Text style={styles.subtitle}>
        Kelola inventori barang gudang
      </Text>

      {/* Kolom pencarian */}
      <View style={styles.searchContainer}>
        <Text style={styles.searchIcon}>🔍</Text>

        <TextInput
          style={styles.searchInput}
          placeholder="Cari kode atau nama barang..."
          placeholderTextColor="#9B8A78"
          value={search}
          onChangeText={setSearch}
        />
      </View>

      {/* Filter kategori */}
      <Text style={styles.filterTitle}>
        Filter Kategori
      </Text>

      <View style={styles.categoryContainer}>
        {categories.map((item) => (
          <Pressable
            key={item}
            style={[
              styles.categoryButton,
              category === item &&
                styles.categoryButtonActive,
            ]}
            onPress={() => setCategory(item)}
          >
            <Text
              style={[
                styles.categoryButtonText,
                category === item &&
                  styles.categoryButtonTextActive,
              ]}
            >
              {item}
            </Text>
          </Pressable>
        ))}
      </View>

      {/* Filter kondisi stok */}
      <Text style={styles.filterTitle}>
        Filter Kondisi Stok
      </Text>

      <View style={styles.categoryContainer}>
        {stockFilters.map((item) => (
          <Pressable
            key={item}
            style={[
              styles.categoryButton,
              selectedStock === item &&
                styles.categoryButtonActive,
            ]}
            onPress={() => setSelectedStock(item)}
          >
            <Text
              style={[
                styles.categoryButtonText,
                selectedStock === item &&
                  styles.categoryButtonTextActive,
              ]}
            >
              {item}
            </Text>
          </Pressable>
        ))}
      </View>

      {/* Jumlah hasil pencarian */}
      <View style={styles.resultContainer}>
        <Text style={styles.resultText}>
          {filteredProducts.length} barang ditemukan
        </Text>

        {search.length > 0 && (
          <Text style={styles.searchResult}>
            Pencarian: "{search}"
          </Text>
        )}
      </View>

      {/* Daftar barang */}
      <FlatList
        data={filteredProducts}
        keyExtractor={(item) => item.id}
        renderItem={renderItem}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.listContent}
        ListEmptyComponent={
          <View style={styles.emptyContainer}>
            <Text style={styles.emptyIcon}>📦</Text>

            <Text style={styles.emptyTitle}>
              Barang tidak ditemukan
            </Text>

            <Text style={styles.emptyText}>
              Coba gunakan kata kunci atau kategori
              yang berbeda.
            </Text>
          </View>
        }
      />
    </View>
  );
}

// Pengaturan tampilan
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff1dc',
    paddingHorizontal: 20,
    paddingTop: 55,
  },

  title: {
    fontSize: 28,
    fontWeight: '800',
    color: '#6B4F3A',
  },

  subtitle: {
    fontSize: 13,
    color: '#8B6F52',
    marginTop: 5,
    marginBottom: 18,
  },

  searchContainer: {
    height: 50,
    backgroundColor: '#F5E6CC',
    borderRadius: 14,
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 15,
    marginBottom: 18,
  },

  searchIcon: {
    fontSize: 18,
    marginRight: 10,
  },

  searchInput: {
    flex: 1,
    fontSize: 13,
    color: '#6B4F3A',
  },

  filterTitle: {
    fontSize: 14,
    fontWeight: '800',
    color: '#6B4F3A',
    marginBottom: 10,
  },

  categoryContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
    marginBottom: 15,
  },

  categoryButton: {
    paddingHorizontal: 15,
    paddingVertical: 8,
    borderRadius: 20,
    backgroundColor: '#F5E6CC',
  },

  categoryButtonActive: {
    backgroundColor: '#6B4F3A',
  },

  categoryButtonText: {
    fontSize: 12,
    fontWeight: '700',
    color: '#8B6F52',
  },

  categoryButtonTextActive: {
    color: '#F5E6CC',
  },

  resultContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
  },

  resultText: {
    fontSize: 12,
    fontWeight: '700',
    color: '#6B4F3A',
  },

  searchResult: {
    fontSize: 11,
    color: '#8B6F52',
  },

  listContent: {
    paddingBottom: 30,
  },

  card: {
    backgroundColor: '#F5E6CC',
    borderRadius: 16,
    padding: 15,
    marginBottom: 12,
    flexDirection: 'row',
    alignItems: 'center',
  },

  iconContainer: {
    width: 48,
    height: 48,
    borderRadius: 14,
    backgroundColor: '#EBD8B7',
    alignItems: 'center',
    justifyContent: 'center',
  },

  icon: {
    fontSize: 24,
  },

  info: {
    flex: 1,
    marginLeft: 13,
  },

  code: {
    fontSize: 10,
    fontWeight: '700',
    color: '#8B6F52',
  },

  name: {
    fontSize: 14,
    fontWeight: '800',
    color: '#6B4F3A',
    marginTop: 2,
  },

  categoryText: {
    fontSize: 11,
    color: '#8B6F52',
    marginTop: 3,
  },

  stockBox: {
    alignItems: 'center',
    marginLeft: 10,
  },

  stockNumber: {
    fontSize: 20,
    fontWeight: '800',
    color: '#6B4F3A',
  },

  stockText: {
    fontSize: 10,
    color: '#8B6F52',
  },

  emptyContainer: {
    alignItems: 'center',
    paddingTop: 60,
    paddingHorizontal: 30,
  },

  emptyIcon: {
    fontSize: 50,
    marginBottom: 15,
  },

  emptyTitle: {
    fontSize: 16,
    fontWeight: '800',
    color: '#6B4F3A',
  },

  emptyText: {
    fontSize: 13,
    color: '#8B6F52',
    textAlign: 'center',
    lineHeight: 20,
    marginTop: 7,
  },
});
