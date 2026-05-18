import React from "react";
import {
  View,
  Text,
  Image,
  StyleSheet,
} from "react-native";

export default function PhotoCard({
  item,
  grayScale,
}) {
  return (
    <View style={styles.card}>
      <Image
        source={{ uri: item.download_url }}
        style={[
          styles.image,
          grayScale && styles.grayImage,
        ]}
      />

      {grayScale && <View style={styles.grayOverlay} />}

      <View style={styles.overlay}>
        <Text style={styles.author}>
          {item.author}
        </Text>

        <Text
          style={styles.url}
          numberOfLines={1}
        >
          {item.url}
        </Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    width: "48%",
    aspectRatio: 1,
    overflow: "hidden",
    backgroundColor: "#ddd",
  },

  image: {
    width: "100%",
    height: "100%",
  },

  grayImage: {
    opacity: 0.6,
  },

  grayOverlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: "rgba(120,120,120,0.35)",
  },

  overlay: {
    position: "absolute",
    bottom: 0,
    width: "100%",
    backgroundColor: "rgba(0,0,0,0.65)",
    padding: 8,
  },

  author: {
    color: "white",
    fontSize: 16,
    fontWeight: "500",
    marginBottom: 2,
  },

  url: {
    color: "#ddd",
    fontSize: 10,
  },
});