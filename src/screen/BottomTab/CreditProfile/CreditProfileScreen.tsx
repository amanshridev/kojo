import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  StatusBar,
  Image,
  Switch,
  ScrollView,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import Ionicons from 'react-native-vector-icons/Ionicons';
import MaterialCommunityIcons from 'react-native-vector-icons/MaterialCommunityIcons';
import imageIndex from '../../../assets/imageIndex';
import { styles } from './CreditProfile.styles';
import { color } from '../../../theme/colors';

export default function ProfileScreen({ navigation }: any) {
  const [faceId, setFaceId] = useState(false);
  const [finger, setFinger] = useState(false);

  return (
    <SafeAreaView style={styles.safe}>
      <StatusBar barStyle="dark-content" backgroundColor={color.blue_50_alt} />

      <View style={styles.header}>
        <TouchableOpacity
          activeOpacity={0.8}
          style={styles.navBtn}
          onPress={() => navigation?.goBack()}>
          <Ionicons name="chevron-back" size={22} color="#111" />
        </TouchableOpacity>

        <Text style={styles.headerTitle}>Profile</Text>

        <TouchableOpacity activeOpacity={0.8} style={styles.navBtn}>
          <Ionicons name="chevron-forward" size={22} color="#111" />
        </TouchableOpacity>
      </View>

      <ScrollView
        style={styles.card}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.cardContent}>
        <View style={styles.avatarOuter}>
          <Image source={imageIndex.profiel} style={styles.avatar} />
        </View>

        <Text style={styles.name}>Sarah Joe</Text>

        <View style={styles.infoArea}>
          <InfoRow icon="email-outline" title="Email" value="Sample@example.com" />
          <InfoRow icon="cellphone" title="Phone" value="(988) 000 - 8888" />
          <InfoRow icon="calendar-month-outline" title="DOB" value="Sample@example.com" />
        </View>

        <Text style={styles.section}>Security</Text>

        <SettingRow
          icon="face-recognition"
          title="Face ID"
          sub="Use Face ID to unlock the app"
          value={faceId}
          onValueChange={setFaceId}
        />

        <SettingRow
          icon="fingerprint"
          title="Fingerprint"
          sub="Use Fingerprint to unlock the app"
          value={finger}
          onValueChange={setFinger}
        />

      </ScrollView>
    </SafeAreaView>
  );
}

const InfoRow = ({ icon, title, value }: any) => (
  <View style={styles.infoRow}>
    <View style={styles.iconBox}>
      <MaterialCommunityIcons name={icon} size={17} color={color.blue_500_light3} />
    </View>

    <View>
      <Text style={styles.label}>{title}</Text>
      <Text style={styles.value}>{value}</Text>
    </View>
  </View>
);

const SettingRow = ({ icon, title, sub, value, onValueChange }: any) => (
  <View style={styles.settingRow}>
    <View style={styles.settingLeft}>
      <View style={styles.iconBox}>
        <MaterialCommunityIcons name={icon} size={17} color={color.blue_500_light3} />
      </View>

      <View style={{ flex: 1 }}>
        <Text style={styles.label}>{title}</Text>
        <Text style={styles.value}>{sub}</Text>
      </View>
    </View>

    <Switch
      value={value}
      onValueChange={onValueChange}
      trackColor={{ false: color.slate_100, true: color.indigo_600 }}
      thumbColor={color.white}
      ios_backgroundColor="#E5E5E5"
      style={styles.switch}
    />
  </View>
);

