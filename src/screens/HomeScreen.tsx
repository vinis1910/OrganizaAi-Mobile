import React, { useEffect, useState } from "react";
import { FlatList, Text } from "react-native";
import styled from "styled-components/native";
import { Transaction, TransactionQuery } from "../types/Transaction";
import Header from "../components/Header";
import SummaryCard from "../components/SummaryCard";
import TransactionList from "../components/TransactionList";
import { getTransactions } from "../services/TransactionsService";
import { getUserFromToken } from "../utils/TokenUtils";
import PieChartComponent from "../components/PieChart";
import { CategoriesEnum, CategoryLabels } from "../types/CategoriesEnum";

const Container = styled.SafeAreaView`
  flex: 1;
  background-color: #121212;
`;

const SectionSpacer = styled.View`
  margin-bottom: 20px;
`;

const SummaryRow = styled.View`
  flex-direction: column;
  align-items: center;
  gap: 10px;
`;

const SectionTitle = styled.Text`
  color: #fff;
  font-size: 18px;
  font-weight: bold;
  padding: 0 20px 10px;
`;

const EmptyText = styled.Text`
  color: #888;
  font-size: 16px;
  text-align: center;
  margin-top: 20px;
`;

function formatChartData(transactions: Transaction[]): { name: string; value: number; color: string }[] {
  const categorySums: Record<string, number> = {};

  for (const t of transactions) {
    if (t.type === "expense") {
      categorySums[CategoryLabels[t.categoryId as CategoriesEnum]] = (categorySums[CategoryLabels[t.categoryId as CategoriesEnum]] || 0) + t.amount;
    }
  }

  const colors = ["#FFA366", "#FF5C5C", "#FFD166", "#EF476F", "#06D6A0"];

  return Object.entries(categorySums).map(([name, value], index) => ({
    name,
    value,
    color: colors[index % colors.length],
  }));
}

export default function HomeScreen() {
  const [transactions, setTransactions] = useState<Transaction[]>([]);
  const [filters, setFilters] = useState<TransactionQuery>({ page: 1, limit: 20 });
  const [loading, setLoading] = useState(false);
  const [summary, setSummary] = useState({ income: 0, expense: 0 });
  const [userName, setUserName] = useState("");

  const loadTransactions = async () => {
    if (loading) return;
    setLoading(true);

    const response = await getTransactions(filters);

    setTransactions((prev) => {
      const all = [...prev, ...response.data];
      loadSummary(all);
      return all;
    });

    setFilters((prev) => ({ ...prev, page: (prev.page || 1) + 1 }));
    setLoading(false);
  };

  const loadSummary = (txs: Transaction[]) => {
    const now = new Date();
    const currentMonth = now.getMonth();
    const currentYear = now.getFullYear();

    let income = 0;
    let expense = 0;

    for (const t of txs) {
      const txDate = new Date(t.createdAt);
      const txMonth = txDate.getMonth();
      const txYear = txDate.getFullYear();

      if (txMonth === currentMonth && txYear === currentYear) {
        if (t.type === "income") {
          income += Number(t.amount);
        } else if (t.type === "expense") {
          expense += Number(t.amount);
        }
      }
    }

    setSummary({ income, expense });
  };

  useEffect(() => {
    (async () => {
      const user = await getUserFromToken();
      if (user?.name) setUserName(user.name);

      await loadTransactions();
    })();
  }, []);

  return (
    <Container>
      <Header name={userName} />
      <SectionSpacer />

      <SummaryRow>
        <SummaryCard label="Entradas" value={summary.income || 0} />
        <SummaryCard label="Saídas" value={summary.expense || 0} />
      </SummaryRow>

      <SectionSpacer />
      <PieChartComponent data={formatChartData(transactions)} />
      <SectionSpacer />

      <SectionTitle>Transações</SectionTitle>

      {transactions.length === 0 ? (
        <EmptyText>Nenhuma transação realizada ainda</EmptyText>
      ) : (
        <FlatList
          data={transactions}
          keyExtractor={(item) => item.id.toString()}
          renderItem={({ item }) => <TransactionList transaction={item} />}
          onEndReached={loadTransactions}
          onEndReachedThreshold={0.5}
          showsVerticalScrollIndicator={false}
        />
      )}
    </Container>
  );
}
