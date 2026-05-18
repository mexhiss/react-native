import React, { useEffect, useState } from "react";
import {
  View,
  FlatList,
  StyleSheet,
  ActivityIndicator,
} from "react-native";
import Header from "../components/Header";
import PhotoCard from "../components/PhotoCard";

export default function Index() {
  const [photos, setPhotos] = useState([]);
  const [grayScale, setGrayScale] = useState(false);
  const [loading, setLoading] = useState(false);

  const fetchPhotos = async () => {
    try {
      setLoading(true);

      const response = await fetch(
        "https://picsum.photos/v2/list?page=1&limit=30"
      );

      const data = await response.json();

      const randomPhotos = data
        .sort(() => 0.5 - Math.random())
        .slice(0, 4);

      setPhotos(randomPhotos);
    } catch (error) {
      console.log(error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchPhotos();
  }, []);

  return (
    <View style={styles.container}>
      <Header
        grayScale={grayScale}
        setGrayScale={setGrayScale}
        fetchPhotos={fetchPhotos}
      />

      {loading ? (
        <ActivityIndicator size="large" style={{ marginTop: 40 }} />
      ) : (
        <FlatList
          data={photos}
          keyExtractor={(item) => item.id}
          renderItem={({ item }) => (
            <PhotoCard item={item} grayScale={grayScale} />
          )}
          numColumns={2}
          columnWrapperStyle={styles.row}
          contentContainerStyle={styles.list}
          showsVerticalScrollIndicator={false}
        />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#efefef",
    paddingTop: 40,
    paddingHorizontal: 30,
    width: "100%",
    maxWidth: 750,      // max width 750px
    alignSelf: "center" // centers container horizontally
  },

  list: {
    paddingBottom: 30,
    gap: 15, // vertical gap
  },

  row: {
    justifyContent: "space-between",
    marginBottom: 15, // horizontal row spacing
  },
});