import { useState } from "react";
import { View, Text, TouchableOpacity, StyleSheet } from "react-native";

export default function Calculator() {
  const [input, setInput] = useState("");

  const handlePress = (value: string) => {
    if (value === "C") {
      setInput("");
    } else if (value === "=") {
      try {
        setInput(eval(input).toString()); // ⚠️ eval is okay for demo only
      } catch {
        setInput("Error");
      }
    } else {
      setInput(input + value);
    }
  };

  const buttons = ["7","8","9","/","4","5","6","*","1","2","3","-","0",".","=","+","C"];

  return (
    <View style={styles.container}>
      <Text style={styles.display}>{input || "0"}</Text>
      <View style={styles.buttons}>
        {buttons.map((btn, i) => (
          <TouchableOpacity key={i} style={styles.btn} onPress={() => handlePress(btn)}>
            <Text style={styles.btnText}>{btn}</Text>
          </TouchableOpacity>
        ))}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20, backgroundColor: "#fff" },
  display: { fontSize: 32, marginBottom: 20, textAlign: "right" },
  buttons: { flexDirection: "row", flexWrap: "wrap" },
  btn: {
    width: "22%",
    margin: "1.5%",
    padding: 20,
    backgroundColor: "#e0e0e0",
    alignItems: "center",
    borderRadius: 10,
  },
  btnText: { fontSize: 24, fontWeight: "bold" },
});
