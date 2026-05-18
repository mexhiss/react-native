import React from "react";
import {
  View,
  Text,
  TouchableOpacity,
  Switch,
  StyleSheet,
} from "react-native";

export default function Header({
  grayScale,
  setGrayScale,
  fetchPhotos,
}) {
  return (
    <>
      <Text style={styles.title}>Photo Fetcher</Text>

      <View style={styles.topRow}>
        <View style={styles.switchContainer}>
          <Switch
            value={grayScale}
            onValueChange={setGrayScale}
            trackColor={{
              false: "#999",
              true: "#999",
            }}
            thumbColor="#fff"
          />
          <Text style={styles.switchText}>
            Make photos grayscale
          </Text>
        </View>

        <TouchableOpacity
          style={styles.button}
          onPress={fetchPhotos}
        >
          <Text style={styles.buttonText}>
            Fetch New Photos
          </Text>
        </TouchableOpacity>
      </View>
    </>
  );
}

const styles = StyleSheet.create({
  title: {
    fontSize: 42,
    fontWeight: "300",
    color: "#111",
    marginBottom: 28,
  },


topRow: {
  flexDirection: "row",
  justifyContent: "center",
  alignItems: "center",
  marginBottom: 28,
  gap: 18,
},

  switchContainer: {
    flexDirection: "row",
    alignItems: "center",
  },

 switchText: {
  marginLeft: 8,
  fontSize: 16,
  color: "#333",
},

button: {
  backgroundColor: "#7B4DFF",
  paddingVertical: 12,
  paddingHorizontal: 18,
  borderRadius: 4,
},

  buttonText: {
    color: "white",
    fontSize: 16,
    fontWeight: "600",
  },
});