import React, { useState, useEffect } from 'react';
import { StyleSheet, Text, View, FlatList, ActivityIndicator } from 'react-native';

export default function HomeScreen() {
  const [cryptoData, setCryptoData] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  const fetchCryptoData = async () => {
    try {
      const response = await fetch(
        'https://api.coingecko.com/api/v3/simple/price?ids=bitcoin,ethereum,solana,mantle&vs_currencies=usd&include_24hr_change=true'
      );
      const data = await response.json();

      const formattedData = Object.keys(data).map((key) => ({
        id: key,
        name: key.toUpperCase(),
        price: data[key].usd,
        change24h: data[key].usd_24h_change,
      }));

      setCryptoData(formattedData);
      setLoading(false);
    } catch (error) {
      console.error("Gagal mengambil data:", error);
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchCryptoData();
  }, []);

  const renderItem = ({ item }: { item: any }) => {
    const isPositive = item.change24h >= 0;
    return (
      <View style={styles.card}>
        <Text style={styles.coinName}>{item.name}</Text>
        <View style={styles.priceContainer}>
          <Text style={styles.price}>${item.price.toLocaleString()}</Text>
          <Text style={[styles.change, { color: isPositive ? '#16a34a' : '#dc2626' }]}>
            {isPositive ? '+' : ''}{item.change24h ? item.change24h.toFixed(2) : '0.00'}%
          </Text>
        </View>
      </View>
    );
  };

  return (
    <View style={styles.container}>
      {loading ? (
        <ActivityIndicator size="large" color="#0000ff" style={{ marginTop: 50 }} />
      ) : (
        <FlatList
          data={cryptoData}
          keyExtractor={(item) => item.id}
          renderItem={renderItem}
          contentContainerStyle={{ paddingBottom: 20 }}
          ListHeaderComponent={<Text style={styles.headerTitle}>Live Market</Text>}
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
    fontSize: 18,
    fontWeight: '600',
    color: '#374151',
  },
  priceContainer: {
    alignItems: 'flex-end',
  },
  price: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#111827',
  },
  change: {
    fontSize: 14,
    fontWeight: '500',
    marginTop: 4,
  },
});