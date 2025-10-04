import { View, Text, StyleSheet } from "react-native";

export default function ProgressBar({ label, percent }) {
  return (
    <View style={{ marginVertical: 6 }}>
      <Text style={styles.label}>{label}</Text>
      <View style={styles.barBackground}>
        <View style={[styles.barFill, { width: `${percent * 100}%` }]} />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  label: {
    color: "#fff",
    marginBottom: 3,
  },
  barBackground: {
    backgroundColor: "#444",
    height: 8,
    borderRadius: 5,
  },
  barFill: {
    backgroundColor: "#1E90FF",
    height: "100%",
    borderRadius: 5,
  },
});
