import React, { useState } from 'react';
import {
  View,
  Text,
  ImageBackground,
  TouchableOpacity,
  StyleSheet,
  Image,
  Dimensions,
} from 'react-native';
import { useFont } from '../context/FontContext';
import { SafeAreaView } from 'react-native-safe-area-context';

const { width, height } = Dimensions.get('window');

const WelcomeScreen = ({ navigation }) => {
  const fonts = useFont();
  const [step, setStep] = useState(0);

  const stepsData = [
    {
      image: require('../../assets/welcome/onbording1.png'),
    },
    {
      image: require('../../assets/welcome/onbording2.png'),
    },
    {
      image: require('../../assets/welcome/onbording3.png'),
    },
  ];

  const handleNext = () => {
    if (step < stepsData.length - 1) {
      setStep((prev) => prev + 1);
    } else {
      navigation.navigate('Home');
    }
  };

  const handleSkip = () => {
      navigation.navigate('Home');
  };

  return (
    <ImageBackground
      source={stepsData[step].image}
      style={styles.background}
      resizeMode="cover"
    >
      <SafeAreaView style={styles.container}>
          <TouchableOpacity style={styles.nextButton} onPress={handleNext}>
            <Text style={[styles.buttonText, { fontFamily: fonts.regular }]}>
              {step === stepsData.length - 1 ? 'Start' : 'Next'}
            </Text>
          </TouchableOpacity>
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
    justifyContent: 'flex-end', 
    alignItems: 'flex-end',
    padding: 10,
  },
  nextButton: {
    flexDirection:'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#D80001',
    paddingVertical: 10,
    paddingHorizontal: 40,
    borderRadius: 16,
    // alignSelf: 'flex-end',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.3,
    shadowRadius: 5,
    elevation: 5,
    margin: 30,
  },
  buttonText: {
    fontSize: 16,
    color: '#fff',
    fontWeight: '600',
  },
});

export default WelcomeScreen;