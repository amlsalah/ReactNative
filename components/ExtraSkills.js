import { View, Text, StyleSheet, TouchableOpacity } from "react-native";
import { Ionicons } from "@expo/vector-icons";

export default function ExtraSkills() {
  return (
    <View style={styles.card}>
      <Text style={styles.title}>Extra Skills</Text>

      <View style={styles.row}><Ionicons name="logo-react" size={20} color="#1E90FF" /><Text style={styles.text}> Bootstrap, React-Bootstrap</Text></View>
      <View style={styles.row}><Ionicons name="rocket-outline" size={20} color="#1E90FF" /><Text style={styles.text}> Flutter, Flutter-Awesome</Text></View>
      <View style={styles.row}><Ionicons name="code-slash" size={20} color="#1E90FF" /><Text style={styles.text}> ReactJS</Text></View>
      <View style={styles.row}><Ionicons name="logo-github" size={20} color="#1E90FF" /><Text style={styles.text}> Git - GitHub</Text></View>

      <TouchableOpacity style={styles.btn}>
        <Text style={styles.btnText}>Download CV</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: "#222",
    margin: 10,
    padding: 15,
    borderRadius: 10,
  },
  title: {
    fontSize: 18,
    fontWeight: "bold",
    color: "#fff",
    marginBottom: 10,
  },
  row: {
    flexDirection: "row",
    alignItems: "center",
    marginVertical: 4,
  },
  text: {
    color: "#fff",
    marginLeft: 6,
  },
  btn: {
    marginTop: 15,
    backgroundColor: "#1E90FF",
    padding: 10,
    borderRadius: 8,
    alignItems: "center",
  },
  btnText: {
    color: "#fff",
    fontWeight: "bold",
  },
});
