import { View, Text, StyleSheet, Image, FlatList, TouchableOpacity, ScrollView } from 'react-native';
import { useRouter } from 'expo-router';

const categories = [
  { id: '1', name: 'Smartphones' },
  { id: '2', name: 'Notebooks' },
  { id: '3', name: 'Acessórios' },
  { id: '4', name: 'Audio' },
];

const products = [
  {
    id: '1',
    name: 'iPhone 14 Pro',
    price: 7899,
    image: 'https://i.imgur.com/41Y8JRC.png'
  },
  {
    id: '2',
    name: 'Notebook Gamer Asus',
    price: 5299,
    image: 'https://i.imgur.com/CEg3BqV.png'
  },
  {
    id: '3',
    name: 'Fone Bluetooth JBL',
    price: 399,
    image: 'https://i.imgur.com/vJ3E3ZC.png'
  },
];

export default function HomeScreen() {
  const router = useRouter();

  return (
    <ScrollView style={styles.container}>

      {/* Banner */}
      <Image
        style={styles.banner}
        source={{ uri: 'https://i.imgur.com/2nCt3Sbl.png' }}
      />

      {/* Categorias */}
      <Text style={styles.sectionTitle}>Categorias</Text>
      <FlatList
        data={categories}
        horizontal
        showsHorizontalScrollIndicator={false}
        keyExtractor={(item) => item.id}
        contentContainerStyle={{ paddingBottom: 10 }}
        renderItem={({ item }) => (
          <View style={styles.categoryBox}>
            <Text style={styles.categoryText}>{item.name}</Text>
          </View>
        )}
      />

      {/* Produtos */}
      <Text style={styles.sectionTitle}>Mais vendidos</Text>

      <View style={styles.grid}>
        {products.map((item) => (
          <TouchableOpacity
            key={item.id}
            style={styles.productCard}
            onPress={() => {}}
          >
            <Image source={{ uri: item.image }} style={styles.productImage} />
            <Text style={styles.productName}>{item.name}</Text>
            <Text style={styles.productPrice}>R$ {item.price}</Text>
          </TouchableOpacity>
        ))}
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { padding: 16, backgroundColor: '#fff' },

  banner: {
    width: '100%',
    height: 180,
    borderRadius: 12,
    marginBottom: 20,
  },

  sectionTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    marginBottom: 12,
  },

  categoryBox: {
    backgroundColor: '#eee',
    padding: 12,
    marginRight: 10,
    borderRadius: 10,
  },
  categoryText: {
    fontSize: 16,
    fontWeight: '500',
  },

  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
  },

  productCard: {
    width: '48%',
    backgroundColor: '#f7f7f7',
    padding: 10,
    marginBottom: 16,
    borderRadius: 12,
  },

  productImage: {
    width: '100%',
    height: 120,
    marginBottom: 10,
    borderRadius: 10,
  },

  productName: {
    fontSize: 16,
    fontWeight: '600',
    marginBottom: 4,
  },

  productPrice: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#2c7',
  },
});
