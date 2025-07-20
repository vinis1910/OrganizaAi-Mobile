import React, { useState } from "react";
import { View, Text, TouchableOpacity } from "react-native";
import DateTimePickerModal from "react-native-modal-datetime-picker";

type Props = {
  from: Date | null;
  to: Date | null;
  setFrom: (date: Date) => void;
  setTo: (date: Date) => void;
};

export default function DateRangePicker({ from, to, setFrom, setTo }: Props) {
  const [isFromOpen, setFromOpen] = useState(false);
  const [isToOpen, setToOpen] = useState(false);

  return (
    <View style={{ paddingHorizontal: 20, marginBottom: 10 }}>
      <Text style={{ color: "#fff", marginBottom: 5 }}>Intervalo de Data:</Text>

      <TouchableOpacity onPress={() => setFromOpen(true)} style={{ backgroundColor: "#2196F3", padding: 10, borderRadius: 5, marginBottom: 5 }}>
        <Text style={{ color: "#fff", textAlign: "center" }}>INÍCIO: {from?.toLocaleDateString("pt-BR") || "-"}</Text>
      </TouchableOpacity>

      <TouchableOpacity onPress={() => setToOpen(true)} style={{ backgroundColor: "#2196F3", padding: 10, borderRadius: 5 }}>
        <Text style={{ color: "#fff", textAlign: "center" }}>FIM: {to?.toLocaleDateString("pt-BR") || "-"}</Text>
      </TouchableOpacity>

      <DateTimePickerModal
        isVisible={isFromOpen}
        mode="date"
        onConfirm={(date) => {
          setFrom(date);
          setFromOpen(false);
        }}
        onCancel={() => setFromOpen(false)}
      />

      <DateTimePickerModal
        isVisible={isToOpen}
        mode="date"
        onConfirm={(date) => {
          setTo(date);
          setToOpen(false);
        }}
        onCancel={() => setToOpen(false)}
      />
    </View>
  );
}
