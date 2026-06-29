import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  TextInput,
  FlatList,
  TouchableOpacity,
  StatusBar,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import MaterialIcons from 'react-native-vector-icons/MaterialIcons';
import MaterialCommunityIcons from 'react-native-vector-icons/MaterialCommunityIcons';
import { styles } from './messages.styles';
import { color } from '../../../theme/colors';

const messagesData = [
  {
    id: '1',
    name: 'Premium Credit Solutions',
    message: 'Payment confirmed! Your receipt will arrive in your email shortly.',
    time: '2hr ago',
    icon: 'diamond-stone',
    dotColor: color.green_500_alt,
  },
  {
    id: '2',
    name: 'Standard Payment Services',
    message: 'We got your request. It’s under review and you’ll be notified once approved.',
    time: '2day ago',
    icon: 'bank-outline',
    dotColor: color.orange_500,
  },
  {
    id: '3',
    name: 'Basic Financial Support',
    message: 'Payment recorded successfully. A confirmation email and SMS are on the way.',
    time: '2day ago',
    icon: 'wallet-outline',
    dotColor: color.gray_300,
  },
  {
    id: '4',
    name: 'Nova Finance Group',
    message: 'Your payment went through. We’ve sent a receipt to your email.',
    time: '3day ago',
    icon: 'chart-line',
    dotColor: color.green_500_alt,
  },
];

const MessagesScreen = ({ navigation }: any) => {
  const renderItem = ({ item }: any) => (
    <TouchableOpacity activeOpacity={0.8} style={styles.messageRow}>
      <View style={styles.avatar}>
        <MaterialCommunityIcons name={item.icon} size={22} color="#5D6B82" />
      </View>

      <View style={styles.messageInfo}>
        <View style={styles.nameRow}>
          <Text numberOfLines={1} style={styles.name}>
            {item.name}
          </Text>
          <View style={[styles.dot, { backgroundColor: item.dotColor }]} />
        </View>

        <Text numberOfLines={2} style={styles.message}>
          {item.message}
        </Text>
      </View>

      <Text style={styles.time}>{item.time}</Text>
    </TouchableOpacity>
  );

  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar barStyle="dark-content" backgroundColor={color.blue_50} />

      <View style={styles.container}>
        <View style={styles.header}>
          <TouchableOpacity
            style={styles.iconBtn}
            onPress={() => navigation?.goBack()}>
            <MaterialIcons name="chevron-left" size={24} color={color.slate_800_alt} />
          </TouchableOpacity>

          <Text style={styles.headerTitle}>Messages</Text>

          <TouchableOpacity style={styles.iconBtn}>
            <MaterialIcons name="chevron-right" size={24} color={color.slate_800_alt} />
          </TouchableOpacity>
        </View>

        <View style={styles.searchBox}>
          <TextInput
            placeholder="Search Your messages"
            placeholderTextColor="black"
            style={styles.searchInput}
          />
          <MaterialIcons name="search" size={20} color="#CDD3DF" />
        </View>

        <FlatList
          data={messagesData}
          keyExtractor={item => item.id}
          renderItem={renderItem}
          showsVerticalScrollIndicator={false}
          contentContainerStyle={styles.listContent}
          ListHeaderComponent={
            <View style={styles.dateRow}>
              <Text style={styles.dateTitle}>Today</Text>
              <Text style={styles.dateText}>12/10/24</Text>
            </View>
          }
        />

        <View style={styles.bottomButtonWrap}>
          <TouchableOpacity activeOpacity={0.85} style={styles.chatButton}>
            <Text style={styles.chatButtonText}>Start a new chat</Text>
          </TouchableOpacity>
        </View>
      </View>
    </SafeAreaView>
  );
};

export default MessagesScreen;
