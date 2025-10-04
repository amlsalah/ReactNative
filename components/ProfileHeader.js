import { View, Text, Image, StyleSheet, TouchableOpacity, Linking } from "react-native";
import { Ionicons } from "@expo/vector-icons";

export default function ProfileHeader() {
  return (
    <View style={styles.container}>
      <Image source={require("../assets/pic1.jpg")} style={styles.image} />
      <Text style={styles.name}>Amal Salah</Text>
      <Text style={styles.job}>Front End developer</Text>

      <View style={styles.iconsRow}>
        <TouchableOpacity onPress={() => Linking.openURL("https://facebook.com")}>
          <Ionicons name="logo-facebook" size={28} color="#1E90FF" />
        </TouchableOpacity>
        <TouchableOpacity onPress={() => Linking.openURL("https://twitter.com")}>
          <Ionicons name="logo-twitter" size={28} color="#1E90FF" />
        </TouchableOpacity>
        <TouchableOpacity onPress={() => Linking.openURL("https://instagram.com")}>
          <Ionicons name="logo-instagram" size={28} color="#1E90FF" />
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    alignItems: "center",
    padding: 20,
    backgroundColor: "#222",
  },
  image: {
    width: 120,
    height: 120,
    borderRadius: 60,
    marginBottom: 10,
  },
  name: {
    fontSize: 22,
    fontWeight: "bold",
    color: "#fff",
  },
  job: {
    fontSize: 16,
    color: "#aaa",
    marginBottom: 10,
  },
  iconsRow: {
    flexDirection: "row",
    gap: 15,
  },
});
