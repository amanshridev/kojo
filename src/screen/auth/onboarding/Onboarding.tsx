import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Dimensions, Image } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import ScreenNameEnum from '../../../routes/screenName.enum';
import imageIndex from '../../../assets/imageIndex';
import StatusBarComponent from '../../../component/common/StatusBarCompoent';
import { styles } from './onboarding.styles';


const Onboarding = ({ navigation }: any) => {
  return (
    <SafeAreaView style={styles.container}>
      <StatusBarComponent />
      <View style={styles.content}>
        <View style={styles.illustrationContainer}>
          <Image source={imageIndex.onboarding} style={styles.illustration} />
        </View>

        <Text style={styles.title}>Your Credit Score</Text>
        <Text style={styles.subtitle}>
          We provide you with the tools to monitor, understand, and improve your credit score.
        </Text>
      </View>

      <View style={styles.footer}>
        <TouchableOpacity
          style={styles.nextButtonOuter}
          onPress={() => navigation.navigate(ScreenNameEnum.SignUpScreen)}
        >
          <Image source={imageIndex.nextArrow}

            style={styles.img}
          />
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
};



export default Onboarding;
