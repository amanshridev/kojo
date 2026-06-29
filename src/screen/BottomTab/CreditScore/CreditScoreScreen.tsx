import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  FlatList,
  TextInput,
  StatusBar,
  TouchableOpacity,
  Image,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import Ionicons from 'react-native-vector-icons/Ionicons';
import MaterialCommunityIcons from 'react-native-vector-icons/MaterialCommunityIcons';
import imageIndex from '../../../assets/imageIndex';
import ScreenNameEnum from '../../../routes/screenName.enum';
import { useNavigation } from '@react-navigation/native';
import FilterModal from '../../../component/FilterModal/FilterModal';
import SkeletonLoader from '../../../component/SkeletonLoader';

import { color } from '../../../theme/colors';

const coins = [
  { pair: 'BTC / USDT', name: 'Bitcoin', icon: 'bitcoin', color: color.bitcoinOrange, price: '$64,320.12', change: '+3.12%' },
  { pair: 'ETH / USDT', name: 'Ethereum', icon: 'ethereum', color: color.ethereumBlue, price: '$3,450.88', change: '-0.85%' },
  { pair: 'LUNC / USDT', name: 'Terra Classic', icon: 'moon-waning-crescent', color: color.blue_700, price: '$3,450.88', change: '-0.85%' },
];

const MarketScreen = () => {
  const [FilterType, setFilterType] = useState(false);
  const [coinList, setCoinList] = useState([...coins, ...coins]);
  const navigator = useNavigation()
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setLoading(false);
    }, 2000);
    return () => clearTimeout(timer);
  }, []);

  const renderSkeletonItem = () => (
    <View style={styles.coinRow}>
      <SkeletonLoader width={42} height={42} borderRadius={21} style={{ marginRight: 14 }} />
      <View style={styles.coinInfo}>
        <SkeletonLoader width={80} height={15} style={{ marginBottom: 5 }} />
        <SkeletonLoader width={60} height={12} />
      </View>
      <View style={styles.priceBox}>
        <SkeletonLoader width={70} height={15} style={{ marginBottom: 5 }} />
        <SkeletonLoader width={50} height={12} />
      </View>
    </View>
  );

  const renderItem = ({ item }: any) => {
    const isMinus = item.change.includes('-');

    return (
      <TouchableOpacity style={styles.coinRow}
        onPress={() => {
          navigator.navigate(ScreenNameEnum.MarketTadeShow, {
            coinItem: item,
          });
        }}
      >
        <View style={[styles.iconBox, { backgroundColor: item.color }]}>
          <MaterialCommunityIcons name={item.icon} size={22} color={color.white} />
        </View>

        <View style={styles.coinInfo}>
          <Text style={styles.pair}>{item.pair}</Text>
          <Text style={styles.name}>{item.name}</Text>
        </View>

        <View style={styles.priceBox}>
          <Text style={styles.price}>{item.price}</Text>
          <View style={{
            flexDirection: "row",
            alignItems: "center",
          }}>
            <Image
              style={{
                height: 18,
                width: 18,
                right: 5,
                resizeMode: "contain"
              }}
              source={item.change.includes('-') === true ? imageIndex.increment : imageIndex.loss} />
            <Text style={[styles.change, { color: isMinus ? color.red_500_alt : color.green_400 }]}>
              {item.change}
            </Text>
          </View>

        </View>
      </TouchableOpacity>
    );
  };

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar backgroundColor="#070B16" barStyle="light-content" />

      <Text style={styles.title}>Market</Text>

      <View style={styles.searchBox}>
        <Ionicons name="search-outline" size={20} color={color.white} />
        <TextInput
          placeholder="Search coins..."
          placeholderTextColor={color.white}
          style={styles.input}
        />
        <TouchableOpacity onPress={() => setFilterType(true)}>
          <Ionicons name="options-outline" size={24} color="#A0A0B5" />
        </TouchableOpacity>
      </View>

      <FlatList
        data={loading ? Array.from({ length: 6 }) : coinList}
        keyExtractor={(_, index) => index.toString()}
        renderItem={loading ? renderSkeletonItem : renderItem}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ paddingBottom: 30 }}
      />
      <FilterModal
        visible={FilterType}
        onClose={() => setFilterType(false)}
        onApply={(value) => {
          setFilterType(false);
          console.log('Selected Filter:', value);

          let sorted = [...coinList];
          if (value === 'Price low → high') {
            sorted.sort((a, b) => {
              const priceA = parseFloat(a.price.replace(/[^0-9.-]+/g, ""));
              const priceB = parseFloat(b.price.replace(/[^0-9.-]+/g, ""));
              return priceA - priceB;
            });
          } else {
            // Reset or other logic
            sorted = [...coins, ...coins];
          }
          setCoinList(sorted);
        }}
      />
    </SafeAreaView>
  );
};

export default MarketScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: color.background,
    paddingHorizontal: 22,
  },
  title: {
    color: color.white,
    fontSize: 28,
    fontWeight: '800',
    marginBottom: 20,
  },
  searchBox: {
    height: 55,
    borderWidth: 1,
    borderColor: '#C3C5D91A',
    borderRadius: 18,
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 15,
    marginBottom: 20,
  },
  input: {
    flex: 1,
    color: color.white,
    fontSize: 14,
    marginLeft: 10,
    fontWeight: "500"
  },
  coinRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 22,
  },
  iconBox: {
    width: 42,
    height: 42,
    borderRadius: 21,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 14,
  },
  coinInfo: {
    flex: 1,
  },
  pair: {
    color: color.white,
    fontSize: 13,
    fontWeight: '800',
  },
  name: {
    color: color.slate_400,
    fontSize: 11,
    marginTop: 4,
  },
  priceBox: {
    alignItems: 'flex-end',
  },
  price: {
    color: color.white,
    fontSize: 12,
    fontWeight: '700',
  },
  change: {
    fontSize: 11,
    fontWeight: '700',
    marginTop: 4,
  },
});