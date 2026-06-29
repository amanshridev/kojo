import React, { useState } from 'react';
import { View, TextInput, Text, Image, TouchableOpacity, StyleSheet, TextInputProps, ImageSourcePropType } from 'react-native';
import { color } from '../../theme/colors';
import imageIndex from '../../assets/imageIndex';

interface AuthInputFieldProps extends TextInputProps {
  label: string;
  icon?: ImageSourcePropType;
  showEye?: boolean;
}

export default function AuthInputField({ label, icon, showEye, secureTextEntry, style, ...props }: AuthInputFieldProps) {
  const [isPasswordVisible, setIsPasswordVisible] = useState(!secureTextEntry);
  const [isFocused, setIsFocused] = useState(false);

  return (
    <View style={[styles.container, style]}>
      <Text style={styles.label}>{label}</Text>
      <View style={[styles.inputContainer, isFocused && styles.inputContainerFocused]}>
        {icon && (
          <Image
            source={icon}
            style={styles.icon}
            resizeMode="contain"
            tintColor={"#A0A0B5"}
          />
        )}
        <TextInput
          style={styles.input}
          returnKeyType='done'
          placeholderTextColor={color.gray_500_alt}
          secureTextEntry={secureTextEntry && !isPasswordVisible}
          onFocus={(e) => {
            setIsFocused(true);
            props.onFocus && props.onFocus(e);
          }}
          onBlur={(e) => {
            setIsFocused(false);
            props.onBlur && props.onBlur(e);
          }}
          {...props}
        />
        {showEye && (
          <TouchableOpacity onPress={() => setIsPasswordVisible(!isPasswordVisible)} style={styles.eyeButton}>
            <Image
              source={isPasswordVisible ? imageIndex.hide : imageIndex.eye}
              style={styles.eyeIcon}
              tintColor={"#A0A0B5"}

              resizeMode="contain"
            />
          </TouchableOpacity>
        )}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    marginBottom: 20,
    width: '100%',
  },
  label: {
    color: color.white,
    fontSize: 14,
    fontWeight: '600',
    marginBottom: 10,
  },
  inputContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    borderBottomWidth: 1,
    borderBottomColor: color.gray_700,
    paddingBottom: 10,
  },
  inputContainerFocused: {
    borderBottomColor: color.blue_600,
  },
  icon: {
    width: 20,
    height: 20,
    marginRight: 10,
    tintColor: color.gray_500_alt,
  },
  input: {
    flex: 1,
    color: color.white,
    fontSize: 15,
    padding: 0,
    margin: 0,
    height: 24,
  },
  eyeButton: {
    padding: 5,
  },
  eyeIcon: {
    width: 20,
    height: 20,
    tintColor: color.gray_500_alt,
  },
});
