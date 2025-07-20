import React from "react";
import styled from "styled-components/native";
import { Transaction, TransactionQuery } from "../types/Transaction";
import { CategoriesEnum, CategoryLabels } from "../types/CategoriesEnum";

const Item = styled.View`
  background-color: #1e1e1e;
  padding: 15px;
  border-radius: 10px;
  margin-bottom: 10px;
`;

const Title = styled.Text`
  font-size: 16px;
  color: #fff;
`;

const Meta = styled.Text`
  font-size: 12px;
  color: #aaa;
`;

type Props = {
  transaction: Transaction;
};

export default function TransactionList({ transaction }: { transaction: Transaction }) {
  return (
    <Item>
      <Title>
        {transaction.description} - R$ {Number(transaction.amount).toFixed(2)}
      </Title>
      <Meta>
        {transaction.categoryId} - {new Date(transaction.createdAt).toLocaleDateString()}
      </Meta>
    </Item>
  );
}
