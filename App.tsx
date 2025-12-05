/**
 * Sample React Native App
 * https://github.com/facebook/react-native
 *
 * @format
 */
import { Ionicons } from '@expo/vector-icons';
import { useEffect, useRef, useState } from 'react';
import { Animated, PanResponder, StatusBar, StyleSheet, useColorScheme, View } from 'react-native';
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

const baseCard = ["home", "heart", "star", "settings", "camera", "globe", "cloud", "bluetooth", "wifi", "battery-charging"]

function AppContent() {
  const [cards, setCards] = useState(baseCard);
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
  const zOrder = useRef(new Animated.Value(-20)).current;
  const zScale = zOrder.interpolate({
    inputRange: [-20, 0],
    outputRange: [0.9, 1],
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
      if (gestureState.dx < 180 && gestureState.dx > -180)
        Animated.parallel([onPressOut, goCenter]).start();
      else
        Animated.timing(zOrder, {
          duration: 500,
          toValue: 0,
          useNativeDriver: true
        }).start(() => {
          setCards((prev) => prev.length > 1 ?prev.slice(1):baseCard)
        });
    },
  }))
  useEffect(() => {
    zOrder.setValue(-20);
    scale.setValue(1);
    position.setValue(0);
  }, [cards])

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
      <Animated.View style={{
        flex: 1,
        alignItems: 'center',
        justifyContent: 'center',
        position: 'absolute',
        transform: [{ translateY: zOrder }, { scale: zScale }]
      }} >
        {cards.slice(0, cards.length - 1).map((card, index) => (
          <View
            key={card}
            style={{
              width: 200,
              height: 200,
              backgroundColor: 'white',
              borderColor: 'gray',
              borderWidth: 2,
              borderRadius: 10,
              alignItems: 'center',
              justifyContent: 'center',
              position: 'absolute',
              zIndex: -index,
              transform: [{ translateY: -20 * (index) }, { scale: 1 - 0.1 * (index) }]
            }}
          >
            <Ionicons name={cards[index + 1] as any} size={72} color="tomato" />
          </View>
        ))}
      </Animated.View>
      <Animated.View
        {...panResponder.current.panHandlers}
        style={{
          width: 200,
          height: 200,
          backgroundColor: 'white',
          borderColor: 'gray',
          borderWidth: 2,
          borderRadius: 10,
          alignItems: 'center',
          justifyContent: 'center',
          transform: [{ scale }, { translateX: position }, { rotate: rotation }],
          opacity: transparent
        }}
      >
        <Ionicons name={cards[0] as any} size={72} color="tomato" />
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
