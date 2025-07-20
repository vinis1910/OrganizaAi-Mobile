import React from "react";
import styled from "styled-components/native";

const HeaderContainer = styled.View`
  padding: 24px 20px 0;
`;

const Title = styled.Text`
  font-size: 28px;
  font-weight: bold;
  color: #fff;
`;

const Subtitle = styled.Text`
  font-size: 16px;
  color: #ccc;
`;

export default function Header({ name }: { name: string }) {
  return (
    <HeaderContainer>
      <Title>organizaAI</Title>
      <Subtitle>Olá, 👋 {name}</Subtitle>
    </HeaderContainer>
  );
}
