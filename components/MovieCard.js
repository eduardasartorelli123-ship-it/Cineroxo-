import React from "react";
import {
  Image,
  Pressable,
  StyleSheet,
  Text,
  View,
} from "react-native";

export default function MovieCard({ movie }) {
  return (
    <Pressable
      style={({ pressed }) => [
        styles.card,
        pressed && styles.cardPressed,
      ]}
    >
      <Image
        source={{ uri: movie.image }}
        style={styles.image}
        resizeMode="cover"
      />

      <View style={styles.content}>
        <View style={styles.topRow}>
          <View style={styles.titleContainer}>
            <Text style={styles.title} numberOfLines={1}>
              {movie.title}
            </Text>

            <Text style={styles.genre}>{movie.genre}</Text>
          </View>

          <View style={styles.ratingContainer}>
            <Text style={styles.star}>★</Text>
            <Text style={styles.rating}>{movie.rating}</Text>
          </View>
        </View>

        <Text style={styles.information}>
          {movie.year} • {movie.duration}
        </Text>

        <Text style={styles.description} numberOfLines={3}>
          {movie.description}
        </Text>

        <Pressable style={styles.detailsButton}>
          <Text style={styles.detailsButtonText}>
            Ver detalhes
          </Text>
        </Pressable>
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: {
    marginBottom: 20,
    borderRadius: 20,
    overflow: "hidden",
    backgroundColor: "#161616",
    borderWidth: 1,
    borderColor: "#2E1065",
  },

  cardPressed: {
    opacity: 0.85,
    transform: [{ scale: 0.99 }],
  },

  image: {
    width: "100%",
    height: 210,
    backgroundColor: "#262626",
  },

  content: {
    padding: 18,
  },

  topRow: {
    flexDirection: "row",
    alignItems: "flex-start",
    justifyContent: "space-between",
  },

  titleContainer: {
    flex: 1,
    marginRight: 12,
  },

  title: {
    color: "#FFFFFF",
    fontSize: 21,
    fontWeight: "bold",
  },

  genre: {
    color: "#A855F7",
    fontSize: 14,
    fontWeight: "600",
    marginTop: 5,
  },

  ratingContainer: {
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 10,
    backgroundColor: "#2E1065",
  },

  star: {
    color: "#FACC15",
    fontSize: 15,
    marginRight: 4,
  },

  rating: {
    color: "#FFFFFF",
    fontSize: 14,
    fontWeight: "bold",
  },

  information: {
    color: "#A3A3A3",
    fontSize: 13,
    marginTop: 12,
  },

  description: {
    color: "#D4D4D4",
    fontSize: 15,
    lineHeight: 22,
    marginTop: 12,
  },

  detailsButton: {
    height: 44,
    marginTop: 18,
    borderRadius: 12,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "#7C3AED",
  },

  detailsButtonText: {
    color: "#FFFFFF",
    fontSize: 15,
    fontWeight: "bold",
  },
});