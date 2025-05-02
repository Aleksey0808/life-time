import React, { useState } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  ImageBackground,
  StyleSheet,
  Dimensions,
  Linking
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useFont } from '../context/FontContext';
import LinearGradient from 'react-native-linear-gradient';

const { width } = Dimensions.get('window');

const SettingsScreen = ({ navigation, route }) => {
  const fonts = useFont();

  const handlePolicy = () => {
    Linking.openURL('https://analyzpoint.digital/lifetime-policy');
  };

  return (
    <ImageBackground
      source={require('../../assets/create/createBg.png')}
      style={styles.background}
      resizeMode="cover"
    >
      <SafeAreaView style={styles.container}>
        <View style={styles.linkButton}>
          <TouchableOpacity onPress={handlePolicy} style={styles.wrapperText}>
            <Text style={[styles.text, { fontFamily: fonts.regular }]}>
              Privacy Policy
            </Text>
          </TouchableOpacity>
        </View>
      </SafeAreaView>
    </ImageBackground>
  );
};

const styles = StyleSheet.create({
  background: {
    flex: 1,
  },
  container: {
    flex: 1,
    padding: 20,
    alignItems: 'center',
    justifyContent: 'flex-start',
  },

  linkButton: {
    marginTop: 60,
    width: width - 40,
    borderTopColor: '#FF9F00',
    borderTopWidth: 1,
  },
  wrapperText: {

    paddingTop: 20,
    alignItems: 'center',
  },
  text: {
    color: '#fff',
    fontSize: 24,
    textAlign: 'center',
    textTransform: 'uppercase',
    fontWeight: 'bold'
  },
});

export default SettingsScreen;