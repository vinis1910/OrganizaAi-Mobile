import React from "react";
import styled from "styled-components/native";

interface Props {
  label: string;
  value: number;
}

const Card = styled.View`
  width: 90%;
  background-color: #1e1e1e;
  padding: 20px;
  border-radius: 16px;
`;

const Label = styled.Text`
  color: #aaa;
  font-size: 16px;
`;

const Value = styled.Text`
  color: #fff;
  font-size: 24px;
  font-weight: bold;
  margin-top: 5px;
`;

export default function SummaryCard({ label, value }: Props) {
  return (
    <Card>
      <Label>{label}</Label>
      <Value>R$ {value.toFixed(2)}</Value>
    </Card>
  );
}
