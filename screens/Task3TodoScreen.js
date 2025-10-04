import React, { useState } from "react";
import {
  View,
  Text,
  TextInput,
  FlatList,
  TouchableOpacity,
  StyleSheet,
  KeyboardAvoidingView,
  Platform,
} from "react-native";

export default function Task3TodoScreen() {
  const [todos, setTodos] = useState([
    { id: "1", title: "Create new project", completed: false },
    { id: "2", title: "Working call", completed: false },
    { id: "3", title: "Meet with doctor", completed: false },
    { id: "4", title: "Go to the shop", completed: true },
    { id: "5", title: "Take the kids to school", completed: true },
    { id: "6", title: "Finish dribbble marathon", completed: true },
    { id: "7", title: "Walk with dog", completed: true },
  ]);
  const [input, setInput] = useState("");
  const [showInput, setShowInput] = useState(false);

  const addTodo = () => {
    if (!input.trim()) return alert("Todo cannot be empty!");
    setTodos([
      ...todos,
      { id: Date.now().toString(), title: input, completed: false },
    ]);
    setInput("");
    setShowInput(false);
  };

  const toggleTodo = (id) => {
    setTodos(
      todos.map((t) =>
        t.id === id ? { ...t, completed: !t.completed } : t
      )
    );
  };

  return (
    <KeyboardAvoidingView
      style={styles.container}
      behavior={Platform.OS === "ios" ? "padding" : undefined}
    >
      <View style={styles.card}>
        <Text style={styles.header}>All Tasks</Text>

        <FlatList
          data={todos}
          keyExtractor={(item) => item.id}
          renderItem={({ item }) => (
            <TouchableOpacity
              style={styles.todoItem}
              onPress={() => toggleTodo(item.id)}
            >
              <Text
                style={[
                  styles.todoText,
                  item.completed && styles.completedText,
                ]}
              >
                {item.title}
              </Text>
              <Text style={{ fontSize: 18 }}>
                {item.completed ? "✅" : "⭕"}
              </Text>
            </TouchableOpacity>
          )}
        />
      </View>

      {showInput && (
        <View style={styles.inputWrapper}>
          <TextInput
            placeholder="Enter Todo"
            style={styles.input}
            value={input}
            onChangeText={setInput}
          />
          <TouchableOpacity style={styles.addBtn} onPress={addTodo}>
            <Text style={styles.addBtnText}>Add</Text>
          </TouchableOpacity>
        </View>
      )}

      <TouchableOpacity
        style={styles.fab}
        onPress={() => setShowInput(!showInput)}
      >
        <Text style={styles.fabText}>+</Text>
      </TouchableOpacity>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#3b82f6", 
    alignItems: "center",
    justifyContent: "center",
  },
  card: {
    flex: 1,
    width: "90%",
    marginTop: 50,
    marginBottom: 100,
    backgroundColor: "#fff",
    borderRadius: 20,
    padding: 15,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.2,
    shadowRadius: 5,
    elevation: 5,
  },
  header: {
    textAlign: "center",
    fontSize: 20,
    fontWeight: "bold",
    marginVertical: 10,
  },
  todoItem: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    backgroundColor: "#f8f8f8",
    padding: 15,
    borderRadius: 30,
    marginVertical: 5,
  },
  todoText: {
    fontSize: 16,
    color: "#000",
  },
  completedText: {
    textDecorationLine: "line-through",
    color: "gray",
  },
  fab: {
    position: "absolute",
    bottom: 30,
    backgroundColor: "#2563eb",
    width: 60,
    height: 60,
    borderRadius: 30,
    justifyContent: "center",
    alignItems: "center",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 4,
    elevation: 8,
  },
  fabText: {
    color: "#fff",
    fontSize: 32,
    lineHeight: 32,
  },
  inputWrapper: {
    position: "absolute",
    bottom: 100,
    flexDirection: "row",
    width: "90%",
    backgroundColor: "#fff",
    padding: 10,
    borderRadius: 15,
    alignItems: "center",
  },
  input: {
    flex: 1,
    padding: 10,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: "#ccc",
    marginRight: 10,
  },
  addBtn: {
    backgroundColor: "#3b82f6",
    paddingHorizontal: 15,
    paddingVertical: 8,
    borderRadius: 10,
  },
  addBtnText: {
    color: "#fff",
    fontWeight: "bold",
  },
});
