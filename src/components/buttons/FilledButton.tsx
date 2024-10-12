import { TouchableOpacity } from "react-native";
import { Text, StyleSheet } from "react-native";
import React, { Component } from "react";

export default class FilledButton extends Component {
  render() {
    return (
      <TouchableOpacity style={styles.container}>
        <Text style={styles.text}>Login</Text>
      </TouchableOpacity>
    );
  }
}

const styles = StyleSheet.create({
  container: {
    display: "flex",
    alignContent: "center",
    justifyContent: "center",
    backgroundColor: "blue",
    paddingHorizontal: 24,
    paddingVertical: 10,
    borderRadius: 5,
  },
  text: {
    fontSize: 14,
    lineHeight: 20,
    color: "white",
    fontWeight: "bold",
  },
});
