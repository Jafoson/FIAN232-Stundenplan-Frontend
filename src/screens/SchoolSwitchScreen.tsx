import { Text, View, Image } from "react-native";
import React, { Component } from "react";
import FilledButton from "../components/buttons/FilledButton";

export class SchoolSwitchScreen extends Component {
  render() {
    return (
      <View>
        <Text>SchoolSwitchScreen</Text>
        <Image source={require("../assets/images/GRRR.png")} />
        <FilledButton />
      </View>
    );
  }
}

export default SchoolSwitchScreen;
