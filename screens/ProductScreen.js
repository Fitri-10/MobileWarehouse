
import React, { useEffect, useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  FlatList,
  TextInput,
  Pressable,
  Alert,
  Modal,
  ScrollView,
  KeyboardAvoidingView,
  Platform,
} from 'react-native';

import AsyncStorage from '@react-native-async-storage/async-storage';

const STORAGE_KEY = '@mobile_warehouse_products';

// Data awal barang
const initialProducts = [
  { id: '1', code: 'BRG001', name: 'Laptop Lenovo', category: 'Elektronik', stock: 15 },
  { id: '2', code: 'BRG002', name: 'Keyboard Mechanical', category: 'Aksesoris', stock: 30 },
  { id: '3', code: 'BRG003', name: 'Mouse Wireless', category: 'Aksesoris', stock: 45 },
  { id: '4', code: 'BRG004', name: 'Monitor 24 Inch', category: 'Elektronik', stock: 12 },
  { id: '5', code: 'BRG005', name: 'Printer Epson', category: 'Elektronik', stock: 10 },
  { id: '6', code: 'BRG006', name: 'Kertas A4', category: 'ATK', stock: 100 },
  { id: '7', code: 'BRG007', name: 'Pulpen', category: 'ATK', stock: 150 },
  { id: '8', code: 'BRG008', name: 'Flashdisk 64GB', category: 'Aksesoris', stock: 25 },
];

const categories = [
  'Semua',
  'Elektronik',
  'Aksesoris',
  'ATK',
];

// Pilihan filter kondisi stok
const stockFilters = [
  'Semua',
  'Stok Aman',
  'Stok Menipis',
  'Stok Habis',
];

const formCategories = [
  'Elektronik',
  'Aksesoris',
  'ATK',
];

