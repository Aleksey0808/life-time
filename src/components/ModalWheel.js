import React from 'react';
import {
  View,
  Text,
  Modal,
  StyleSheet,
  TouchableOpacity,
  TouchableWithoutFeedback,
  ScrollView,
  Image
} from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import { useFont } from '../context/FontContext';

const ModalWheel = ({ visible, wheels, onClose, onSelect }) => {
  const fonts = useFont();

  return (
    <Modal
      animationType="fade"
      transparent
      visible={visible}
      onRequestClose={onClose}
    >
      <TouchableWithoutFeedback onPress={onClose}>
        <View style={styles.centeredView}>
          <TouchableWithoutFeedback>
            <LinearGradient
              colors={['#891450', '#69003E']}
              style={styles.modalView}
            >
              <TouchableOpacity style={styles.close} onPress={onClose}>
                <Image source={require('../../assets/modal/close.png')} />
              </TouchableOpacity>
              <Text style={[styles.title, { fontFamily: fonts.bold }]}>
                household tasks
              </Text>
              <View style={styles.scrollView}>
                {wheels.length > 0 ? (
                  wheels.map((wheel, index) => (
                    <TouchableOpacity
                      key={index}
                      style={styles.wheelItem}
                      onPress={() => {
                        onSelect(wheel);
                        onClose();
                      }}
                    >
                      <Text
                        style={[styles.text, { fontFamily: fonts.regular }]}
                      >
                        {wheel.name}
                      </Text>
                    </TouchableOpacity>
                  ))
                ) : (
                  <Text
                    style={[styles.text, { fontFamily: fonts.regular }]}
                  >
                    Wheels are missing
                  </Text>
                )}
              </View>
            </LinearGradient>
          </TouchableWithoutFeedback>
        </View>
      </TouchableWithoutFeedback>
    </Modal>
  );
};

const styles = StyleSheet.create({
  centeredView: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.6)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  modalView: {
    width: '80%',
    borderRadius: 24,
    borderWidth: 2,
    borderColor: '#FFB100',
    alignItems: 'flex-start',
    minHeight: '40%',
  },
  scrollView: {
    width: '100%',
    marginTop: 10,
    alignItems: 'flex-start',
    // paddingVertical: 20,
    paddingHorizontal: 30,
  },
  title: {
    paddingVertical: 20,
    paddingHorizontal: 30,
    fontSize: 24,
    color: '#fff',
    textAlign: 'center',
    marginBottom: 10,
    textTransform: 'uppercase'
  },
  wheelItem: {
    paddingVertical: 10,
  },
  text: {
    fontSize: 18,
    color: '#fff',
    textAlign: 'center',
    textTransform: 'uppercase'
  },
  close: {
    position: 'absolute',
    top: 14,
    right: 14,
  },
});

export default ModalWheel;