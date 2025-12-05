/**
 * Sample React Native App
 * https://github.com/facebook/react-native
 *
 * @format
 */
import { Ionicons } from '@expo/vector-icons';
import { useRef } from 'react';
import { Animated, PanResponder, StatusBar, StyleSheet, useColorScheme } from 'react-native';
import {
  SafeAreaProvider,
  SafeAreaView
} from 'react-native-safe-area-context';


function App() {
  const isDarkMode = useColorScheme() === 'dark';

  return (
    <SafeAreaProvider>
      <StatusBar barStyle={isDarkMode ? 'light-content' : 'dark-content'} />
      <AppContent />
    </SafeAreaProvider>
  );
}

function AppContent() {
  const scale = useRef(new Animated.Value(1)).current;
  const position = useRef(new Animated.Value(0)).current;
  const rotation = position.interpolate({
    inputRange: [-200, 0, 200],
    outputRange: ['-20deg', '0deg', '20deg'],
    extrapolate: 'clamp'
  });
  const transparent = position.interpolate({
    inputRange: [-200, 0, 200],
    outputRange: [0, 1, 0],
    extrapolate: 'clamp'
  });
  const panResponder = useRef(PanResponder.create({
    onStartShouldSetPanResponder: () => true,
    onPanResponderGrant() {
      onPressIn.start();
    },
    onPanResponderMove(event, gestureState) {
      position.setValue(gestureState.dx);
    },
    onPanResponderRelease(event, gestureState) {
      if(gestureState.dx < -200 || gestureState.dx > 200)
      Animated.parallel([ onPressOut, goCenter ]).start();

    },
  }))

  const onPressIn = Animated.spring(scale, {
    toValue: 0.9,
    useNativeDriver: true
  });
  const onPressOut = Animated.spring(scale, {
    toValue: 1,
    useNativeDriver: true
  });
  const goCenter = Animated.spring(position, {
    toValue: 0,
    useNativeDriver: true
  });

  return (
    <SafeAreaView style={styles.container}>
      <Animated.View
        {...panResponder.current.panHandlers}
        style={{
          width: 200,
          height: 200,
          backgroundColor: 'tomato',
          borderRadius: 10,
          alignItems: 'center',
          justifyContent: 'center',
          boxShadow: "1px",
          transform: [{ scale }, { translateX: position }, { rotate: rotation }],
          opacity: transparent
        }}
      >
        <Ionicons name="home" size={72} color="white" />
      </Animated.View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#00a8ff',
    alignItems: 'center',
    justifyContent: 'center',
  },
});

export default App;
