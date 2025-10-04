import { View, Text, StyleSheet } from "react-native";

export default function InfoCard() {
  return (
    <View style={styles.card}>
      <Text style={styles.row}><Text style={styles.label}>Age: </Text>24</Text>
      <Text style={styles.row}><Text style={styles.label}>Residence: </Text>BD</Text>
      <Text style={styles.row}><Text style={styles.label}>Freelancer: </Text>Available</Text>
      <Text style={styles.row}><Text style={styles.label}>Address: </Text>Minya, Egypt</Text>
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
  row: {
    color: "#fff",
    fontSize: 16,
    marginVertical: 2,
  },
  label: {
    color: "#1E90FF",
    fontWeight: "bold",
  },
});
