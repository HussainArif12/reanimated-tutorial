import React from "react";
import { Button, StyleSheet, Text, View } from "react-native";
import Animated, {
  scrollTo,
  useAnimatedRef,
  useDerivedValue,
  useSharedValue,
} from "react-native-reanimated";

const ScrollDemo: React.FC = () => {
  const scrollValue = useSharedValue<number>(0);
  const scrollRef = useAnimatedRef<Animated.ScrollView>();
  function scrollBy(value: number) {
    scrollValue.value += value;

    scrollValue.value = Math.max(0, Math.min(80, scrollValue.value + value));
  }
  useDerivedValue(() => {
    scrollTo(scrollRef, 0, scrollValue.value * 10, true);
  });
  return (
    <View style={styles.container}>
      <Button title="Scroll up" onPress={() => scrollBy(-20)} />
      <Button title="Scroll down" onPress={() => scrollBy(20)} />
      <Animated.ScrollView ref={scrollRef}>
        <Text style={styles.text}>
          Lorem ipsum dolor sit amet, consectetur adipiscing elit. Duis iaculis
          ornare imperdiet. Vestibulum ante ipsum primis in faucibus orci luctus
          et ultrices posuere cubilia curae; Proin non dolor mauris. Morbi
          ornare mi vel eleifend scelerisque. Integer fermentum nunc vitae
          consectetur tincidunt. Mauris ut lacus non nulla ultricies congue.
          Pellentesque eget porta tortor. Aliquam euismod orci in massa mollis
          congue. Integer et lacinia eros, non ullamcorper justo. Fusce
          scelerisque nisi et orci iaculis, non sollicitudin nulla suscipit.
          Mauris rhoncus magna id elit luctus, non viverra sem sagittis. Proin
          in erat nec orci finibus cursus. In eleifend dictum nunc. In pharetra
          massa a pharetra fringilla. Sed pulvinar odio in mi dictum, in
          vulputate nunc malesuada. Nullam fermentum, metus ac maximus
          porttitor, eros eros tincidunt metus, id lacinia lacus augue ac
          tellus. Morbi id dolor fermentum, fringilla arcu non, facilisis ante.
          Aliquam nisl sapien, vulputate fringilla orci sit amet, bibendum
          rhoncus lacus. Etiam et tempus dolor, id posuere risus. Orci varius
          natoque penatibus et magnis dis parturient montes, nascetur ridiculus
          mus. Mauris venenatis purus nisi, vel vehicula orci volutpat vitae.
          Vivamus pretium nisi a finibus tempus. Cras accumsan eros laoreet
          iaculis elementum. Morbi bibendum libero ut erat auctor ornare. Aenean
          vehicula eu orci ac dapibus. Integer a magna lacus. Donec ac tortor
          vitae est interdum mattis. Nulla tellus mauris, condimentum ac turpis
          eget, tempus volutpat tellus. Curabitur placerat turpis nisi, quis
          placerat dui congue dapibus. Quisque vel neque quis tellus placerat
          vulputate. Phasellus tincidunt lorem arcu, in lobortis purus gravida
          vel. Aenean convallis, dui sit amet elementum gravida, mauris ex
          commodo nisl, ac pulvinar ipsum magna in massa. Cras at eros
          vestibulum, efficitur arcu at, cursus eros. Maecenas ornare lorem ac
          ligula porttitor accumsan. Cras dictum tincidunt volutpat. Morbi nec
          felis consectetur, vestibulum orci ac, semper urna. Nullam auctor
          justo nec mauris varius, eu venenatis neque molestie. Mauris id luctus
          ligula. Morbi ultrices magna sit amet nunc molestie, sed molestie diam
          dapibus. Orci varius natoque penatibus et magnis dis parturient
          montes, nascetur ridiculus mus. Morbi mattis neque diam. Phasellus in
          erat at massa semper ornare id vitae augue. Pellentesque vitae porta
          nisi, vitae malesuada elit. Praesent ante nisi, placerat quis arcu ac,
          volutpat ultricies massa. Nunc in rutrum ligula, a dapibus justo.
          Vivamus in dictum ligula. Fusce at rhoncus magna. Suspendisse erat
          nulla, ultricies non ornare pellentesque, interdum vel nulla.
          Curabitur porttitor ut magna id sodales. Etiam dignissim fringilla
          felis, at cursus orci iaculis a. Nunc a quam in nibh elementum
          pulvinar ut vel odio. Aenean ut arcu porta, rhoncus dui eu, consequat
          enim. Nam nec leo id sem auctor facilisis quis eget libero.
          Suspendisse eleifend eu leo ut accumsan. Nullam porttitor lorem nec ex
          eleifend, a finibus nisi sollicitudin. Vestibulum ante ipsum primis in
          faucibus orci luctus et ultrices posuere cubilia curae; Praesent
          tempus ante est, a maximus nunc fringilla ut. Sed sed odio lectus.
          Pellentesque lacus urna, scelerisque at varius facilisis, luctus a
          orci. Sed luctus sed ligula ut sollicitudin. Proin eget ultrices
          neque, in suscipit ipsum. Etiam sed laoreet ex. Suspendisse blandit
          ante ut lorem fermentum, nec cursus urna ultrices.{" "}
        </Text>
      </Animated.ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: "center",
  },
  text: {
    color: "white",
  },
});
export default ScrollDemo;
