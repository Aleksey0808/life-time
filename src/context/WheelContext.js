import React, { createContext, useState, useEffect } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';

export const WheelContext = createContext();

const WheelProvider = ({ children }) => {
  const [wheels, setWheels] = useState([]); 
  const [activeWheel, setActiveWheel] = useState(null);

  useEffect(() => {
    const loadData = async () => {
      try {
        const storedWheels = await AsyncStorage.getItem('wheels');
        if (storedWheels) {
          const parsedWheels = JSON.parse(storedWheels);
          console.log('Loaded wheels from AsyncStorage:', parsedWheels);
          setWheels(parsedWheels);
          if (parsedWheels.length > 0) {
            setActiveWheel(parsedWheels[0]);
          }
        }
      } catch (error) {
        console.error('Error loading data from AsyncStorage:', error);
      }
    };

    loadData();
  }, []);

  const saveWheel = async (wheelData) => {
    try {
      const existingWheelIndex = wheels.findIndex((w) => w.name === wheelData.name);
      let updatedWheels;
      if (existingWheelIndex !== -1) {
        updatedWheels = [...wheels];
        updatedWheels[existingWheelIndex] = wheelData;
      } else {
        updatedWheels = [...wheels, wheelData];
      }

      setWheels(updatedWheels);
      setActiveWheel(wheelData); 
      await AsyncStorage.setItem('wheels', JSON.stringify(updatedWheels));
      console.log('Saved wheels to AsyncStorage:', updatedWheels);
    } catch (error) {
      console.error('Error saving wheel data to AsyncStorage:', error);
      throw error;
    }
  };

  const selectWheel = (wheel) => {
    setActiveWheel(wheel);
    console.log('Selected active wheel:', wheel);
  };

  return (
    <WheelContext.Provider
      value={{
        wheels,
        activeWheel,
        saveWheel,
        selectWheel,
      }}
    >
      {children}
    </WheelContext.Provider>
  );
};

export default WheelProvider;