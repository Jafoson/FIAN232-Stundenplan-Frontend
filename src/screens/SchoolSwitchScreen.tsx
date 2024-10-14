import { Text, View, Image } from "react-native";
import React, { Component } from "react";
import FilledButton from "../components/buttons/FilledButton";
import Searchbar from "../components/inputs/Searchbar";

export class SchoolSwitchScreen extends Component {
  render() {
    return (
      <View>
        <Searchbar onSearch={() => {}} />
      </View>
    );
  }
}

export default SchoolSwitchScreen;
