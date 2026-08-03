import React from "react";
import { Pressable, StyleSheet, Text } from "react-native";

export default function GenreButton({
  genre,
  selectedGenre,
  onPress,
}) {
  const isSelected = genre === selectedGenre;

  return (
    <Pressable
      onPress={onPress}
      style={({ pressed }) => [
        styles.button,
        isSelected && styles.selectedButton,
        pressed && styles.pressedButton,
      ]}
    >
      <Text
        style={[
          styles.buttonText,
          isSelected && styles.selectedButtonText,
        ]}
      >
        {genre}
      </Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  button: {
    height: 42,
    paddingHorizontal: 18,
    marginRight: 10,
    borderRadius: 21,
    borderWidth: 1,
    borderColor: "#6D28D9",
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "#161616",
  },

  selectedButton: {
    backgroundColor: "#7C3AED",
    borderColor: "#A855F7",
  },

  pressedButton: {
    opacity: 0.7,
  },

  buttonText: {
    color: "#C4B5FD",
    fontSize: 14,
    fontWeight: "600",
  },

  selectedButtonText: {
    color: "#FFFFFF",
  },
});