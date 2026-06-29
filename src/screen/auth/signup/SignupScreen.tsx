import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  Image,
  Switch
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import ScreenNameEnum from '../../../routes/screenName.enum';
import imageIndex from '../../../assets/imageIndex';
import { countryData } from '../../../utils/countryData';
import { Modal, FlatList } from 'react-native';
import Icon from 'react-native-vector-icons/MaterialIcons';
import MaterialCommunityIcons from 'react-native-vector-icons/MaterialCommunityIcons';
import CustomButton from '../../../component/common/CustomButton';
import { styles } from './signup.styles';
import { color } from '../../../theme/colors';

const SignUpScreen = ({ navigation }: any) => {
  const [countryCode, setCountryCode] = useState<any>('US');
  const [callingCode, setCallingCode] = useState('1');
  const [phone, setPhone] = useState('');
  const [firstName, setFirstName] = useState('');
  const [lastName, setLastName] = useState('');
  const [email, setEmail] = useState('');
  const [keepLoggedIn, setKeepLoggedIn] = useState(false);
  const [useBiometric, setUseBiometric] = useState(false);
  const [isCountryPickerVisible, setCountryPickerVisible] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');

  const selectedCountry = countryData.find(c => c.code === countryCode) || countryData[0];

  const filteredCountries = countryData.filter((c) => {
    if (!searchQuery) return true;
    const nameStr = c.name.toLowerCase();
    const codeMatches = c.dialCode.includes(searchQuery);
    return nameStr.includes(searchQuery.toLowerCase()) || codeMatches;
  });

  const handleLogin = () => {
    navigation.navigate(ScreenNameEnum.CreditScoreTabNavigator);
  };

  return (
    <SafeAreaView style={styles.container}>
      <KeyboardAvoidingView
        style={styles.keyboardAvoid}
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
      >
        <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>

          <View style={styles.header}>
            <Image source={imageIndex.appLogo} style={styles.logo} />
          </View>

          <View style={styles.formContainer}>
            <View style={styles.inputGroup}>
              <Text style={styles.label}>Phone Number<Text style={styles.required}>*</Text></Text>
              <View style={styles.phoneInputContainer}>
                <TouchableOpacity
                  style={styles.countryPickerWrap}
                  onPress={() => setCountryPickerVisible(true)}
                  activeOpacity={0.7}
                >
                  <Text style={styles.selectedFlagEmoji}>{selectedCountry.emoji}</Text>
                  <Text style={styles.callingCodeText}>+{callingCode}</Text>
                  <Icon name="arrow-drop-down" size={20} color={color.indigo_600} />
                </TouchableOpacity>
                <Modal visible={isCountryPickerVisible} animationType="slide" transparent={true} onRequestClose={() => setCountryPickerVisible(false)}>
                  <KeyboardAvoidingView
                    style={styles.modalOverlay}
                    behavior={Platform.OS === 'ios' ? 'padding' : undefined}
                  >
                    <View style={styles.modalContent}>
                      <View style={styles.modalHeader}>
                        <Text style={styles.modalTitle}>Select Country</Text>
                        <TouchableOpacity onPress={() => setCountryPickerVisible(false)} hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }}>
                          <Icon name="close" size={24} color={color.slate_800_alt} />
                        </TouchableOpacity>
                      </View>

                      <View style={styles.searchContainer}>
                        <Icon name="search" size={20} color={color.slate_400_light} style={styles.searchIcon} />
                        <TextInput
                          style={styles.searchInput}
                          placeholder="Search by country or code..."
                          placeholderTextColor={color.slate_400_light}
                          value={searchQuery}
                          onChangeText={setSearchQuery}
                        />
                      </View>

                      <FlatList
                        data={filteredCountries}
                        keyExtractor={(item) => item.code}
                        showsVerticalScrollIndicator={false}
                        keyboardShouldPersistTaps="handled"
                        renderItem={({ item }) => (
                          <TouchableOpacity
                            style={styles.countryItem}
                            onPress={() => {
                              setCountryCode(item.code);
                              setCallingCode(item.dialCode);
                              setCountryPickerVisible(false);
                              setSearchQuery('');
                            }}
                          >
                            <View style={styles.flagIconWrap}>
                              <Text style={styles.listItemFlagEmoji}>{item.emoji}</Text>
                            </View>
                            <Text style={styles.countryName}>{item.name}</Text>
                            <Text style={styles.countryDialCode}>
                              +{item.dialCode}
                            </Text>
                          </TouchableOpacity>
                        )}
                        ItemSeparatorComponent={() => <View style={styles.countrySeparator} />}
                      />
                    </View>
                  </KeyboardAvoidingView>
                </Modal>
                <TextInput
                  style={styles.phoneInput}
                  placeholder="Enter Your Phone Number"
                  placeholderTextColor={color.slate_400_light}
                  keyboardType="phone-pad"
                  value={phone}
                  onChangeText={setPhone}
                />
              </View>
            </View>

            <View style={styles.inputGroup}>
              <Text style={styles.label}>First Name<Text style={styles.required}>*</Text></Text>
              <TextInput
                style={styles.input}
                placeholder="Enter Your First Name"
                placeholderTextColor={color.slate_400_light}
                value={firstName}
                onChangeText={setFirstName}
              />
            </View>

            <View style={styles.inputGroup}>
              <Text style={styles.label}>Last Name<Text style={styles.required}>*</Text></Text>
              <TextInput
                style={styles.input}
                placeholder="Enter Your Last Name"
                placeholderTextColor={color.slate_400_light}
                value={lastName}
                onChangeText={setLastName}
              />
            </View>

            <View style={styles.inputGroup}>
              <Text style={styles.label}>Email Address<Text style={styles.required}>*</Text></Text>
              <TextInput
                style={styles.input}
                placeholder="Enter Your Email"
                placeholderTextColor={color.slate_400_light}
                keyboardType="email-address"
                autoCapitalize="none"
                value={email}
                onChangeText={setEmail}
              />
            </View>

            <TouchableOpacity
              style={styles.biometricContainer}
              onPress={() => setUseBiometric(!useBiometric)}
              activeOpacity={0.7}
            >
              <View style={styles.shieldIcon}>
                <MaterialCommunityIcons name="shield-check" size={18} color={color.indigo_600} />
              </View>
              <Text style={styles.biometricText}>Use Biometric Login</Text>
            </TouchableOpacity>
            <CustomButton title='Log In' onPress={handleLogin} />


            <View style={styles.keepLoggedInContainer}>
              <Text style={styles.keepLoggedInText}>Keep Me logged in</Text>
              <Switch
                trackColor={{ false: color.slate_100, true: color.indigo_600 }}
                thumbColor={color.white}
                ios_backgroundColor={color.slate_100}
                onValueChange={setKeepLoggedIn}
                value={keepLoggedIn}
                style={{ transform: [{ scaleX: 0.8 }, { scaleY: 0.8 }] }}
              />
            </View>

            <View style={styles.footerContainer}>
              <Text style={styles.footerText}>Don't have an account? </Text>
              <TouchableOpacity onPress={() => {/* Navigate to Sign Up */ }}>
                <Text style={styles.footerLink}>Sign Up</Text>
              </TouchableOpacity>
            </View>
          </View>

        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
};



export default SignUpScreen;
