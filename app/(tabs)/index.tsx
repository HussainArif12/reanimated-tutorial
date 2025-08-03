import ScrollDemo from "@/components/ScrollDemo";
import { Button, StyleSheet } from "react-native";
import {
  Gesture,
  GestureDetector,
  GestureHandlerRootView,
} from "react-native-gesture-handler";
import Animated, {
  Easing,
  useAnimatedStyle,
  useSharedValue,
  withDecay,
  withRepeat,
  withSpring,
  withTiming,
} from "react-native-reanimated";
export default function HomeScreen() {
  const translateX = useSharedValue<number>(0);
  const translateY = useSharedValue<number>(0);
  const opacity = useSharedValue<number>(1);
  const pressed = useSharedValue<boolean>(false);

  const tap = Gesture.Tap()
    .onBegin(() => {
      pressed.value = true;
    })
    .onFinalize(() => {
      pressed.value = false;
    });
  const pan = Gesture.Pan()
    .onBegin(() => {
      pressed.value = true;
    })
    .onChange((event) => {
      translateX.value += event.changeX;
      translateY.value = event.translationY;
    })
    .onFinalize((event) => {
      translateX.value = withDecay({
        velocity: event.velocityX / 2,
        rubberBandEffect: true,
        clamp: [0, 200],
      });
      translateY.value = 0;

      pressed.value = false;
    });
  const handlePress = () => {
    translateX.value += 50;
    opacity.value = opacity.value === 1 ? 0.5 : 1;
  };
  const animatedStyles = useAnimatedStyle(() => ({
    transform: [
      { translateX: withSpring(translateX.value) },
      { translateY: withSpring(translateY.value) },
    ],
    opacity: withRepeat(
      withTiming(opacity.value, {
        duration: 1000,
        easing: Easing.inOut(Easing.quad),
      }),
      10,
      true
    ),
    backgroundColor: withSpring(pressed.value ? "white" : "blue"),
  }));
  return (
    <>
      <GestureHandlerRootView style={{ flex: 1 }}>
        <GestureDetector gesture={pan}>
          <Animated.View style={[styles.animatedViewStyle, animatedStyles]} />
        </GestureDetector>
      </GestureHandlerRootView>
      <Button title="Go to the right" onPress={handlePress} />
      <ScrollDemo />
    </>
  );
}

const styles = StyleSheet.create({
  animatedViewStyle: {
    width: 120,
    height: 120,
    backgroundColor: "green",
    borderRadius: 20,
    marginVertical: 50,
  },
  titleContainer: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
  },
  stepContainer: {
    gap: 8,
    marginBottom: 8,
  },
  reactLogo: {
    height: 178,
    width: 290,
    bottom: 0,
    left: 0,
    position: "absolute",
  },
});
