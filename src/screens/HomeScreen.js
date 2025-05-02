import React, { useState, useRef, useContext, useEffect } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  ImageBackground,
  StyleSheet,
  Dimensions,
  ScrollView,
  Image,
  Animated,
  Alert,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useFont } from '../context/FontContext';
import { WheelContext } from '../context/WheelContext';
import ModalGame from '../components/ModalGame';
import ModalWheel from '../components/ModalWheel';

const { width } = Dimensions.get('window');

const HomeScreen = ({ navigation, route }) => {
  const fonts = useFont();
  const { wheels, activeWheel, selectWheel } = useContext(WheelContext);
  const [isSpinning, setIsSpinning] = useState(false);
  const [modalVisible, setModalVisible] = useState(false);
  const [modalWheelVisible, setModalWheelVisible] = useState(false);
  const [selectedWord, setSelectedWord] = useState('');
  const spinValue = useRef(new Animated.Value(0)).current;

  console.log(wheels.length)

  useEffect(() => {
    if (route.params?.autoSpin && !isSpinning) {
      handleSpin();
    }
  }, [route.params]);

  const handleSpin = () => {
    if (isSpinning) return;

    if (!activeWheel || !activeWheel.words || activeWheel.words.length === 0) {
      Alert.alert('Error', 'Select or create a wheel.');
      setModalWheelVisible(true); 
      return;
    }

    setIsSpinning(true);
    spinValue.setValue(0);

    Animated.timing(spinValue, {
      toValue: 1,
      duration: 4000,
      useNativeDriver: true,
      easing: (t) => {
        if (t < 0.5) return 2 * t * t;
        return -2 * (t - 1) * (t - 1) + 1;
      },
    }).start(() => {
      const randomIndex = Math.floor(Math.random() * activeWheel.words.length);
      const chosenWord = activeWheel.words[randomIndex];
      setSelectedWord(chosenWord);
      setModalVisible(true);
      setIsSpinning(false);
    });
  };

  const handleChoose = () => {
    setModalWheelVisible(true);
  };

  const spin = spinValue.interpolate({
    inputRange: [0, 1],
    outputRange: ['0deg', `${360 * 5}deg`],
  });

  return (
    <ImageBackground
      source={require('../../assets/home/home.png')}
      style={styles.background}
      resizeMode="cover"
    >
      <SafeAreaView style={styles.container}>
        <View style={styles.wrapperTitle}>
          <Text style={styles.title}>{activeWheel?.name}</Text>
        </View>
        <View style={styles.rouletteWrapper}>
          <Animated.Image
            source={require('../../assets/home/wheel.png')}
            style={[styles.roulette, { transform: [{ rotate: spin }] }]}
            resizeMode="contain"
          />
        </View>
        <TouchableOpacity
          disabled={wheels.length === 0 ? true : false && isSpinning}
          style={[styles.spinButton, isSpinning && styles.disabledButton]}
          onPress={handleSpin}
          // disabled={isSpinning}
        >
          <Image source={require('../../assets/home/spin.png')} />
        </TouchableOpacity>
        <TouchableOpacity
          style={[styles.chooseButton, isSpinning && styles.disabledButton]}
          onPress={handleChoose}
          disabled={isSpinning}
        >
          <Image source={require('../../assets/home/choose.png')} />
        </TouchableOpacity>

        <ModalGame
          visible={modalVisible}
          title={selectedWord || 'Word not selected'}
          onClose={() => setModalVisible(false)}
          navigation={navigation}
        />
        <ModalWheel
          visible={modalWheelVisible}
          wheels={wheels}
          onClose={() => setModalWheelVisible(false)}
          onSelect={selectWheel}
        />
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
    justifyContent: 'center',
  },
  wrapperTitle: {
    marginBottom: 40,
    borderTopColor: "#FF9F00",
    borderTopWidth: 1,
    width: '100%',
    textAlign: 'center',
    justifyContent: 'center',
  },
  title: {
    color: '#fff',
    fontWeight: 'bold',
    fontSize: 24,
    textAlign: 'center',
    paddingTop: 20,
    textTransform: 'uppercase',
  },
  rouletteWrapper: {
    position: 'relative',
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 20,
  },
  roulette: {
    width: width * 0.8,
    height: width * 0.8,
  },
  spinButton: {
    marginTop: 20,
  },
  chooseButton: {
    marginTop: 60,
  },
  disabledButton: {
    opacity: 0.5,
  },
});

export default HomeScreen;