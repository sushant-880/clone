import { StyleSheet, Text, View, Image } from "react-native";
import React from "react";

const Blank = () => {
  return (
    <View style={styles.container}>
      <Text style={styles.text}>A mighty bird</Text>
      <Image
        source={{ uri: "https://myrightbird.com/assets/uploads/mybird_sun_conure_on_perch.jpg" }}
        style={styles.image}
      />
    </View>
  );
};

export default Blank;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "green",
  },
  text: {
    fontSize: 20,
    marginBottom: 20,
  },
  image: {
    width: 450,
    height: 450,
    resizeMode: "contain", // keeps aspect ratio
  },
});
