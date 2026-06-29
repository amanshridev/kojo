import React, { useEffect, useRef } from 'react';
import { Animated, View } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import ScreenNameEnum from '../../../routes/screenName.enum';
import { color } from '../../../theme/colors';
import imageIndex from '../../../assets/imageIndex';
import StatusBarComponent from '../../../component/common/StatusBarCompoent';
import { styles } from './style';
import { SafeAreaView } from 'react-native-safe-area-context';
import FastImage from '@d11/react-native-fast-image';

const Splash: React.FC = () => {
  const navigation = useNavigation();

  // Animation reference
  const fadeAnim = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    // Fade-in animation
    Animated.timing(fadeAnim, {
      toValue: 1,
      duration: 1500,
      useNativeDriver: true,
    }).start();

    // Timer for navigation
    const timer = setTimeout(() => {
      navigation.replace(ScreenNameEnum.Onboarding as never);
    }, 2000);

    return () => clearTimeout(timer);
  }, [fadeAnim, navigation]);

  return (
    <SafeAreaView
      style={{ flex: 1, backgroundColor: color.background }}
    >
      <StatusBarComponent backgroundColor={color.background} />

      {/* Center content */}
      <View style={styles.centerContent}>
        <Animated.View style={{ opacity: fadeAnim }}>
          <FastImage
            style={styles.logo}
            source={imageIndex.appLogo}
            resizeMode={FastImage.resizeMode.contain}
          />
        </Animated.View>
      </View>
    </SafeAreaView>
  );
};

export default Splash;
