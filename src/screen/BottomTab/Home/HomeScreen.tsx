import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  StatusBar,
  ScrollView,
  TouchableOpacity,
  Dimensions,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import Svg, {
  Path,
  Polyline,
  Circle,
  Text as SvgText,
  Defs,
  LinearGradient,
  Stop,
} from 'react-native-svg';
import Ionicons from 'react-native-vector-icons/Ionicons';
import MaterialCommunityIcons from 'react-native-vector-icons/MaterialCommunityIcons';
import { styles } from './home.styles';
import { color } from '../../../theme/colors';

const { width } = Dimensions.get('window');

const CreditScoreScreen = () => {
  return (
    <SafeAreaView style={styles.main}>
      <StatusBar barStyle="dark-content" backgroundColor="#F6F7FC" />

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scroll}
      >
        <View style={styles.header}>
          <View>
            <Text style={styles.name}>Hi, Sarah</Text>
            <Text style={styles.desc}>Your credit in excellent shape!</Text>
          </View>

          <TouchableOpacity style={styles.notification}>
            <Ionicons name="notifications-outline" size={18} color={color.gray_900} />
          </TouchableOpacity>
        </View>

        <View style={styles.scoreCard}>
          <Svg width={250} height={130} viewBox="0 0 250 130">
            <Defs>
              <LinearGradient id="scoreGradient" x1="0" y1="0" x2="1" y2="0">
                <Stop offset="0%" stopColor="#FF4D35" />
                <Stop offset="45%" stopColor="#FFA31A" />
                <Stop offset="75%" stopColor="#DDF800" />
                <Stop offset="100%" stopColor="#C9F500" />
              </LinearGradient>
            </Defs>

            <Path
              d="M35 105 A90 90 0 0 1 215 105"
              stroke="#E6E7EF"
              strokeWidth="6"
              fill="none"
              strokeLinecap="round"
            />

            <Path
              d="M35 105 A90 90 0 0 1 175 35"
              stroke="url(#scoreGradient)"
              strokeWidth="6"
              fill="none"
              strokeLinecap="round"
            />
          </Svg>

          <View style={styles.scoreMiddle}>
            <Text style={styles.good}>Good</Text>
            <Text style={styles.score}>704</Text>
            <Text style={styles.point}>+6pts</Text>
          </View>

          <View style={styles.scoreBottom}>
            <Text style={styles.range}>400</Text>

            <View style={styles.dateRow}>
              <Ionicons name="calendar-outline" size={11} color="#B2B6C6" />
              <Text style={styles.dateText}> update on 02 Oct 2024</Text>
            </View>

            <Text style={styles.range}>850</Text>
          </View>
        </View>

        <View style={styles.optionCard}>
          <Option icon="credit-card-outline" title="Pay Money" color="#5D7CFF" />
          <Option icon="cash-refund" title="Loan Request" color="#24C7A4" />
          <Option icon="car-outline" title="Chopper Support" color="#FF9E3D" />
          <Option icon="chart-box-outline" title="Finance Hub" color="#8068FF" />
        </View>

        <Text style={styles.historyTitle}>Credit Score History</Text>

        <View style={styles.chartCard}>
          <Svg width={width - 72} height={220} viewBox="0 0 310 220">
            {[35, 70, 105, 140, 175].map((y, index) => (
              <Path
                key={index}
                d={`M30 ${y} H295`}
                stroke="#F0F1F7"
                strokeWidth="1"
              />
            ))}

            <SvgText x="0" y="38" fontSize="9" fill="#A2A7B8">
              850
            </SvgText>
            <SvgText x="0" y="73" fontSize="9" fill="#A2A7B8">
              800
            </SvgText>
            <SvgText x="0" y="108" fontSize="9" fill="#A2A7B8">
              750
            </SvgText>
            <SvgText x="0" y="143" fontSize="9" fill="#A2A7B8">
              700
            </SvgText>
            <SvgText x="0" y="178" fontSize="9" fill="#A2A7B8">
              650
            </SvgText>

            <Polyline
              points="30,162 48,137 65,138 82,132 96,96 111,145 128,119 145,116 165,120 185,130 205,138 222,80 238,105 255,98 272,104 290,96"
              fill="none"
              stroke="#3F6DFF"
              strokeWidth="3"
              strokeLinecap="round"
              strokeLinejoin="round"
            />

            <Circle cx="222" cy="80" r="4" fill="#3F6DFF" />
          </Svg>

          <View style={styles.monthRow}>
            {['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun'].map(item => (
              <Text key={item} style={styles.monthText}>
                {item}
              </Text>
            ))}
          </View>


        </View>
      </ScrollView>
      <TouchableOpacity style={styles.plusBtn}>
        <Ionicons name="add" size={25} color={color.white} />
      </TouchableOpacity>


    </SafeAreaView>
  );
};

const Option = ({ icon, title, color }: any) => {
  return (
    <TouchableOpacity style={styles.optionItem}>
      <View style={[styles.optionIcon, { backgroundColor: color + '18' }]}>
        <MaterialCommunityIcons name={icon} size={24} color={color} />
      </View>
      <Text style={styles.optionText}>{title}</Text>
    </TouchableOpacity>
  );
};

export default CreditScoreScreen;

