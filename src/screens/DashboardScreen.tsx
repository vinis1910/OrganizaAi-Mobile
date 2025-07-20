import React, { useState } from "react";
import { ScrollView } from "react-native";
import styled from "styled-components/native";
import CategoryFilter from "../components/CategoryFilter";
import DateRangePicker from "../components/DateRangePicker";
import BarChart from "../components/BarChart";
import { getSummaryAnalytics } from "../services/DashboardService";
import Collapsible from "react-native-collapsible";
import { useEffect } from "react";
import Header from "../components/Header";
import { getUserFromToken } from "../utils/TokenUtils";

const Container = styled.SafeAreaView`
  flex: 1;
  background-color: #121212;
`;

const SectionTitle = styled.Text`
  color: #fff;
  font-size: 18px;
  font-weight: bold;
  padding: 20px 20px 10px;
`;

const FilterToggle = styled.TouchableOpacity`
  margin: 10px 20px;
  padding: 10px;
  background-color: #1e1e1e;
  border-radius: 8px;
`;

const FilterToggleText = styled.Text`
  color: #fff;
  text-align: center;
`;

const ApplyButton = styled.TouchableOpacity`
  margin: 10px 20px 20px;
  padding: 12px;
  background-color: #ffa366;
  border-radius: 8px;
`;

const ApplyButtonText = styled.Text`
  color: #000;
  text-align: center;
  font-weight: bold;
`;

const CategoryList = styled.View`
  margin-top: 10px;
  padding: 0 20px 20px;
`;

const CategoryRow = styled.View`
  margin-bottom: 10px;
`;

const CategoryLabel = styled.Text`
  color: #fff;
  margin-bottom: 4px;
  font-size: 14px;
`;

const CategoryAmount = styled.Text`
  color: #aaa;
  font-size: 13px;
  margin-top: 2px;
`;

const CategoryBar = styled.View`
  height: 100%;
  border-radius: 4px;
`;

const CategoryBarContainer = styled.View`
  height: 8px;
  background-color: #2c2c2c;
  border-radius: 4px;
  overflow: hidden;
  margin: 0 10px;
  justify-content: center;
`;

const normalizeCategoryName = (name: string) => {
  const map: Record<string, string> = {
    alimentacao: "Alimentação",
    transporte: "Transporte",
    educacao: "Educação",
    lazer: "Lazer",
    outros: "Outros",
  };
  return map[name.toLowerCase()] ?? name;
};

export default function DashboardScreen() {
  const [category, setCategory] = useState("Todas");
  const [userName, setUserName] = useState("");

  const today = new Date();
  const startOfMonth = new Date(today.getFullYear(), today.getMonth(), 1);
  const endOfMonth = new Date(today.getFullYear(), today.getMonth() + 1, 0);
  const [from, setFrom] = useState<Date | null>(startOfMonth);
  const [to, setTo] = useState<Date | null>(endOfMonth);

  const [barData, setBarData] = useState<number[]>([]);
  const [categoryData, setCategoryData] = useState<{ name: string; value: number; color: string }[]>([]);
  const [showFilters, setShowFilters] = useState(false);

  useEffect(() => {
    (async () => {
      const user = await getUserFromToken();
      if (user?.name) setUserName(user.name);

      await loadAnalytics();
    })();
  }, []);

  const loadAnalytics = async () => {
    const filters = {
      category: category === "Todas" ? undefined : category,
      from: from ?? undefined,
      to: to ?? undefined,
    };

    try {
      const { bar, pie } = await getSummaryAnalytics(filters);
      console.log(pie);
      console.log(bar);
      setBarData(bar?.length === 7 ? bar : Array(7).fill(0));
      const defaultCategories = [
        { name: "Alimentação", color: "#FFA366" },
        { name: "Transporte", color: "#FF5C5C" },
        { name: "Educação", color: "#FFD166" },
        { name: "Lazer", color: "#EF476F" },
        { name: "Outros", color: "#06D6A0" },
      ];

      const normalized = defaultCategories.map((cat) => {
        const found = pie?.find((p: { name: string }) => normalizeCategoryName(p.name) === cat.name);
        return {
          name: cat.name,
          value: found?.value ?? 0,
          color: cat.color,
        };
      });

      setCategoryData(normalized);
    } catch (e) {
      console.error("Erro ao carregar analytics:", e);
    }
  };

  const maxValue = Math.max(...categoryData.map((c) => c.value), 1);

  return (
    <Container>
      <Header name={userName} />
      <ScrollView>
        <SectionTitle>Análises de Gastos</SectionTitle>

        <FilterToggle onPress={() => setShowFilters((prev) => !prev)}>
          <FilterToggleText>{showFilters ? "Esconder Filtros" : "Mostrar Filtros"}</FilterToggleText>
        </FilterToggle>

        <Collapsible collapsed={!showFilters}>
          <DateRangePicker from={from} to={to} setFrom={setFrom} setTo={setTo} />
          <CategoryFilter selected={category} onChange={setCategory} />
          <ApplyButton onPress={loadAnalytics}>
            <ApplyButtonText>Aplicar Filtros</ApplyButtonText>
          </ApplyButton>
        </Collapsible>

        <SectionTitle>Por Dia da Semana</SectionTitle>
        <BarChart
          data={{
            labels: ["Dom", "Seg", "Ter", "Qua", "Qui", "Sex", "Sáb"],
            datasets: [{ data: barData }],
          }}
        />

        <SectionTitle>Categorias</SectionTitle>
        <CategoryList>
          {categoryData.map((item) => {
            const percent = (item.value / maxValue) * 100;

            return (
              <CategoryRow key={item.name} style={{ flexDirection: "row", alignItems: "center" }}>
                <CategoryLabel style={{ flex: 1 }}>{item.name}</CategoryLabel>

                <CategoryBarContainer style={{ flex: 3 }}>
                  <CategoryBar
                    style={{
                      width: `${percent}%`,
                      backgroundColor: item.color,
                      opacity: item.value === 0 ? 0.2 : 1,
                    }}
                  />
                </CategoryBarContainer>

                <CategoryAmount style={{ flex: 1, textAlign: "right" }}>R$ {item.value.toFixed(2)}</CategoryAmount>
              </CategoryRow>
            );
          })}
        </CategoryList>
      </ScrollView>
    </Container>
  );
}