export default function ProductScreen() {
  const [products, setProducts] = useState([]);
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState('Semua');

  // State filter kondisi stok
  const [stockFilter, setStockFilter] = useState('Semua');

  const [modalVisible, setModalVisible] = useState(false);
  const [editingProduct, setEditingProduct] = useState(null);

  const [code, setCode] = useState('');
  const [name, setName] = useState('');
  const [productCategory, setProductCategory] = useState('Elektronik');
  const [stock, setStock] = useState('');

  // Memuat data saat halaman dibuka
  useEffect(() => {
    loadProducts();
  }, []);

  // Mengambil data dari AsyncStorage
  const loadProducts = async () => {
    try {
      const storedData = await AsyncStorage.getItem(STORAGE_KEY);

      if (storedData !== null) {
        setProducts(JSON.parse(storedData));
      } else {
        setProducts(initialProducts);

        await AsyncStorage.setItem(
          STORAGE_KEY,
          JSON.stringify(initialProducts)
        );
      }
    } catch (error) {
      console.log('Gagal mengambil data:', error);
      Alert.alert('Error', 'Gagal mengambil data barang.');
    }
  };

  // Menyimpan data ke AsyncStorage
  const saveProducts = async (data) => {
    try {
      await AsyncStorage.setItem(
        STORAGE_KEY,
        JSON.stringify(data)
      );
    } catch (error) {
      console.log('Gagal menyimpan data:', error);
      Alert.alert('Error', 'Gagal menyimpan data barang.');
    }
  };

  // Menentukan kondisi stok barang
  const getStockStatus = (stock) => {
    if (stock > 20) {
      return {
        label: 'Stok Aman',
        backgroundColor: '#D1EAD5',
        textColor: '#26733B',
      };
    } else if (stock >= 1) {
      return {
        label: 'Stok Menipis',
        backgroundColor: '#FCE8B2',
        textColor: '#946200',
      };
    } else {
      return {
        label: 'Stok Habis',
        backgroundColor: '#F5D0CC',
        textColor: '#A83232',
      };
    }
  };

  // Mengosongkan form
  const resetForm = () => {
    setCode('');
    setName('');
    setProductCategory('Elektronik');
    setStock('');
    setEditingProduct(null);
  };

  // Membuka form tambah barang
  const handleAdd = () => {
    resetForm();
    setModalVisible(true);
  };

  // Membuka form edit barang
  const handleEdit = (product) => {
    setEditingProduct(product);
    setCode(product.code);
    setName(product.name);
    setProductCategory(product.category);
    setStock(String(product.stock));
    setModalVisible(true);
  };

  // Menyimpan data barang
  const handleSave = async () => {
    if (
      code.trim() === '' ||
      name.trim() === '' ||
      stock.trim() === ''
    ) {
      Alert.alert('Validasi', 'Semua field harus diisi.');
      return;
    }

    const stockNumber = Number(stock);

    if (!Number.isFinite(stockNumber)) {
      Alert.alert('Validasi', 'Stok harus berupa angka.');
      return;
    }

    if (stockNumber < 0) {
      Alert.alert('Validasi', 'Stok tidak boleh kurang dari 0.');
      return;
    }

    const codeExists = products.some(
      (item) =>
        item.code.toLowerCase() === code.trim().toLowerCase() &&
        item.id !== editingProduct?.id
    );

    if (codeExists) {
      Alert.alert('Validasi', 'Kode barang sudah digunakan.');
      return;
    }

    let updatedProducts;

    if (editingProduct) {
      updatedProducts = products.map((item) => {
        if (item.id === editingProduct.id) {
          return {
            ...item,
            code: code.trim(),
            name: name.trim(),
            category: productCategory,
            stock: stockNumber,
          };
        }

        return item;
      });
    } else {
      const newProduct = {
        id: Date.now().toString(),
        code: code.trim(),
        name: name.trim(),
        category: productCategory,
        stock: stockNumber,
      };

      updatedProducts = [...products, newProduct];
    }

    setProducts(updatedProducts);
    await saveProducts(updatedProducts);

    setModalVisible(false);
    resetForm();

    Alert.alert(
      'Berhasil',
      editingProduct
        ? 'Data barang berhasil diperbarui.'
        : 'Barang berhasil ditambahkan.'
    );
  };

  // Menghapus barang
  const handleDelete = (product) => {
    Alert.alert(
      'Hapus Barang',
      `Apakah Anda yakin ingin menghapus ${product.name}?`,
      [
        {
          text: 'Batal',
          style: 'cancel',
        },
        {
          text: 'Hapus',
          style: 'destructive',
          onPress: async () => {
            const updatedProducts = products.filter(
              (item) => item.id !== product.id
            );

            setProducts(updatedProducts);
            await saveProducts(updatedProducts);

            Alert.alert('Berhasil', 'Barang berhasil dihapus.');
          },
        },
      ]
    );
  };

  // Menampilkan detail barang
  const handleDetail = (product) => {
    Alert.alert(
      product.name,
      `Kode Barang : ${product.code}\n` +
        `Kategori : ${product.category}\n` +
        `Stok : ${product.stock}\n` +
        `Kondisi : ${getStockStatus(product.stock).label}`
    );
  };

  // Pencarian dan filter barang
  const filteredProducts = products.filter((product) => {
    const keyword = search.toLowerCase();

    const matchesSearch =
      product.name.toLowerCase().includes(keyword) ||
      product.code.toLowerCase().includes(keyword);

    const matchesCategory =
      category === 'Semua' || product.category === category;

    // Memeriksa kondisi stok barang
    const status = getStockStatus(product.stock).label;

    const matchesStock =
      stockFilter === 'Semua' || status === stockFilter;

    return matchesSearch && matchesCategory && matchesStock;
  });

  // Tampilan setiap barang
  const renderProduct = ({ item }) => {
    const stockStatus = getStockStatus(item.stock);

    return (
      <View style={styles.card}>
        <View style={styles.cardHeader}>
          <View style={styles.info}>
            <Text style={styles.code}>{item.code}</Text>
            <Text style={styles.name}>{item.name}</Text>
          </View>

          <View style={styles.stockBox}>
            <Text style={styles.stockLabel}>Stok</Text>
            <Text style={styles.stockValue}>{item.stock}</Text>
          </View>
        </View>

        {/* Indikator kondisi stok */}
        <View
          style={[
            styles.stockStatus,
            { backgroundColor: stockStatus.backgroundColor },
          ]}
        >
          <Text
            style={[
              styles.stockStatusText,
              { color: stockStatus.textColor },
            ]}
          >
            {stockStatus.label}
          </Text>
        </View>

        <Text style={styles.categoryText}>{item.category}</Text>

        {/* Tombol Detail, Edit, dan Hapus */}
        <View style={styles.actionRow}>
          <Pressable
            style={styles.detailButton}
            onPress={() => handleDetail(item)}
          >
            <Text style={styles.detailText}>Detail</Text>
          </Pressable>

          <Pressable
            style={styles.editButton}
            onPress={() => handleEdit(item)}
          >
            <Text style={styles.editText}>Edit</Text>
          </Pressable>

          <Pressable
            style={styles.deleteButton}
            onPress={() => handleDelete(item)}
          >
            <Text style={styles.deleteText}>Hapus</Text>
          </Pressable>
        </View>
      </View>
    );
  };

  // Tampilan jika barang tidak ditemukan
  const renderEmpty = () => (
    <View style={styles.emptyContainer}>
      <Text style={styles.emptyIcon}>📦</Text>

      <Text style={styles.emptyTitle}>
        Data Tidak Ditemukan
      </Text>

      <Text style={styles.emptyText}>
        Belum ada barang yang sesuai dengan pencarian atau filter.
      </Text>
    </View>
  );

  return (
    <View style={styles.container}>
      {/* Header halaman */}
      <View style={styles.header}>
        <View>
          <Text style={styles.title}>Data Barang</Text>
          <Text style={styles.subtitle}>
            Kelola inventori gudang
          </Text>
        </View>

        <Pressable
          style={styles.addButton}
          onPress={handleAdd}
        >
          <Text style={styles.addButtonText}>+ Tambah</Text>
        </Pressable>
      </View>

      {/* Kolom pencarian */}
      <TextInput
        style={styles.searchInput}
        placeholder="🔍 Cari kode atau nama barang"
        placeholderTextColor="#9B8A78"
        value={search}
        onChangeText={setSearch}
      />

      {/* Filter kategori */}
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        style={styles.categoryScroll}
        contentContainerStyle={styles.categoryContent}
      >
        {categories.map((item) => (
          <Pressable
            key={item}
            onPress={() => setCategory(item)}
            style={[
              styles.categoryButton,
              category === item && styles.categoryButtonActive,
            ]}
          >
            <Text
              style={[
                styles.categoryButtonText,
                category === item && styles.categoryButtonTextActive,
              ]}
            >
              {item}
            </Text>
          </Pressable>
        ))}
      </ScrollView>

      {/* Filter kondisi stok */}
      <Text style={styles.filterTitle}>Filter Kondisi Stok</Text>

      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        style={styles.categoryScroll}
        contentContainerStyle={styles.categoryContent}
      >
        {stockFilters.map((item) => (
          <Pressable
            key={item}
            onPress={() => setStockFilter(item)}
            style={[
              styles.stockFilterButton,
              stockFilter === item && styles.categoryButtonActive,
            ]}
          >
            <Text
              style={[
                styles.categoryButtonText,
                stockFilter === item && styles.categoryButtonTextActive,
              ]}
            >
              {item}
            </Text>
          </Pressable>
        ))}
      </ScrollView>

      {/* Jumlah barang ditemukan */}
      <Text style={styles.resultText}>
        {filteredProducts.length} barang ditemukan
      </Text>

      {/* Daftar barang */}
      <FlatList
        data={filteredProducts}
        keyExtractor={(item) => item.id}
        renderItem={renderProduct}
        ListEmptyComponent={renderEmpty}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={
          filteredProducts.length === 0
            ? styles.emptyList
            : styles.listContent
        }
      />

      {/* Modal tambah dan edit barang */}
      <Modal
        visible={modalVisible}
        animationType="slide"
        transparent
        onRequestClose={() => {
          setModalVisible(false);
          resetForm();
        }}
      >
        <KeyboardAvoidingView
          style={styles.modalOverlay}
          behavior={Platform.OS === 'ios' ? 'padding' : undefined}
        >
          <View style={styles.modalContainer}>
            <ScrollView
              showsVerticalScrollIndicator={false}
              keyboardShouldPersistTaps="handled"
            >
              <View style={styles.modalHeader}>
                <Text style={styles.modalTitle}>
                  {editingProduct ? 'Edit Barang' : 'Tambah Barang'}
                </Text>

                <Pressable
                  onPress={() => {
                    setModalVisible(false);
                    resetForm();
                  }}
                >
                  <Text style={styles.closeButton}>✕</Text>
                </Pressable>
              </View>

              {/* Input kode barang */}
              <Text style={styles.label}>Kode Barang</Text>
              <TextInput
                style={styles.input}
                placeholder="Contoh: BRG009"
                placeholderTextColor="#9B8A78"
                value={code}
                onChangeText={setCode}
                autoCapitalize="characters"
              />

              {/* Input nama barang */}
              <Text style={styles.label}>Nama Barang</Text>
              <TextInput
                style={styles.input}
                placeholder="Contoh: Smartphone Samsung"
                placeholderTextColor="#9B8A78"
                value={name}
                onChangeText={setName}
              />

              {/* Pilihan kategori */}
              <Text style={styles.label}>Kategori</Text>
              <View style={styles.formCategoryRow}>
                {formCategories.map((item) => (
                  <Pressable
                    key={item}
                    onPress={() => setProductCategory(item)}
                    style={[
                      styles.formCategoryButton,
                      productCategory === item &&
                        styles.formCategoryButtonActive,
                    ]}
                  >
                    <Text
                      style={[
                        styles.formCategoryText,
                        productCategory === item &&
                          styles.formCategoryTextActive,
                      ]}
                    >
                      {item}
                    </Text>
                  </Pressable>
                ))}
              </View>

              {/* Input stok */}
              <Text style={styles.label}>Stok</Text>
              <TextInput
                style={styles.input}
                placeholder="Contoh: 25"
                placeholderTextColor="#9B8A78"
                value={stock}
                onChangeText={setStock}
                keyboardType="numeric"
              />

              {/* Tombol simpan */}
              <Pressable
                style={styles.saveButton}
                onPress={handleSave}
              >
                <Text style={styles.saveButtonText}>
                  {editingProduct
                    ? 'Simpan Perubahan'
                    : 'Tambah Barang'}
                </Text>
              </Pressable>

              {/* Tombol batal */}
              <Pressable
                style={styles.cancelButton}
                onPress={() => {
                  setModalVisible(false);
                  resetForm();
                }}
              >
                <Text style={styles.cancelButtonText}>Batal</Text>
              </Pressable>
            </ScrollView>
          </View>
        </KeyboardAvoidingView>
      </Modal>
    </View>
  );
}

