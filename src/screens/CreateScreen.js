import React, { useState, useContext } from 'react';
import {
  View,
  Text,
  Image,
  TouchableOpacity,
  ImageBackground,
  StyleSheet,
  Dimensions,
  ScrollView,
  TextInput,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useFont } from '../context/FontContext';
import { WheelContext } from '../context/WheelContext';

const { width } = Dimensions.get('window');

const CreateScreen = ({ navigation }) => {
  const fonts = useFont();
  const { saveWheel } = useContext(WheelContext);
  const [wheelName, setWheelName] = useState('');
  const [words, setWords] = useState(Array(10).fill(''));

  const imgNumbers = [
    require('../../assets/create/1.png'),
    require('../../assets/create/2.png'),
    require('../../assets/create/3.png'),
    require('../../assets/create/4.png'),
    require('../../assets/create/5.png'),
    require('../../assets/create/6.png'),
    require('../../assets/create/7.png'),
    require('../../assets/create/8.png'),
    require('../../assets/create/9.png'),
    require('../../assets/create/10.png'),
  ]

  const handleWordChange = (text, index) => {
    const newWords = [...words];
    newWords[index] = text;
    setWords(newWords);
  };

  const handleSave = async () => {
    try {
      const validWords = words.filter((word) => word.trim() !== '');


      const wheelData = {
        name: wheelName,
        words: validWords,
      };

      await saveWheel(wheelData);
      console.log('Saved wheel data:', wheelData);
      setWords(Array(10).fill(''))
      setWheelName('')
      navigation.navigate('Home');
    } catch (error) {
      console.error('Error saving wheel:', error);
      Alert.alert('Error', 'Failed to save wheel. Try again.');
    }
  };

  const handleSpin = async () => {
    try {
      if (!wheelName.trim()) {
        Alert.alert('Error', 'Enter the name of the wheel');
        return;
      }
      const validWords = words.filter((word) => word.trim() !== '');
      if (validWords.length === 0) {
        Alert.alert('Error', 'Please enter at least one word');
        return;
      }

      const wheelData = {
        name: wheelName,
        words: validWords,
      };

      console.log('Saved wheel data for spin:', wheelData);
      setWords(Array(10).fill(''))
      setWheelName('')
      navigation.navigate('Home', { autoSpin: true });
    } catch (error) {
      console.error('Error saving wheel for spin:', error);
      Alert.alert('Error', 'Failed to save wheel. Try again.');
    }
  };

  return (
    <ImageBackground
      source={require('../../assets/create/createBg.png')}
      style={styles.background}
      resizeMode="cover"
    >
      <SafeAreaView style={styles.container}>
        <ScrollView
          contentContainerStyle={styles.scrollContainer}
          showsVerticalScrollIndicator={false}
        >
        <View style={styles.wrapperTitle}>
          <Text style={[styles.label, { fontFamily: fonts.bold }]}>
            Wheel name
          </Text>
        </View>
          <TextInput
            style={[styles.input, { fontFamily: fonts.regular }]}
            placeholderTextColor="#888"
            value={wheelName}
            onChangeText={setWheelName}
          />
          <Text style={[styles.label, { fontFamily: fonts.bold }]}>
            tasks
          </Text>
          {words.map((word, index) => (
            <View style={styles.wrapperInput} key={index}>
            <Image source={imgNumbers[index]} />
            <TextInput
              key={index}
              style={[styles.input, { fontFamily: fonts.regular }]}
              placeholderTextColor="#888"
              value={word}
              onChangeText={(text) => handleWordChange(text, index)}
            />
            </View>
          ))}
          <View style={styles.buttonContainer}>
            <TouchableOpacity style={styles.saveButton} onPress={handleSave}>
              <Image source={require('../../assets/create/save.png')} />
            </TouchableOpacity>
            <TouchableOpacity style={styles.spinButton} onPress={handleSpin}>
              <Image source={require('../../assets/create/spin.png')} />
            </TouchableOpacity>
          </View>
        </ScrollView>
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
  },
  scrollContainer: {
    alignItems: 'center',
    paddingBottom: 60,
  },
  wrapperTitle: {
    marginTop: 20,
    borderTopColor: "#FF9F00",
    borderTopWidth: 1,
    width: '100%',
    textAlign: 'center',
    justifyContent: 'center',
  },
  label: {
    fontSize: 20,
    color: '#fff',
    textAlign: 'left',
    alignSelf: 'flex-start',
    marginBottom: 8,
    marginTop: 20,
    textShadowColor: 'rgba(0, 0, 0, 0.5)',
    textShadowOffset: { width: 1, height: 1 },
    textShadowRadius: 2,
    textTransform: 'uppercase',
    fontWeight: 'bold'
  },
  wrapperInput: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
    gap: 10,
    marginBottom: 8,
  },
  input: {
    textAlign: 'left',
    height: 40,
    width: width - 80,
    borderRadius: 10,
    backgroundColor: 'rgba(0, 0, 0, 0.31)',
    fontSize: 16,
    color: '#fff',
    paddingLeft: 20,
    // marginBottom: 15,
    borderWidth: 1,
    borderColor: '#FF9F00',
  },
  buttonContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    gap: 40,
  },
  saveButton: {
    paddingVertical: 15,
  },
  spinButton: {
    paddingVertical: 15,
  },
});

export default CreateScreen;