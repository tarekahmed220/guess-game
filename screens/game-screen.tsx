import { PrimaryButton } from "@/components/primary-button";
import React from "react";
import { StyleSheet, TextInput, View } from "react-native";

const GameScreen = () => {
  return (
    <View style={styles.gameContainer}>
      <TextInput style={styles.input} maxLength={2} keyboardType="number-pad" />
      <View style={styles.buttonsContainer}>
        <PrimaryButton name="Confirm" />
        <PrimaryButton name="Reset" />
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  gameContainer: {
    padding: 24,
    marginHorizontal: 24,
    marginTop: 100,
    borderRadius: 8,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "#3b021f",
  },
  input: {
    width: 50,
    color: "#ddb52f",
    fontWeight: "bold",
    fontSize: 32,
    textAlign: "center",
    borderBottomColor: "#ddb52f",
    borderBottomWidth: 2,
    marginVertical: 8,
  },
  buttonsContainer: {
    flexDirection: "row",
  },
});

export default GameScreen;
