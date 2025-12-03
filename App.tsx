/**
 * Sample React Native App
 * https://github.com/facebook/react-native
 *
 * @format
 */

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
  const pan = useRef(new Animated.ValueXY()).current;
  const panResponder = useRef(PanResponder.create({
    onStartShouldSetPanResponder: () => true,
    onPanResponderGrant(e, gestureState) {
      pan.setOffset({
        x: pan.x._value,
        y: pan.y._value
      });
    },
    onPanResponderMove: Animated.event([
      null, { dx: pan.x, dy: pan.y }
    ]),
    onPanResponderRelease: () => {      
      pan.flattenOffset();
    }
  })).current;

  return (
    <SafeAreaView style={styles.container}>
        <Animated.View
          {...panResponder.panHandlers}
          style={{
            width: 200,
            height: 200,
            backgroundColor: 'tomato',
            transform: pan.getTranslateTransform(),
          }}
        >
        </Animated.View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
});

export default App;
