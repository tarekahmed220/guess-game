import React from "react";
import { Pressable, StyleSheet, Text, View } from "react-native";

type Props = {
  name: string;
};
export const PrimaryButton = ({ name }: Props) => {
  return (
    <View style={styles.buttonOuterContainer}>
      <Pressable
        onPress={() => {}}
        style={({ pressed }) =>
          pressed
            ? [styles.buttonInnerContainer, styles.pressed]
            : styles.buttonInnerContainer
        }
      >
        <Text style={styles.buttonText}>{name}</Text>
      </Pressable>
    </View>
  );
};

const styles = StyleSheet.create({
  buttonOuterContainer: {
    borderRadius: 28,
    margin: 4,
    overflow: "hidden",
    flex: 1,
  },
  buttonText: {
    color: "white",
    textAlign: "center",
  },
  buttonInnerContainer: {
    backgroundColor: "#72063c",
    paddingVertical: 8,
    paddingHorizontal: 16,
    elevation: 2,
  },
  pressed: {
    opacity: 0.75,
  },
});