// Pengaturan warna dan tampilan
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff1dc',
    paddingHorizontal: 16,
    paddingTop: 55,
  },

  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 18,
  },

  title: {
    fontSize: 25,
    fontWeight: '800',
    color: '#6B4F3A',
  },

  subtitle: {
    marginTop: 4,
    fontSize: 13,
    color: '#8B6F52',
  },

  addButton: {
    backgroundColor: '#6B4F3A',
    paddingHorizontal: 14,
    paddingVertical: 11,
    borderRadius: 10,
  },

  addButtonText: {
    color: '#F5E6CC',
    fontWeight: '800',
    fontSize: 13,
  },

  searchInput: {
    height: 48,
    backgroundColor: '#F5E6CC',
    borderWidth: 1,
    borderColor: '#DCC5A1',
    borderRadius: 12,
    paddingHorizontal: 15,
    fontSize: 14,
    color: '#6B4F3A',
    marginBottom: 12,
  },

  // Filter kategori
  categoryScroll: {
    flexGrow: 0,
    marginBottom: 10,
  },

  categoryContent: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 4,
    paddingRight: 10,
  },

  categoryButton: {
    minWidth: 85,
    height: 40,
    paddingHorizontal: 14,
    borderRadius: 20,
    backgroundColor: '#EBD8B7',
    marginRight: 10,
    borderWidth: 1,
    borderColor: '#DCC5A1',
    alignItems: 'center',
    justifyContent: 'center',
  },

  categoryButtonActive: {
    backgroundColor: '#6B4F3A',
    borderColor: '#6B4F3A',
  },

  categoryButtonText: {
    color: '#8B6F52',
    fontSize: 12,
    fontWeight: '700',
    textAlign: 'center',
  },

  categoryButtonTextActive: {
    color: '#F5E6CC',
  },

  // Judul filter kondisi stok
  filterTitle: {
    fontSize: 13,
    fontWeight: '700',
    color: '#6B4F3A',
    marginTop: 3,
    marginBottom: 5,
  },

  // Tombol filter stok
  stockFilterButton: {
    minWidth: 105,
    height: 40,
    paddingHorizontal: 12,
    borderRadius: 20,
    backgroundColor: '#EBD8B7',
    marginRight: 10,
    borderWidth: 1,
    borderColor: '#DCC5A1',
    alignItems: 'center',
    justifyContent: 'center',
  },

  resultText: {
    fontSize: 12,
    fontWeight: '700',
    color: '#6B4F3A',
    marginBottom: 10,
  },

  listContent: {
    paddingBottom: 100,
  },

  card: {
    backgroundColor: '#F5E6CC',
    borderRadius: 15,
    padding: 16,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: '#DCC5A1',
  },

  cardHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
  },

  info: {
    flex: 1,
    marginRight: 10,
  },

  code: {
    fontSize: 12,
    color: '#8B6F52',
    fontWeight: '800',
  },

  name: {
    fontSize: 17,
    color: '#6B4F3A',
    fontWeight: '800',
    marginTop: 4,
  },

  categoryText: {
    color: '#8B6F52',
    fontSize: 12,
    marginTop: 8,
  },

  stockBox: {
    minWidth: 55,
    backgroundColor: '#EBD8B7',
    borderRadius: 10,
    paddingVertical: 7,
    paddingHorizontal: 10,
    alignItems: 'center',
  },

  stockLabel: {
    fontSize: 10,
    color: '#8B6F52',
  },

  stockValue: {
    fontSize: 18,
    color: '#6B4F3A',
    fontWeight: '800',
    marginTop: 2,
  },

  // Style indikator kondisi stok
  stockStatus: {
    alignSelf: 'flex-start',
    paddingHorizontal: 12,
    paddingVertical: 5,
    borderRadius: 20,
    marginTop: 8,
  },

  stockStatusText: {
    fontSize: 11,
    fontWeight: 'bold',
  },

  actionRow: {
    flexDirection: 'row',
    marginTop: 15,
  },

  detailButton: {
    flex: 1,
    backgroundColor: '#EBD8B7',
    paddingVertical: 10,
    borderRadius: 9,
    alignItems: 'center',
    marginRight: 6,
  },

  detailText: {
    color: '#6B4F3A',
    fontWeight: '700',
    fontSize: 12,
  },

  editButton: {
    flex: 1,
    backgroundColor: '#DCC5A1',
    paddingVertical: 10,
    borderRadius: 9,
    alignItems: 'center',
    marginRight: 6,
  },

  editText: {
    color: '#6B4F3A',
    fontWeight: '700',
    fontSize: 12,
  },

  deleteButton: {
    flex: 1,
    backgroundColor: '#E8C5B9',
    paddingVertical: 10,
    borderRadius: 9,
    alignItems: 'center',
  },

  deleteText: {
    color: '#8B3F32',
    fontWeight: '700',
    fontSize: 12,
  },

  emptyList: {
    flexGrow: 1,
  },

  emptyContainer: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 30,
  },

  emptyIcon: {
    fontSize: 50,
    marginBottom: 12,
  },

  emptyTitle: {
    fontSize: 17,
    fontWeight: '800',
    color: '#6B4F3A',
  },

  emptyText: {
    textAlign: 'center',
    color: '#8B6F52',
    fontSize: 13,
    lineHeight: 20,
    marginTop: 6,
  },

  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(55, 38, 25, 0.45)',
    justifyContent: 'flex-end',
  },

  modalContainer: {
    backgroundColor: '#fff1dc',
    borderTopLeftRadius: 25,
    borderTopRightRadius: 25,
    paddingHorizontal: 20,
    paddingTop: 20,
    paddingBottom: 30,
    maxHeight: '90%',
  },

  modalHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 20,
  },

  modalTitle: {
    fontSize: 21,
    fontWeight: '800',
    color: '#6B4F3A',
  },

  closeButton: {
    fontSize: 22,
    color: '#8B6F52',
    fontWeight: '600',
  },

  label: {
    fontSize: 13,
    fontWeight: '700',
    color: '#6B4F3A',
    marginBottom: 7,
    marginTop: 8,
  },

  input: {
    height: 48,
    borderWidth: 1,
    borderColor: '#DCC5A1',
    borderRadius: 10,
    paddingHorizontal: 14,
    fontSize: 14,
    color: '#6B4F3A',
    backgroundColor: '#F5E6CC',
  },

  formCategoryRow: {
    flexDirection: 'row',
    marginBottom: 8,
  },

  formCategoryButton: {
    flex: 1,
    paddingVertical: 12,
    borderWidth: 1,
    borderColor: '#DCC5A1',
    borderRadius: 9,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 6,
    backgroundColor: '#F5E6CC',
  },

  formCategoryButtonActive: {
    backgroundColor: '#6B4F3A',
    borderColor: '#6B4F3A',
  },

  formCategoryText: {
    fontSize: 11,
    color: '#8B6F52',
    fontWeight: '700',
  },

  formCategoryTextActive: {
    color: '#F5E6CC',
  },

  saveButton: {
    height: 50,
    backgroundColor: '#6B4F3A',
    borderRadius: 11,
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 20,
  },

  saveButtonText: {
    color: '#F5E6CC',
    fontSize: 14,
    fontWeight: '800',
  },

  cancelButton: {
    height: 48,
    backgroundColor: '#EBD8B7',
    borderRadius: 11,
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 10,
  },

  cancelButtonText: {
    color: '#6B4F3A',
    fontSize: 14,
    fontWeight: '700',
  },
});
