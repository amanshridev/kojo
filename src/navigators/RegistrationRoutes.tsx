import React from 'react';
import { View } from 'react-native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import Icon from 'react-native-vector-icons/MaterialIcons';
import ScreenNameEnum from '../routes/screenName.enum';
import HomeScreen from '../screen/BottomTab/Home/HomeScreen';
import MessagesScreen from '../screen/BottomTab/Messages/MessagesScreen';
import CreditProfileScreen from '../screen/BottomTab/CreditProfile/CreditProfileScreen';
import Onboarding from '../screen/auth/onboarding/Onboarding';
import SignUpScreen from '../screen/auth/signup/SignupScreen';
import Splash from '../screen/auth/Splash/Splash';
import { color } from '../theme/colors';


const Tab = createBottomTabNavigator();
const Stack = createNativeStackNavigator();

const CreditScoreTabNavigator = () => {
  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        headerShown: false,
        tabBarIcon: ({ color, size, focused }) => {
          let iconName = 'home';

          if (route.name === ScreenNameEnum.HomeScreen) {
            iconName = 'home';
          } else if (route.name === ScreenNameEnum.CreditMessagesScreen) {
            iconName = 'chat-bubble-outline';
          } else if (route.name === 'CreditHistoryScreen') {
            iconName = 'pie-chart-outline';
          } else if (route.name === 'CreditWalletScreen') {
            iconName = 'account-balance-wallet';
          } else if (route.name === ScreenNameEnum.CreditProfileScreen) {
            iconName = 'person-outline';
          }

          return (
            <View style={{ alignItems: 'center', justifyContent: 'center' }}>
              <Icon name={iconName} size={26} color={color} />
              {focused && <View style={{ width: 4, height: 4, borderRadius: 2, backgroundColor: color.indigo_600, marginTop: 4 }} />}
            </View>
          );
        },
        tabBarActiveTintColor: color.indigo_600, // Indigo
        tabBarInactiveTintColor: color.slate_400_light,
        tabBarShowLabel: false, // In the image, only the active one might have a label, but standardizing to no labels or just the dot looks cleaner for this design, actually let's keep labels or just use the dot for active. The image has labels for active tab only? Let's hide labels and use the dot for focused state as per many modern designs or the image. Actually, image has "Home" text. We can set tabBarLabel.
        tabBarStyle: {
          borderTopWidth: 0,
          elevation: 10,
          shadowOpacity: 0.1,
          shadowRadius: 10,
          shadowOffset: { width: 0, height: -2 },
          backgroundColor: color.white,
          height: 80,
          paddingBottom: 20,
          paddingTop: 10,
          borderTopLeftRadius: 24,
          borderTopRightRadius: 24,
          position: 'absolute',
        },
      })}
    >
      <Tab.Screen
        name={ScreenNameEnum.HomeScreen}
        component={HomeScreen}
        options={{ tabBarLabel: 'Home' }}
      />
      <Tab.Screen
        name={ScreenNameEnum.CreditMessagesScreen}
        component={MessagesScreen}
        options={{ tabBarLabel: 'Message' }}
      />
      <Tab.Screen
        name={'CreditHistoryScreen'}
        component={HomeScreen} // Placeholder
        options={{ tabBarLabel: 'History' }}
      />
      <Tab.Screen
        name={'CreditWalletScreen'}
        component={HomeScreen} // Placeholder
        options={{ tabBarLabel: 'Wallet' }}
      />
      <Tab.Screen
        name={ScreenNameEnum.CreditProfileScreen}
        component={CreditProfileScreen}
        options={{ tabBarLabel: 'Profile' }}
      />
    </Tab.Navigator>
  );
};

const RegistrationRoutes = () => {
  return (
    <Stack.Navigator screenOptions={{ headerShown: false }}>
      <Stack.Screen name={ScreenNameEnum.SPLASH_SCREEN} component={Splash} />
      <Stack.Screen name={ScreenNameEnum.Onboarding} component={Onboarding} />
      <Stack.Screen name={ScreenNameEnum.SignUpScreen} component={SignUpScreen} />
      <Stack.Screen name={ScreenNameEnum.CreditScoreTabNavigator} component={CreditScoreTabNavigator} />
    </Stack.Navigator>
  );
};

export default RegistrationRoutes;
