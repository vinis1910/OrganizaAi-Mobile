import React from "react";
import { View, Text } from "react-native";
import { Picker } from "@react-native-picker/picker";

const categories = ["Todas", "Alimentação", "Transporte", "Educação", "Lazer", "Outros"];

type Props = {
  selected: string;
  onChange: (value: string) => void;
};

export default function CategoryFilter({ selected, onChange }: Props) {
  return (
    <View style={{ paddingHorizontal: 20, marginTop: 10 }}>
      <Text style={{ color: "#fff", marginBottom: 5 }}>Categoria:</Text>
      <Picker selectedValue={selected} onValueChange={onChange} dropdownIconColor="#fff" style={{ color: "#fff", backgroundColor: "#1e1e1e" }}>
        {categories.map((cat) => (
          <Picker.Item key={cat} label={cat} value={cat} />
        ))}
      </Picker>
    </View>
  );
}
