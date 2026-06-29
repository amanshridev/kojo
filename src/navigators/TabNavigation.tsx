import React from 'react';
import {
  Text,
  Platform,
  View,
  Image,
  StyleSheet,
} from 'react-native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import Ionicons from 'react-native-vector-icons/Ionicons';
import MaterialCommunityIcons from 'react-native-vector-icons/MaterialCommunityIcons';

import ScreenNameEnum from '../routes/screenName.enum';
import HomeScreen from '../screen/BottomTab/Home/HomeScreen';
import MessagesScreen from '../screen/BottomTab/Messages/MessagesScreen';
import CreditProfileScreen from '../screen/BottomTab/CreditProfile/CreditProfileScreen';
import { color } from '../theme/colors';
import WalletScreen from '../screen/BottomTab/WalletScreen/WalletScreen';

const Tab = createBottomTabNavigator();

const TAB_BAR_HEIGHT = 74;

const TAB_CONFIG: any = {
  [ScreenNameEnum.HomeScreen]: {
    label: 'Home',
    type: 'ion',
    active: 'home',
    inactive: 'home-outline',
  },
  [ScreenNameEnum.MessagesScreen]: {
    label: 'Messages',
    type: 'ion',
    active: 'chatbubble',
    inactive: 'chatbubble-outline',
  },
  [ScreenNameEnum.WalletScreen]: {
    label: 'Wallet',
    type: 'material',
    active: 'clock',
    inactive: 'clock-outline',
  },
  [ScreenNameEnum.CreditProfileScreen]: {
    label: 'Card',
    type: 'material',
    active: 'cash',
    inactive: 'cash',
  },
};

function TabIcon({ routeName, focused }: any) {
  const tab = TAB_CONFIG[routeName];
  const color = focused ? color.blue_500_alt : color.gray_750;
  const iconName = focused ? tab.active : tab.inactive;

  if (tab.type === 'ion') {
    return <Ionicons name={iconName} size={24} color={color} />;
  }

  return <MaterialCommunityIcons name={iconName} size={25} color={color} />;
}

export default function TabNavigator() {
  const insets = useSafeAreaInsets();

  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        headerShown: false,

        tabBarShowLabel: true,

        tabBarIcon: ({ focused }) => {
          if (route.name === ScreenNameEnum.ProfileScreen) {
            return (
              <View style={styles.avatarBox}>
                <Image
                  source={{
                    uri: 'https://i.pravatar.cc/100',
                  }}
                  style={styles.avatar}
                />
              </View>
            );
          }

          return <TabIcon routeName={route.name} focused={focused} />;
        },

        tabBarLabel: ({ focused }) => {
          if (route.name === ScreenNameEnum.ProfileScreen) return null;

          const tab = TAB_CONFIG[route.name];

          return (
            <Text
              allowFontScaling={false}
              numberOfLines={1}
              style={[
                styles.label,
                { color: focused ? color.blue_500_alt : 'transparent' },
              ]}
            >
              {tab?.label}
            </Text>
          );
        },

        tabBarItemStyle: {
          height: TAB_BAR_HEIGHT,
          paddingTop: 12,
        },

        tabBarStyle: {
          position: 'absolute',
          left: 12,
          right: 12,
          bottom: Platform.OS === 'ios' ? insets.bottom + 6 : 10,
          height: TAB_BAR_HEIGHT,
          borderRadius: 38,
          backgroundColor: color.white,
          borderTopWidth: 0,
          paddingBottom: 8,
          paddingTop: 4,

          shadowColor: color.black,
          shadowOffset: { width: 0, height: 8 },
          shadowOpacity: 0.12,
          shadowRadius: 14,
          elevation: 10,
        },
      })}
    >
      <Tab.Screen name={ScreenNameEnum.HomeScreen} component={HomeScreen} />
      <Tab.Screen name={ScreenNameEnum.MessagesScreen} component={MessagesScreen} />
      <Tab.Screen name={ScreenNameEnum.WalletScreen} component={WalletScreen} />
      <Tab.Screen name={ScreenNameEnum.CreditProfileScreen} component={CreditProfileScreen} />
    </Tab.Navigator>
  );
}

const styles = StyleSheet.create({
  label: {
    fontSize: 12,
    fontWeight: '500',
    marginTop: 2,
  },
  avatarBox: {
    width: 54,
    height: 54,
    borderRadius: 27,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: color.gray_500_short,
    marginTop: 4,
  },
  avatar: {
    width: 50,
    height: 50,
    borderRadius: 25,
  },
});