import React, { useState, useEffect } from 'react';
import { StyleSheet, Text, View, FlatList, TextInput, ActivityIndicator } from 'react-native';

export default function ExploreScreen() {
  const [allCoins, setAllCoins] = useState<any[]>([]);
  const [filteredCoins, setFilteredCoins] = useState<any[]>([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [loading, setLoading] = useState(true);

  // Mengambil data Top 50 koin dari CoinGecko
  useEffect(() => {
    const fetchTopCoins = async () => {
      try {
        const response = await fetch(
          'https://api.coingecko.com/api/v3/coins/markets?vs_currency=usd&order=market_cap_desc&per_page=50&page=1&sparkline=false'
        );
        const data = await response.json();
        setAllCoins(data);
        setFilteredCoins(data); // Defaultnya tampilkan semua
        setLoading(false);
      } catch (error) {
        console.error("Gagal mengambil data:", error);
        setLoading(false);
      }
    };
    fetchTopCoins();
  }, []);

  // Fungsi untuk memfilter list saat kamu mengetik di search bar
  const handleSearch = (text: string) => {
    setSearchQuery(text);
    if (text) {
      const newData = allCoins.filter((item) => {
        const itemData = item.name ? item.name.toUpperCase() : ''.toUpperCase();
        const textData = text.toUpperCase();
        return itemData.indexOf(textData) > -1;
      });
      setFilteredCoins(newData);
    } else {
      setFilteredCoins(allCoins);
    }
  };

  const renderItem = ({ item }: { item: any }) => {
    const isPositive = item.price_change_percentage_24h >= 0;
    return (
      <View style={styles.card}>
        <Text style={styles.coinName}>
          {item.name} <Text style={styles.symbol}>({item.symbol.toUpperCase()})</Text>
        </Text>
        <View style={styles.priceContainer}>
          <Text style={styles.price}>${item.current_price.toLocaleString()}</Text>
          <Text style={[styles.change, { color: isPositive ? '#16a34a' : '#dc2626' }]}>
            {isPositive ? '+' : ''}{item.price_change_percentage_24h ? item.price_change_percentage_24h.toFixed(2) : '0.00'}%
          </Text>
        </View>
      </View>
    );
  };

  return (
    <View style={styles.container}>
      <Text style={styles.headerTitle}>Market Search (Top 50)</Text>
      
      {/* Kolom Pencarian */}
      <TextInput
        style={styles.searchInput}
        placeholder="Cari koin (contoh: Solana)..."
        value={searchQuery}
        onChangeText={(text) => handleSearch(text)}
        placeholderTextColor="#9ca3af"
      />

      {loading ? (
        <ActivityIndicator size="large" color="#0000ff" style={{ marginTop: 50 }} />
      ) : (
        <FlatList
          data={filteredCoins}
          keyExtractor={(item) => item.id}
          renderItem={renderItem}
          contentContainerStyle={{ paddingBottom: 20 }}
        />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f3f4f6',
    padding: 20,
  },
  headerTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    marginBottom: 16,
    color: '#1f2937',
  },
  searchInput: {
    backgroundColor: '#ffffff',
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderRadius: 8,
    fontSize: 16,
    marginBottom: 16,
    borderWidth: 1,
    borderColor: '#e5e7eb',
    color: '#1f2937',
  },
  card: {
    backgroundColor: '#ffffff',
    padding: 20,
    borderRadius: 12,
    marginBottom: 12,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  coinName: {
    fontSize: 16,
    fontWeight: '600',
    color: '#374151',
  },
  symbol: {
    fontSize: 14,
    color: '#6b7280',
    fontWeight: 'normal',
  },
  priceContainer: {
    alignItems: 'flex-end',
  },
  price: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#111827',
  },
  change: {
    fontSize: 14,
    fontWeight: '500',
    marginTop: 4,
  },
});