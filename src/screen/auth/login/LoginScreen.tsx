import React, { useState } from 'react';
import {
  View,
  Text,
  ScrollView,
  Image,
  TouchableOpacity,
  KeyboardAvoidingView,
  Platform,
  TouchableWithoutFeedback,
  Keyboard,
  useWindowDimensions,
  Dimensions,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import StatusBarComponent from '../../../component/common/StatusBarCompoent';
import useLogin from './useLogin';
import { styles } from './login.styles';
import imageIndex from '../../../assets/imageIndex';
import { color } from '../../../theme/colors';

export default function Login() {
  const {

  } = useLogin();

  const [rememberMe, setRememberMe] = useState(false);

  const { height: windowHeight, width: windowWidth } = useWindowDimensions();
  const isLandscape = windowWidth > windowHeight;
  const screenHeight = Dimensions.get('screen').height;
  const logoSectionHeight = isLandscape ? windowHeight * 0.3 : screenHeight * 0.25;

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: color.background }}>
      <StatusBarComponent />

      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        style={{ flex: 1 }}
      >
        <TouchableWithoutFeedback onPress={Keyboard.dismiss}>
          <ScrollView
            showsVerticalScrollIndicator={false}
            contentContainerStyle={{ flexGrow: 1, paddingHorizontal: 20 }}
            keyboardShouldPersistTaps="handled"
          >
            <View
              style={{
                height: logoSectionHeight,
                width: '100%',
                justifyContent: 'center',
                alignItems: 'center',
                paddingTop: 20
              }}
            >
              <Image
                source={imageIndex.appLogo}
                style={{ height: 60, width: '70%', marginBottom: 30 }}
                resizeMode="contain"
              />
              <Text style={styles.title}>Login</Text>
              <Text style={styles.subTitle}>Already have an account? Login</Text>
            </View>

            {/* Form Section */}

            <View style={styles.footerContainer}>
              <Text style={styles.footerText}>Don't have an account? </Text>
              <TouchableOpacity  >
                <Text style={styles.footerLink}>Sign Up</Text>
              </TouchableOpacity>
            </View>
          </ScrollView>
        </TouchableWithoutFeedback>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}
